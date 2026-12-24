// Algebraic Expressions and Equations — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-algebraic-expressions-equations-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch5AlgebraicExpressionsEquationsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-5-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 4;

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
    "tier": "H",
    "question": "For \\(n = −3\\), order \\((2n)^{2}\\); \\(2n\\); \\(2n^{2}\\) from smallest to largest.",
    "options": [
      {
        "text": "\\(2n\\); \\(2n^{2}\\); \\((2n)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(2n = 2 × (−3) = −6\\), \\(2n^{2} = 2 × 9 = 18\\) and \\((2n)^{2} = (−6)^{2} = 36\\); smallest first is \\(−6\\), \\(18\\), \\(36\\)."
      },
      {
        "text": "\\((2n)^{2}\\); \\(2n^{2}\\); \\(2n\\)",
        "correct": false,
        "feedback": "Chose \\((2n)^{2}\\); \\(2n^{2}\\); \\(2n\\). Listed the values from largest to smallest, \\(36\\), \\(18\\) and \\(−6\\); the question asks for smallest first, which gives \\(−6\\), \\(18\\) and \\(36\\).",
        "misconceptionId": "G7-WRONGQ:w1-B"
      },
      {
        "text": "\\(2n^{2}\\); \\(2n\\); \\((2n)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2}\\); \\(2n\\); \\((2n)^{2}\\). Squared \\(−3\\) as \\(−9\\) and so made \\(2n^{2}\\) equal to \\(2 × (−9) = −18\\), below \\(2n = −6\\); but \\((−3) × (−3) = 9\\), so \\(2n^{2} = 2 × 9 = 18\\).",
        "misconceptionId": "G7-OTHER:w1-C"
      },
      {
        "text": "\\(2n\\); \\((2n)^{2}\\); \\(2n^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2n\\); \\((2n)^{2}\\); \\(2n^{2}\\). Swapped the two squares, taking \\((2n)^{2}\\) as \\(2 × 9 = 18\\) and \\(2n^{2}\\) as \\((−6)^{2} = 36\\); the bracket squares \\(2n\\) as a whole, so \\((2n)^{2} = (−6)^{2} = 36\\) and \\(2n^{2} = 2 × 9 = 18\\).",
        "misconceptionId": "G7-SWAP:w1-D"
      }
    ],
    "retryHint": "Work out the three values for \\(n = −3\\) first, then put them in order.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w1-B",
        "description": "Chose \\((2n)^{2}\\); \\(2n^{2}\\); \\(2n\\)",
        "rootCause": "Wrong Value Reported — Listed the values from largest to smallest, \\(36\\), \\(18\\) and \\(−6\\); the question asks for smallest first, which gives \\(−6\\), \\(18\\) and \\(36\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-OTHER:w1-C",
        "description": "Chose \\(2n^{2}\\); \\(2n\\); \\((2n)^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Squared \\(−3\\) as \\(−9\\) and so made \\(2n^{2}\\) equal to \\(2 × (−9) = −18\\), below \\(2n = −6\\); but \\((−3) × (−3) = 9\\), so \\(2n^{2} = 2 × 9 = 18\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SWAP:w1-D",
        "description": "Chose \\(2n\\); \\((2n)^{2}\\); \\(2n^{2}\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two squares, taking \\((2n)^{2}\\) as \\(2 × 9 = 18\\) and \\(2n^{2}\\) as \\((−6)^{2} = 36\\); the bracket squares \\(2n\\) as a whole, so \\((2n)^{2} = (−6)^{2} = 36\\) and \\(2n^{2} = 2 × 9 = 18\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "tier": "C",
    "question": "Which values make \\(y × y = 3y\\) true?",
    "options": [
      {
        "text": "\\(y = 3\\) only",
        "correct": false,
        "feedback": "Chose \\(y = 3\\) only. Divided both sides by the letter (\\(y × y ÷ y = y\\) and \\(3y ÷ y = 3\\)), which loses \\(y = 0\\): \\(0 × 0 = 0\\) and \\(3 × 0 = 0\\) also match.",
        "misconceptionId": "G7-REARRANGE:w2-A"
      },
      {
        "text": "\\(y = 0\\) or \\(y = 3\\)",
        "correct": true,
        "feedback": "Correct. Test \\(y = 0\\) (\\(0\\) and \\(0\\)), \\(y = 1\\) (\\(1\\) and \\(3\\)), \\(y = 2\\) (\\(4\\) and \\(6\\)) and \\(y = 3\\) (\\(9\\) and \\(9\\)), so the sides match only at \\(y = 0\\) and \\(y = 3\\)."
      },
      {
        "text": "\\(y = 0\\) only",
        "correct": false,
        "feedback": "Chose \\(y = 0\\) only. Read \\(y × y\\) as \\(y + y\\), so the sides were \\(2y\\) and \\(3y\\), which agree only at \\(y = 0\\); but \\(y × y\\) is \\(y^{2}\\), and at \\(y = 3\\) both sides are \\(9\\): \\(3 × 3 = 9\\) and \\(3 × 3 = 9\\).",
        "misconceptionId": "G7-REARRANGE:w2-C"
      },
      {
        "text": "every value",
        "correct": false,
        "feedback": "Chose every value. Tested \\(y = 0\\) and \\(y = 3\\), both of which worked, and generalised; but at \\(y = 2\\) the sides are \\(2 × 2 = 4\\) and \\(3 × 2 = 6\\).",
        "misconceptionId": "G7-ALWAYSTRUE:w2-D"
      }
    ],
    "retryHint": "Put \\(y = 0\\), \\(1\\), \\(2\\) and \\(3\\) into both sides and compare the two results.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w2-A",
        "description": "Chose \\(y = 3\\) only",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided both sides by the letter (\\(y × y ÷ y = y\\) and \\(3y ÷ y = 3\\)), which loses \\(y = 0\\): \\(0 × 0 = 0\\) and \\(3 × 0 = 0\\) also match.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:w2-C",
        "description": "Chose \\(y = 0\\) only",
        "rootCause": "Inverse Operations Applied in Wrong Order — Read \\(y × y\\) as \\(y + y\\), so the sides were \\(2y\\) and \\(3y\\), which agree only at \\(y = 0\\); but \\(y × y\\) is \\(y^{2}\\), and at \\(y = 3\\) both sides are \\(9\\): \\(3 × 3 = 9\\) and \\(3 × 3 = 9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:w2-D",
        "description": "Chose every value",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested \\(y = 0\\) and \\(y = 3\\), both of which worked, and generalised; but at \\(y = 2\\) the sides are \\(2 × 2 = 4\\) and \\(3 × 2 = 6\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "tier": "C",
    "question": "A square has side \\(3k + 2\\). Which expression gives its perimeter?",
    "options": [
      {
        "text": "\\(3k + 8\\)",
        "correct": false,
        "feedback": "Chose \\(3k + 8\\). Multiplied only the \\(2\\) by \\(4\\) and left \\(3k\\), so three copies of \\(3k\\) are missing. With \\(k = 1\\) that is \\(3 + 8 = 11\\), but the four sides total \\(20\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(6k + 4\\)",
        "correct": false,
        "feedback": "Chose \\(6k + 4\\). Doubled the side, \\(2(3k + 2)\\), counting two sides instead of four. With \\(k = 1\\) that is \\(2 × 5 = 10\\), half of the perimeter \\(20\\).",
        "misconceptionId": "G7-WRONGOP:w3-B"
      },
      {
        "text": "\\(12k + 8\\)",
        "correct": true,
        "feedback": "Correct. A square has \\(4\\) equal sides, so the perimeter is \\(4(3k + 2) = 12k + 8\\). With \\(k = 1\\) each side is \\(5\\) and \\(4 × 5 = 20 = 12 + 8\\)."
      },
      {
        "text": "\\(12k + 2\\)",
        "correct": false,
        "feedback": "Chose \\(12k + 2\\). Multiplied only \\(3k\\) by \\(4\\) and left the \\(2\\) unchanged, so three copies of the \\(2\\) are missing. With \\(k = 1\\) each side is \\(5\\) and \\(4 × 5 = 20\\), but \\(12 + 2 = 14\\).",
        "misconceptionId": "G7-PARTIAL:w3-D"
      }
    ],
    "retryHint": "Write one side of the square, then think how many equal sides the perimeter adds up.",
    "backward": "No Stage 7 source covers a perimeter written as an expression; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w3-A",
        "description": "Chose \\(3k + 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(2\\) by \\(4\\) and left \\(3k\\), so three copies of \\(3k\\) are missing.",
        "remediation": "With \\(k = 1\\) that is \\(3 + 8 = 11\\), but the four sides total \\(20\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-B",
        "description": "Chose \\(6k + 4\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the side, \\(2(3k + 2)\\), counting two sides instead of four.",
        "remediation": "With \\(k = 1\\) that is \\(2 × 5 = 10\\), half of the perimeter \\(20\\)."
      },
      {
        "misconceptionId": "G7-PARTIAL:w3-D",
        "description": "Chose \\(12k + 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only \\(3k\\) by \\(4\\) and left the \\(2\\) unchanged, so three copies of the \\(2\\) are missing.",
        "remediation": "With \\(k = 1\\) each side is \\(5\\) and \\(4 × 5 = 20\\), but \\(12 + 2 = 14\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "tier": "H",
    "question": "A hire cost is \\(d = 5(n + 4)\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(n = \\frac{d}{5} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{d}{5} + 4\\). Divided by \\(5\\) correctly but added \\(4\\) instead of subtracting it; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(50 ÷ 5 + 4 = 14\\), not \\(6\\).",
        "misconceptionId": "G7-OPSWAP:w4-A"
      },
      {
        "text": "\\(n = \\frac{(d − 4)}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{(d − 4)}{5}\\). Subtracted \\(4\\) from \\(d\\) before dividing, as if the \\(4\\) sat outside the bracket; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(50 − 4 = 46\\), which \\(5\\) does not divide evenly.",
        "misconceptionId": "G7-REARRANGE:w4-B"
      },
      {
        "text": "\\(n = 5d − 4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 5d − 4\\). Multiplied \\(d\\) by \\(5\\) instead of dividing; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(5 × 50 − 4 = 246\\), not \\(6\\).",
        "misconceptionId": "G7-OPSWAP:w4-C"
      },
      {
        "text": "\\(n = \\frac{d}{5} − 4\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(5\\): \\(\\frac{d}{5} = n + 4\\), then subtract \\(4\\): \\(n = \\frac{d}{5} − 4\\). Check: \\(d = 50\\) gives \\(50 ÷ 5 − 4 = 6\\)."
      }
    ],
    "retryHint": "Undo the multiplication by \\(5\\) first, then undo the plus \\(4\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w4-A",
        "description": "Chose \\(n = \\frac{d}{5} + 4\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(5\\) correctly but added \\(4\\) instead of subtracting it; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(50 ÷ 5 + 4 = 14\\), not \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:w4-B",
        "description": "Chose \\(n = \\frac{(d − 4)}{5}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(4\\) from \\(d\\) before dividing, as if the \\(4\\) sat outside the bracket; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(50 − 4 = 46\\), which \\(5\\) does not divide evenly.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:w4-C",
        "description": "Chose \\(n = 5d − 4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(d\\) by \\(5\\) instead of dividing; with \\(n = 6\\), \\(d = 5 × 10 = 50\\), and \\(5 × 50 − 4 = 246\\), not \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "tier": "H",
    "question": "Subtract \\(3q − 4\\) from \\(8q + 6\\).",
    "options": [
      {
        "text": "\\(5q + 2\\)",
        "correct": false,
        "feedback": "Chose \\(5q + 2\\). Changed the sign of \\(3q\\) only, writing \\(8q + 6 − 3q − 4\\), and left the \\(−4\\) as it was. Subtracting changes both signs: \\(−(3q − 4) = −3q + 4\\), so \\(5q + 10\\).",
        "misconceptionId": "G7-SIGN:w5-A"
      },
      {
        "text": "\\(11q + 2\\)",
        "correct": false,
        "feedback": "Chose \\(11q + 2\\). Dropped the minus sign, so the second expression was added (\\(8q + 3q = 11q\\) and \\(6 − 4 = 2\\)). Taking it away changes every sign: \\(8q + 6 − 3q + 4 = 5q + 10\\).",
        "misconceptionId": "G7-SIGN:w5-B"
      },
      {
        "text": "\\(−5q − 10\\)",
        "correct": false,
        "feedback": "Chose \\(−5q − 10\\). Subtracted the first expression from the second, getting \\(−5q − 10\\). The expression after the word from comes first, so the working is \\((8q + 6) − (3q − 4) = 5q + 10\\).",
        "misconceptionId": "G7-OTHER:w5-C"
      },
      {
        "text": "\\(5q + 10\\)",
        "correct": true,
        "feedback": "Correct. The word from puts \\(8q + 6\\) first: \\((8q + 6) − (3q − 4) = 8q + 6 − 3q + 4 = 5q + 10\\)."
      }
    ],
    "retryHint": "Write the expression after the word from first, then a minus, then the other expression in brackets.",
    "backward": "No Stage 7 source covers subtracting a bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w5-A",
        "description": "Chose \\(5q + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of \\(3q\\) only, writing \\(8q + 6 − 3q − 4\\), and left the \\(−4\\) as it was.",
        "remediation": "Subtracting changes both signs: \\(−(3q − 4) = −3q + 4\\), so \\(5q + 10\\)."
      },
      {
        "misconceptionId": "G7-SIGN:w5-B",
        "description": "Chose \\(11q + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign, so the second expression was added (\\(8q + 3q = 11q\\) and \\(6 − 4 = 2\\)).",
        "remediation": "Taking it away changes every sign: \\(8q + 6 − 3q + 4 = 5q + 10\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w5-C",
        "description": "Chose \\(−5q − 10\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the first expression from the second, getting \\(−5q − 10\\).",
        "remediation": "The expression after the word from comes first, so the working is \\((8q + 6) − (3q − 4) = 5q + 10\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "tier": "H",
    "question": "Solve \\(5k − 10 = 3(k − 6)\\).",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Multiplied only the first term inside the bracket, \\(3(k − 6) = 3k − 6\\), so \\(2k = −6 + 10 = 4\\) and \\(k = 2\\); the \\(3\\) multiplies \\(−6\\) too, \\(3 × (−6) = −18\\), and \\(2k = −8\\), so \\(k = −4\\).",
        "misconceptionId": "G7-PARTIAL:w6-A"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(5k − 10 = 3k − 18\\); take \\(3k\\): \\(2k − 10 = −18\\); add \\(10\\): \\(2k = −8\\); divide by \\(2\\): \\(k = −4\\)."
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). Expanded to \\(5k − 10 = 3k − 18\\), then added the two letter terms, \\(5k + 3k = 8k\\), instead of taking them apart, with \\(−18 + 10 = −8\\), giving \\(−8 ÷ 8 = −1\\); the \\(3k\\) crosses as \\(−3k\\), \\(5k − 3k = 2k\\), so \\(−8 ÷ 2 = −4\\).",
        "misconceptionId": "G7-SOLVEORDER:w6-C"
      },
      {
        "text": "\\(−14\\)",
        "correct": false,
        "feedback": "Chose \\(−14\\). Expanded to \\(5k − 10 = 3k − 18\\) but moved \\(−10\\) across without changing its sign, \\(−18 − 10 = −28\\), so \\(2k = −28\\) and \\(k = −14\\); \\(−10\\) crosses as a positive \\(10\\); \\(−18 + 10 = −8\\), and \\(−8 ÷ 2 = −4\\).",
        "misconceptionId": "G7-REARRANGE:w6-D"
      }
    ],
    "retryHint": "Expand the bracket first, then check your value in both sides.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:w6-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term inside the bracket, \\(3(k − 6) = 3k − 6\\), so \\(2k = −6 + 10 = 4\\) and \\(k = 2\\); the \\(3\\) multiplies \\(−6\\) too, \\(3 × (−6) = −18\\), and \\(2k = −8\\), so \\(k = −4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:w6-C",
        "description": "Chose \\(−1\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Expanded to \\(5k − 10 = 3k − 18\\), then added the two letter terms, \\(5k + 3k = 8k\\), instead of taking them apart, with \\(−18 + 10 = −8\\), giving \\(−8 ÷ 8 = −1\\); the \\(3k\\) crosses as \\(−3k\\), \\(5k − 3k = 2k\\), so \\(−8 ÷ 2 = −4\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:w6-D",
        "description": "Chose \\(−14\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Expanded to \\(5k − 10 = 3k − 18\\) but moved \\(−10\\) across without changing its sign, \\(−18 − 10 = −28\\), so \\(2k = −28\\) and \\(k = −14\\); \\(−10\\) crosses as a positive \\(10\\); \\(−18 + 10 = −8\\), and \\(−8 ÷ 2 = −4\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "tier": "H",
    "question": "Which step is first wrong for \\(5n^{2} + 2\\) when \\(n = −3\\)? Step 1: \\(n^{2} = (−3) × (−3) = 9\\). Step 2: \\(5n^{2} = 5 × 9 = 45\\). Step 3: \\(45 + 2 = 47\\).",
    "options": [
      {
        "text": "No step is wrong in this substitution",
        "correct": true,
        "feedback": "Correct. Each step checks: \\((−3) × (−3) = 9\\), \\(5 × 9 = 45\\) and \\(45 + 2 = 47\\), so no step is wrong."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Squared the \\(5\\) as well, which would give \\(25 × 9 = 225\\); the square belongs to \\(n\\) alone, so \\(5 × 9 = 45\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:w7-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Subtracted the \\(2\\) instead of adding it \\((45 − 2 = 43)\\); the expression adds \\(2\\), so \\(45 + 2 = 47\\) and Step 3 is right.",
        "misconceptionId": "G7-STEP:w7-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Expected a negative number squared to stay negative, \\(−9\\); but \\((−3) × (−3) = 9\\), because two negatives multiply to a positive.",
        "misconceptionId": "G7-SIGN:w7-D"
      }
    ],
    "retryHint": "Check each line against the line before it, one at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:w7-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Squared the \\(5\\) as well, which would give \\(25 × 9 = 225\\); the square belongs to \\(n\\) alone, so \\(5 × 9 = 45\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:w7-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Subtracted the \\(2\\) instead of adding it \\((45 − 2 = 43)\\); the expression adds \\(2\\), so \\(45 + 2 = 47\\) and Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-SIGN:w7-D",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Expected a negative number squared to stay negative, \\(−9\\); but \\((−3) × (−3) = 9\\), because two negatives multiply to a positive.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "tier": "H",
    "question": "Four times a number, plus \\(6\\), is \\(−26\\). What is the number?",
    "options": [
      {
        "text": "\\(−32\\)",
        "correct": false,
        "feedback": "Chose \\(−32\\). Subtracted \\(6\\) from \\(−26\\); \\(−26 − 6 = −32\\), and stopped with \\(4n = −32\\); \\(4n\\) is a product, so divide by \\(4\\); \\(−32 ÷ 4 = −8\\).",
        "misconceptionId": "G7-SOLVEORDER:w8-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Subtracted \\(6\\) from \\(−26\\) and divided by \\(4\\); \\(−32 ÷ 4 = −8\\), then dropped the minus sign; the number is negative, since \\(4 × (−8) + 6 = −26\\).",
        "misconceptionId": "G7-SIGN:w8-B"
      },
      {
        "text": "\\(−8\\)",
        "correct": true,
        "feedback": "Correct. Four times the number plus \\(6\\) is \\(4n + 6 = −26\\), so \\(4n = −32\\) and \\(n = −8\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Added \\(6\\) to \\(−26\\); \\(−26 + 6 = −20\\), instead of taking it away, then divided, \\(−20 ÷ 4 = −5\\); the added \\(6\\) comes off, \\(−26 − 6 = −32\\), and \\(−32 ÷ 4 = −8\\).",
        "misconceptionId": "G7-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Write the sentence as an equation, then undo the plus before the multiplication.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:w8-A",
        "description": "Chose \\(−32\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Subtracted \\(6\\) from \\(−26\\); \\(−26 − 6 = −32\\), and stopped with \\(4n = −32\\); \\(4n\\) is a product, so divide by \\(4\\); \\(−32 ÷ 4 = −8\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-SIGN:w8-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(6\\) from \\(−26\\) and divided by \\(4\\); \\(−32 ÷ 4 = −8\\), then dropped the minus sign; the number is negative, since \\(4 × (−8) + 6 = −26\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OPSWAP:w8-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to \\(−26\\); \\(−26 + 6 = −20\\), instead of taking it away, then divided, \\(−20 ÷ 4 = −5\\); the added \\(6\\) comes off, \\(−26 − 6 = −32\\), and \\(−32 ÷ 4 = −8\\).",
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
    "tier": "S",
    "question": "How many terms are in \\(6n − 9 + 4n^{2}\\)?",
    "options": [
      {
        "text": "\\(2\\) terms: \\(6n\\) and \\(4n^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) terms: \\(6n\\) and \\(4n^{2}\\). Counted only the terms that contain a letter; the number \\(−9\\) is a term too, so there are three.",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(5\\) terms: \\(6\\), \\(n\\), \\(9\\), \\(4\\) and \\(n^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) terms: \\(6\\), \\(n\\), \\(9\\), \\(4\\) and \\(n^{2}\\). Counted every number and every letter separately; a term such as \\(6n\\) is a number and a letter multiplied, so it is one term.",
        "misconceptionId": "G7-LIKETERMS:d1-B"
      },
      {
        "text": "\\(1\\) term: \\(6n − 9 + 4n^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) term: \\(6n − 9 + 4n^{2}\\). Read the whole expression as a single term; the plus and minus signs separate it into \\(6n\\), \\(−9\\) and \\(4n^{2}\\).",
        "misconceptionId": "G7-SIGN:d1-C"
      },
      {
        "text": "\\(3\\) terms: \\(6n\\), \\(−9\\) and \\(4n^{2}\\)",
        "correct": true,
        "feedback": "Correct. The plus and minus signs separate the terms: \\(6n\\), \\(−9\\) and \\(4n^{2}\\)."
      }
    ],
    "backward": "No Stage 7 source covers counting the terms of an expression; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose \\(2\\) terms: \\(6n\\) and \\(4n^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the terms that contain a letter; the number \\(−9\\) is a term too, so there are three.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d1-B",
        "description": "Chose \\(5\\) terms: \\(6\\), \\(n\\), \\(9\\), \\(4\\) and \\(n^{2}\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Counted every number and every letter separately; a term such as \\(6n\\) is a number and a letter multiplied, so it is one term.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-SIGN:d1-C",
        "description": "Chose \\(1\\) term: \\(6n − 9 + 4n^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read the whole expression as a single term; the plus and minus signs separate it into \\(6n\\), \\(−9\\) and \\(4n^{2}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "tier": "S",
    "question": "Is \\(4(d + 5) = 4d + 5\\) always true? Choose the verdict and reason.",
    "options": [
      {
        "text": "Never true, because \\(4(d + 5)\\) is \\(4d + 20\\), which is never \\(4d + 5\\).",
        "correct": true,
        "feedback": "Correct. \\(4(d + 5)\\) expands to \\(4 × d = 4d\\) and \\(4 × 5 = 20\\), so \\(4d + 20\\), which never equals \\(4d + 5\\) because \\(20\\) and \\(5\\) differ; at \\(d = 1\\) the sides are \\(24\\) and \\(9\\)."
      },
      {
        "text": "Always true, because both sides give \\(9\\) when \\(d = 1\\).",
        "correct": false,
        "feedback": "Chose Always true, because both sides give \\(9\\) when \\(d = 1\\). Worked out the left side at \\(d = 1\\) as \\(4 + 5 = 9\\), ignoring that \\(4\\) multiplies the bracket; \\(4(1 + 5) = 4 × 6 = 24\\), not \\(9\\).",
        "misconceptionId": "G7-INCOMPLETE:d2-B"
      },
      {
        "text": "Never true, because \\(4(d + 5)\\) is \\(4d + 9\\).",
        "correct": false,
        "feedback": "Chose Never true, because \\(4(d + 5)\\) is \\(4d + 9\\). Added \\(4\\) to the \\(5\\) \\((4 + 5 = 9)\\) instead of multiplying, which reaches the right verdict from a wrong expansion; \\(4 × 5 = 20\\), so \\(4(d + 5)\\) is \\(4d + 20\\).",
        "misconceptionId": "G7-OPSWAP:d2-C"
      },
      {
        "text": "Always true, because the brackets can simply be removed.",
        "correct": false,
        "feedback": "Chose Always true, because the brackets can simply be removed. Dropped the brackets and left the \\(5\\) unmultiplied; but \\(4(d + 5)\\) multiplies the \\(5\\) as well: \\(4 × 5 = 20\\), so at \\(d = 1\\) the left side is \\(24\\) and the right side is \\(9\\).",
        "misconceptionId": "G7-WRONGOP:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers testing whether an algebraic statement is always true; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d2-B",
        "description": "Chose Always true, because both sides give \\(9\\) when \\(d = 1\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out the left side at \\(d = 1\\) as \\(4 + 5 = 9\\), ignoring that \\(4\\) multiplies the bracket; \\(4(1 + 5) = 4 × 6 = 24\\), not \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-C",
        "description": "Chose Never true, because \\(4(d + 5)\\) is \\(4d + 9\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to the \\(5\\) \\((4 + 5 = 9)\\) instead of multiplying, which reaches the right verdict from a wrong expansion; \\(4 × 5 = 20\\), so \\(4(d + 5)\\) is \\(4d + 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d2-D",
        "description": "Chose Always true, because the brackets can simply be removed.",
        "rootCause": "Wrong Operation Substituted — Dropped the brackets and left the \\(5\\) unmultiplied; but \\(4(d + 5)\\) multiplies the \\(5\\) as well: \\(4 × 5 = 20\\), so at \\(d = 1\\) the left side is \\(24\\) and the right side is \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "tier": "T",
    "question": "Which step is first wrong? Writing four less than \\(n\\), then doubling it. Step 1: Four less than \\(n\\) starts from \\(n\\) and takes \\(4\\) away. Step 2: So four less than \\(n\\) is \\(4 − n\\). Step 3: Doubling the whole gives \\(2(4 − n)\\).",
    "options": [
      {
        "text": "No step is wrong in writing four less than \\(n\\) doubled",
        "correct": false,
        "feedback": "Chose No step is wrong in writing four less than \\(n\\) doubled. Accepted \\(4 − n\\) because it lists the numbers in the order they are spoken. With \\(n = 10\\), four less than \\(10\\) is \\(6\\), but \\(4 − 10 = −6\\).",
        "misconceptionId": "G7-WORDEXPR:d3-A"
      },
      {
        "text": "Step 2: So four less than \\(n\\) is \\(4 − n\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: with \\(n = 10\\), four less is \\(10 − 4 = 6\\). Step 2 writes \\(4 − n\\), which is \\(4 − 10 = −6\\), not \\(6\\), so Step 2 is the first wrong step; it should be \\(n − 4\\)."
      },
      {
        "text": "Step 1: Four less than \\(n\\) starts from \\(n\\) and takes \\(4\\) away",
        "correct": false,
        "feedback": "Chose Step 1: Four less than \\(n\\) starts from \\(n\\) and takes \\(4\\) away. Read 'less than' as putting the \\(4\\) first, so thought the opening line was backwards. It is not: 'less than' does start from \\(n\\), and with \\(n = 10\\) four less is \\(10 − 4 = 6\\).",
        "misconceptionId": "G7-WORDEXPR:d3-C"
      },
      {
        "text": "Step 3: Doubling the whole gives \\(2(4 − n)\\)",
        "correct": false,
        "feedback": "Chose Step 3: Doubling the whole gives \\(2(4 − n)\\). Believed doubling a difference needs no bracket, \\(2 × 4 − n\\), and blamed the bracket. The bracket is right because both parts double; the slip came earlier, in \\(4 − n\\).",
        "misconceptionId": "G7-STEP:d3-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:d3-A",
        "description": "Chose No step is wrong in writing four less than \\(n\\) doubled",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Accepted \\(4 − n\\) because it lists the numbers in the order they are spoken.",
        "remediation": "With \\(n = 10\\), four less than \\(10\\) is \\(6\\), but \\(4 − 10 = −6\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d3-C",
        "description": "Chose Step 1: Four less than \\(n\\) starts from \\(n\\) and takes \\(4\\) away",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read 'less than' as putting the \\(4\\) first, so thought the opening line was backwards.",
        "remediation": "It is not: 'less than' does start from \\(n\\), and with \\(n = 10\\) four less is \\(10 − 4 = 6\\)."
      },
      {
        "misconceptionId": "G7-STEP:d3-D",
        "description": "Chose Step 3: Doubling the whole gives \\(2(4 − n)\\)",
        "rootCause": "Error Location Misidentified — Believed doubling a difference needs no bracket, \\(2 × 4 − n\\), and blamed the bracket.",
        "remediation": "The bracket is right because both parts double; the slip came earlier, in \\(4 − n\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "tier": "H",
    "question": "Which value does \\(v = \\frac{3k}{4} + 40\\) give when \\(k = 280\\)?",
    "options": [
      {
        "text": "\\(880\\)",
        "correct": false,
        "feedback": "Chose \\(880\\). Multiplied \\(3\\) by \\(280\\) and added \\(40\\) (\\(3 × 280 = 840\\) and \\(840 + 40 = 880\\)) but never divided by \\(4\\); the \\(4\\) divides the \\(3k\\) part.",
        "misconceptionId": "G7-SOLVEEND:d4-A"
      },
      {
        "text": "\\(220\\)",
        "correct": false,
        "feedback": "Chose \\(220\\). Added \\(40\\) to \\(3k\\) first \\((840 + 40 = 880)\\) and divided the whole by \\(4\\) \\((880 ÷ 4 = 220)\\), but the \\(4\\) divides only the \\(3k\\) part.",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(250\\)",
        "correct": true,
        "feedback": "Correct. \\(3k = 3 × 280 = 840\\), then \\(840 ÷ 4 = 210\\), then add \\(40\\): \\(210 + 40 = 250\\)."
      },
      {
        "text": "\\(210\\)",
        "correct": false,
        "feedback": "Chose \\(210\\). Worked out \\(\\frac{3k}{4}\\) \\((840 ÷ 4 = 210)\\) and stopped, leaving out the \\(40\\) that is added.",
        "misconceptionId": "G7-SOLVEEND:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers substituting into a formula with a fraction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d4-A",
        "description": "Chose \\(880\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(3\\) by \\(280\\) and added \\(40\\) (\\(3 × 280 = 840\\) and \\(840 + 40 = 880\\)) but never divided by \\(4\\); the \\(4\\) divides the \\(3k\\) part.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose \\(220\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(40\\) to \\(3k\\) first \\((840 + 40 = 880)\\) and divided the whole by \\(4\\) \\((880 ÷ 4 = 220)\\), but the \\(4\\) divides only the \\(3k\\) part.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d4-D",
        "description": "Chose \\(210\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked out \\(\\frac{3k}{4}\\) \\((840 ÷ 4 = 210)\\) and stopped, leaving out the \\(40\\) that is added.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "tier": "C",
    "question": "Simplify \\((3p)^{3}\\).",
    "options": [
      {
        "text": "\\(9p^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(9p^{3}\\). Multiplied \\(3\\) by itself only twice \\((3 × 3 = 9)\\), as if cubing meant a square, and cubed the letter. Cubing the \\(3\\) needs three factors: \\(3 × 3 × 3 = 27\\), so \\(27p^{3}\\).",
        "misconceptionId": "G7-NOTATION:d5-A"
      },
      {
        "text": "\\(27p^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\((3p)^{3} = 3p × 3p × 3p = 27p^{3}\\), since \\(3 × 3 × 3 = 27\\) and \\(p × p × p = p^{3}\\)."
      },
      {
        "text": "\\(27p\\)",
        "correct": false,
        "feedback": "Chose \\(27p\\). Cubed only the number \\((3 × 3 × 3 = 27)\\) and left the letter uncubed. The letter is inside the bracket too: \\(3p × 3p × 3p = 27p^{3}\\).",
        "misconceptionId": "G7-SQUAREBR:d5-C"
      },
      {
        "text": "\\(3p^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(3p^{3}\\). Cubed only the letter, writing \\(3p^{3}\\). The \\(3\\) is inside the bracket, so it is cubed too: \\(3 × 3 × 3 = 27\\), giving \\(27p^{3}\\).",
        "misconceptionId": "G7-SQUAREBR:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers cubing a term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NOTATION:d5-A",
        "description": "Chose \\(9p^{3}\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Multiplied \\(3\\) by itself only twice \\((3 × 3 = 9)\\), as if cubing meant a square, and cubed the letter.",
        "remediation": "Cubing the \\(3\\) needs three factors: \\(3 × 3 × 3 = 27\\), so \\(27p^{3}\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:d5-C",
        "description": "Chose \\(27p\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Cubed only the number \\((3 × 3 × 3 = 27)\\) and left the letter uncubed.",
        "remediation": "The letter is inside the bracket too: \\(3p × 3p × 3p = 27p^{3}\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:d5-D",
        "description": "Chose \\(3p^{3}\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Cubed only the letter, writing \\(3p^{3}\\).",
        "remediation": "The \\(3\\) is inside the bracket, so it is cubed too: \\(3 × 3 × 3 = 27\\), giving \\(27p^{3}\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "tier": "T",
    "question": "Solving \\(10 − 2y = 4\\). Which step is first wrong? Step 1: \\(−2y = 4 − 10\\). Step 2: \\(−2y = −6\\). Step 3: \\(y = −3\\).",
    "options": [
      {
        "text": "Step 2: \\(−2y = −6\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(−2y = −6\\). Worked \\(4 − 10\\) as \\(10 − 4 = 6\\) and expected a positive \\(6\\); \\(4 − 10 = −6\\), so the line is right.",
        "misconceptionId": "G7-STEP:d6-A"
      },
      {
        "text": "No step is wrong: \\(y = −3\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(y = −3\\). Read the last line as following from the one above and skipped the check; \\(10 − 2 × (−3) = 16\\), not \\(4\\), while \\(10 − 2 × 3 = 4\\).",
        "misconceptionId": "G7-ALWAYSTRUE:d6-B"
      },
      {
        "text": "Step 1: \\(−2y = 4 − 10\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(−2y = 4 − 10\\). Added \\(10\\) on the right instead, \\(4 + 10 = 14\\), expecting \\(−2y = 14\\); taking \\(10\\) from both sides leaves \\(4 − 10\\) on the right, so the line is right.",
        "misconceptionId": "G7-REARRANGE:d6-C"
      },
      {
        "text": "Step 3: \\(y = −3\\)",
        "correct": true,
        "feedback": "Correct. Step 3 is first wrong: \\(−6 ÷ (−2) = 3\\), since a negative divided by a negative is positive, so \\(y = 3\\); check \\(10 − 2 × 3 = 4\\)."
      }
    ],
    "backward": "No Stage 7 source covers a negative coefficient of the unknown; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d6-A",
        "description": "Chose Step 2: \\(−2y = −6\\)",
        "rootCause": "Error Location Misidentified — Worked \\(4 − 10\\) as \\(10 − 4 = 6\\) and expected a positive \\(6\\); \\(4 − 10 = −6\\), so the line is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:d6-B",
        "description": "Chose No step is wrong: \\(y = −3\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Read the last line as following from the one above and skipped the check; \\(10 − 2 × (−3) = 16\\), not \\(4\\), while \\(10 − 2 × 3 = 4\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-REARRANGE:d6-C",
        "description": "Chose Step 1: \\(−2y = 4 − 10\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(10\\) on the right instead, \\(4 + 10 = 14\\), expecting \\(−2y = 14\\); taking \\(10\\) from both sides leaves \\(4 − 10\\) on the right, so the line is right.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "tier": "S",
    "question": "Write \\(9 − 4x + 2x^{2}\\) in standard form.",
    "options": [
      {
        "text": "\\(2x^{2} − 4x + 9\\)",
        "correct": true,
        "feedback": "Correct. Put the highest power first and keep each sign with its term: \\(2x^{2}\\), then \\(−4x\\), then \\(9\\)."
      },
      {
        "text": "\\(2x^{2} + 4x − 9\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} + 4x − 9\\). Reversed the order of the terms but left each sign in its old place instead of with its term; \\(−4x\\) keeps its minus and the \\(9\\) keeps its plus.",
        "misconceptionId": "G7-SIGN:d7-B"
      },
      {
        "text": "\\(2x^{2} + 4x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} + 4x + 9\\). Rewrote the terms in the new order and dropped the minus sign of \\(−4x\\); the term is \\(−4x\\), so it keeps its minus.",
        "misconceptionId": "G7-SIGN:d7-C"
      },
      {
        "text": "\\(2x^{2} − 4x − 9\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − 4x − 9\\). Carried the minus sign of \\(−4x\\) on to the \\(9\\) as well; the \\(9\\) is added in the original expression, so it keeps its plus.",
        "misconceptionId": "G7-SIGN:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d7-B",
        "description": "Chose \\(2x^{2} + 4x − 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Reversed the order of the terms but left each sign in its old place instead of with its term; \\(−4x\\) keeps its minus and the \\(9\\) keeps its plus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:d7-C",
        "description": "Chose \\(2x^{2} + 4x + 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Rewrote the terms in the new order and dropped the minus sign of \\(−4x\\); the term is \\(−4x\\), so it keeps its minus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:d7-D",
        "description": "Chose \\(2x^{2} − 4x − 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Carried the minus sign of \\(−4x\\) on to the \\(9\\) as well; the \\(9\\) is added in the original expression, so it keeps its plus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "tier": "C",
    "question": "Factorise fully \\(−12y − 30\\) with a negative factor outside the bracket.",
    "options": [
      {
        "text": "\\(−6(2y − 5)\\)",
        "correct": false,
        "feedback": "Chose \\(−6(2y − 5)\\). Divided \\(−30\\) by \\(−6\\) and wrote \\(−5\\), keeping the minus; a negative divided by a negative is positive: \\(−30 ÷ (−6) = 5\\), so the sign must be positive.",
        "misconceptionId": "G7-SIGN:d8-A"
      },
      {
        "text": "\\(−3(4y + 10)\\)",
        "correct": false,
        "feedback": "Chose \\(−3(4y + 10)\\). Took out \\(−3\\), a common factor but not the highest (\\(−12 ÷ (−3) = 4\\) and \\(−30 ÷ (−3) = 10\\)), so \\(4y + 10\\) still has the factor \\(2\\); the highest is \\(−6\\).",
        "misconceptionId": "G7-FACTORISE:d8-B"
      },
      {
        "text": "\\(−6(2y + 5)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor is \\(6\\), taken out as \\(−6\\): \\(−12y ÷ (−6) = 2y\\) and \\(−30 ÷ (−6) = 5\\), so \\(−6(2y + 5)\\)."
      },
      {
        "text": "\\(−6(2y + 30)\\)",
        "correct": false,
        "feedback": "Chose \\(−6(2y + 30)\\). Divided only the first term by \\(−6\\) \\((−12 ÷ (−6) = 2)\\) and copied the \\(30\\) unchanged; the second term needs dividing too: \\(−30 ÷ (−6) = 5\\).",
        "misconceptionId": "G7-PARTIAL:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers factorising with a negative common factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d8-A",
        "description": "Chose \\(−6(2y − 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(−30\\) by \\(−6\\) and wrote \\(−5\\), keeping the minus; a negative divided by a negative is positive: \\(−30 ÷ (−6) = 5\\), so the sign must be positive.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-FACTORISE:d8-B",
        "description": "Chose \\(−3(4y + 10)\\)",
        "rootCause": "Factorisation Not Finished — Took out \\(−3\\), a common factor but not the highest (\\(−12 ÷ (−3) = 4\\) and \\(−30 ÷ (−3) = 10\\)), so \\(4y + 10\\) still has the factor \\(2\\); the highest is \\(−6\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-PARTIAL:d8-D",
        "description": "Chose \\(−6(2y + 30)\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the first term by \\(−6\\) \\((−12 ÷ (−6) = 2)\\) and copied the \\(30\\) unchanged; the second term needs dividing too: \\(−30 ÷ (−6) = 5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "tier": "H",
    "question": "A rectangle has width \\(\\frac{k}{2}\\) and length \\(k + 7\\). Which expression gives its perimeter?",
    "options": [
      {
        "text": "\\(\\frac{3k}{2} + 7\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3k}{2} + 7\\). Added one width and one length, \\(\\frac{k}{2} + (k + 7)\\), which is half the way round. With \\(k = 2\\) that is \\(1 + 9 = 10\\), not \\(20\\).",
        "misconceptionId": "G7-PERIMEXPR:d9-A"
      },
      {
        "text": "\\(3k + 14\\)",
        "correct": true,
        "feedback": "Correct. Two widths give \\(2 × \\frac{k}{2} = k\\), and two lengths give \\(2(k + 7) = 2k + 14\\), so the total is \\(k + 2k + 14 = 3k + 14\\). With \\(k = 2\\) the sides are \\(1\\), \\(9\\), \\(1\\), \\(9\\), and \\(1 + 9 + 1 + 9 = 20 = 6 + 14\\)."
      },
      {
        "text": "\\(3k + 7\\)",
        "correct": false,
        "feedback": "Chose \\(3k + 7\\). Doubled \\(\\frac{k}{2}\\) to \\(k\\) and the \\(k\\) to \\(2k\\) but wrote the \\(7\\) once, so one \\(7\\) is missing. With \\(k = 2\\) that gives \\(6 + 7 = 13\\), not \\(20\\).",
        "misconceptionId": "G7-OTHER:d9-C"
      },
      {
        "text": "\\(\\frac{5k}{2} + 14\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5k}{2} + 14\\). Doubled the length but counted the width once, \\(\\frac{k}{2} + 2(k + 7)\\), leaving a side out. With \\(k = 2\\) that is \\(1 + 9 + 9 = 19\\), not \\(20\\).",
        "misconceptionId": "G7-PERIMEXPR:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers a perimeter with a fractional side; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:d9-A",
        "description": "Chose \\(\\frac{3k}{2} + 7\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added one width and one length, \\(\\frac{k}{2} + (k + 7)\\), which is half the way round.",
        "remediation": "With \\(k = 2\\) that is \\(1 + 9 = 10\\), not \\(20\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d9-C",
        "description": "Chose \\(3k + 7\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubled \\(\\frac{k}{2}\\) to \\(k\\) and the \\(k\\) to \\(2k\\) but wrote the \\(7\\) once, so one \\(7\\) is missing.",
        "remediation": "With \\(k = 2\\) that gives \\(6 + 7 = 13\\), not \\(20\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d9-D",
        "description": "Chose \\(\\frac{5k}{2} + 14\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubled the length but counted the width once, \\(\\frac{k}{2} + 2(k + 7)\\), leaving a side out.",
        "remediation": "With \\(k = 2\\) that is \\(1 + 9 + 9 = 19\\), not \\(20\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "tier": "T",
    "question": "\\(v = 50 − 3k\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(k = \\frac{(50 − v)}{3}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(3k\\) to both sides: \\(v + 3k = 50\\), subtract \\(v\\): \\(3k = 50 − v\\), then divide by \\(3\\): \\(k = \\frac{(50 − v)}{3}\\). Check: \\(v = 32\\) gives \\(50 − 32 = 18\\) and \\(18 ÷ 3 = 6\\)."
      },
      {
        "text": "\\(k = \\frac{(v − 50)}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{(v − 50)}{3}\\). Subtracted \\(50\\) from both sides to get \\(v − 50 = −3k\\), then divided by \\(3\\) and dropped the minus sign; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(32 − 50 = −18\\), so \\(−18 ÷ 3 = −6\\), not \\(6\\).",
        "misconceptionId": "G7-REARRANGE:d10-B"
      },
      {
        "text": "\\(k = 50 − \\frac{v}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(k = 50 − \\frac{v}{3}\\). Divided only \\(v\\) by \\(3\\) and left the \\(50\\) undivided; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(50 − \\frac{32}{3} = \\frac{118}{3}\\), not \\(6\\).",
        "misconceptionId": "G7-PARTIAL:d10-C"
      },
      {
        "text": "\\(k = \\frac{(v + 50)}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{(v + 50)}{3}\\). Added \\(50\\) to \\(v\\) instead of subtracting it; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(32 + 50 = 82\\), but \\(3 × 6 = 18\\), not \\(82\\).",
        "misconceptionId": "G7-OPSWAP:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a two-step formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d10-B",
        "description": "Chose \\(k = \\frac{(v − 50)}{3}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(50\\) from both sides to get \\(v − 50 = −3k\\), then divided by \\(3\\) and dropped the minus sign; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(32 − 50 = −18\\), so \\(−18 ÷ 3 = −6\\), not \\(6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-PARTIAL:d10-C",
        "description": "Chose \\(k = 50 − \\frac{v}{3}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only \\(v\\) by \\(3\\) and left the \\(50\\) undivided; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(50 − \\frac{32}{3} = \\frac{118}{3}\\), not \\(6\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:d10-D",
        "description": "Chose \\(k = \\frac{(v + 50)}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(50\\) to \\(v\\) instead of subtracting it; with \\(k = 6\\), \\(v = 50 − 3 × 6 = 32\\), and \\(32 + 50 = 82\\), but \\(3 × 6 = 18\\), not \\(82\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "tier": "C",
    "question": "Triangle sides, in cm: \\(6q + 1\\); \\(4q − 3\\); \\(2q + 8\\). Simplify the perimeter.",
    "options": [
      {
        "text": "\\(12q + 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12q + 12\\) cm. Added \\(3\\) instead of taking it away, reading \\(−3\\) as a positive \\(3\\) \\((1 + 3 + 8 = 12)\\). The number \\(−3\\) reduces the total: \\(1 − 3 + 8 = 6\\), so \\(12q + 6\\) cm.",
        "misconceptionId": "G7-OPSWAP:d11-A"
      },
      {
        "text": "\\(12q + 4\\) cm",
        "correct": false,
        "feedback": "Chose \\(12q + 4\\) cm. Subtracted \\(1\\) along with \\(3\\) \\((8 − 3 − 1 = 4)\\), treating the \\(1\\) as negative. All three numbers keep their signs: \\(1 − 3 + 8 = 6\\), so \\(12q + 6\\) cm.",
        "misconceptionId": "G7-SIGN:d11-B"
      },
      {
        "text": "\\(18q\\) cm",
        "correct": false,
        "feedback": "Chose \\(18q\\) cm. Merged the plain number into the letter terms \\((12 + 6 = 18)\\) instead of keeping it separate. A number is not a letter term, so the perimeter stays \\(12q + 6\\) cm.",
        "misconceptionId": "G7-WRONGOP:d11-C"
      },
      {
        "text": "\\(12q + 6\\) cm",
        "correct": true,
        "feedback": "Correct. Add the three sides: letter terms \\(6q + 4q + 2q = 12q\\), and numbers \\(1 − 3 + 8 = 6\\). So the perimeter is \\(12q + 6\\) cm."
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d11-A",
        "description": "Chose \\(12q + 12\\) cm",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) instead of taking it away, reading \\(−3\\) as a positive \\(3\\) \\((1 + 3 + 8 = 12)\\).",
        "remediation": "The number \\(−3\\) reduces the total: \\(1 − 3 + 8 = 6\\), so \\(12q + 6\\) cm."
      },
      {
        "misconceptionId": "G7-SIGN:d11-B",
        "description": "Chose \\(12q + 4\\) cm",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(1\\) along with \\(3\\) \\((8 − 3 − 1 = 4)\\), treating the \\(1\\) as negative.",
        "remediation": "All three numbers keep their signs: \\(1 − 3 + 8 = 6\\), so \\(12q + 6\\) cm."
      },
      {
        "misconceptionId": "G7-WRONGOP:d11-C",
        "description": "Chose \\(18q\\) cm",
        "rootCause": "Wrong Operation Substituted — Merged the plain number into the letter terms \\((12 + 6 = 18)\\) instead of keeping it separate.",
        "remediation": "A number is not a letter term, so the perimeter stays \\(12q + 6\\) cm."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "tier": "S",
    "question": "What is the smallest whole number that makes \\(3n − 5 &gt; 40\\) true?",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Added \\(5\\) to \\(40\\), \\(40 + 5 = 45\\), and stopped with \\(3n &gt; 45\\), giving the value of \\(3n\\) as \\(n\\); dividing by \\(3\\) gives \\(n &gt; 15\\), so the smallest whole number is \\(16\\).",
        "misconceptionId": "G7-SOLVEEND:d12-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Solved to \\(n &gt; 15\\) and gave the boundary itself, but \\(3 × 15 − 5 = 40\\), which is not more than \\(40\\); the next whole number, \\(16\\), works.",
        "misconceptionId": "G7-SOLVEEND:d12-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. Add \\(5\\): \\(3n &gt; 45\\), so \\(n &gt; 15\\); the smallest whole number above \\(15\\) is \\(16\\), and \\(3 × 16 − 5 = 43\\), which is more than \\(40\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Subtracted \\(5\\) from \\(40\\), \\(40 − 5 = 35\\), instead of adding it, and took the first whole number with \\(3n\\) above \\(35\\), which is \\(12\\) since \\(3 × 12 = 36\\); the correct \\(3n &gt; 45\\) starts at \\(16\\).",
        "misconceptionId": "G7-OPSWAP:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers solving an inequality; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d12-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(5\\) to \\(40\\), \\(40 + 5 = 45\\), and stopped with \\(3n &gt; 45\\), giving the value of \\(3n\\) as \\(n\\); dividing by \\(3\\) gives \\(n &gt; 15\\), so the smallest whole number is \\(16\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d12-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Solved to \\(n &gt; 15\\) and gave the boundary itself, but \\(3 × 15 − 5 = 40\\), which is not more than \\(40\\); the next whole number, \\(16\\), works.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(5\\) from \\(40\\), \\(40 − 5 = 35\\), instead of adding it, and took the first whole number with \\(3n\\) above \\(35\\), which is \\(12\\) since \\(3 × 12 = 36\\); the correct \\(3n &gt; 45\\) starts at \\(16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "tier": "H",
    "question": "Which step is first wrong for \\(40 − 3x^{2}\\) when \\(x = −4\\)? Step 1: \\(x^{2} = (−4) × (−4) = −16\\). Step 2: \\(3x^{2} = 3 × (−16) = −48\\). Step 3: \\(40 − (−48) = 88\\).",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Read \\(40 − (−48)\\) as \\(40 − 48 = −8\\); subtracting \\(−48\\) adds \\(48\\), so \\(40 + 48 = 88\\) follows correctly from Step 2.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Doubted that \\(3\\) times a negative number is negative; \\(3 × 16 = 48\\), so \\(3 × (−16) = −48\\) follows correctly from the number in Step 1.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. \\((−4) × (−4) = 16\\), not \\(−16\\), because two negatives multiply to a positive; Steps \\(2\\) and \\(3\\) follow from the wrong \\(−16\\). The right value is \\(40 − 3 × 16 = 40 − 48 = −8\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that each later line follows from the line before, \\(3 × (−16) = −48\\) and \\(40 + 48 = 88\\), but never tested Step 1 itself; \\((−4) × (−4) = 16\\), not \\(−16\\).",
        "misconceptionId": "G7-STEP:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step when a negative is squared; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Read \\(40 − (−48)\\) as \\(40 − 48 = −8\\); subtracting \\(−48\\) adds \\(48\\), so \\(40 + 48 = 88\\) follows correctly from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Doubted that \\(3\\) times a negative number is negative; \\(3 × 16 = 48\\), so \\(3 × (−16) = −48\\) follows correctly from the number in Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that each later line follows from the line before, \\(3 × (−16) = −48\\) and \\(40 + 48 = 88\\), but never tested Step 1 itself; \\((−4) × (−4) = 16\\), not \\(−16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "tier": "T",
    "question": "Which step is first wrong in simplifying \\(5(2f − 3) − 2(f + 4)\\)? Step 1: \\(5(2f − 3) = 10f − 3\\). Step 2: \\(2(f + 4) = 2f + 8\\). Step 3: \\(10f − 3 − (2f + 8) = 8f − 11\\).",
    "options": [
      {
        "text": "Step 1: \\(5(2f − 3) = 10f − 3\\)",
        "correct": true,
        "feedback": "Correct. Step 1 multiplies only the first term: \\(5 × 2f = 10f\\), but \\(5 × (−3) = −15\\), not \\(−3\\). The right working is \\(10f − 15 − (2f + 8) = 10f − 15 − 2f − 8 = 8f − 23\\)."
      },
      {
        "text": "Step 2: \\(2(f + 4) = 2f + 8\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(2(f + 4) = 2f + 8\\). Doubted the \\(8\\), expecting the plus to turn into a minus because the bracket is being subtracted; but that flip happens in Step 3, and here \\(2 × f = 2f\\) and \\(2 × 4 = 8\\).",
        "misconceptionId": "G7-STEP:d14-B"
      },
      {
        "text": "Step 3: \\(10f − 3 − (2f + 8) = 8f − 11\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(10f − 3 − (2f + 8) = 8f − 11\\). Doubted the \\(−11\\), expecting \\(−3 − 8\\) to give \\(−5\\); but \\(−3 − 8 = −11\\), so Step 3 follows correctly from the line before.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that the signs flip correctly in Step 3 \\((−(2f + 8) = −2f − 8)\\) and stopped, without testing Step 1; \\(5 × (−3) = −15\\), so the \\(−3\\) is wrong.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in expanding; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-B",
        "description": "Chose Step 2: \\(2(f + 4) = 2f + 8\\)",
        "rootCause": "Error Location Misidentified — Doubted the \\(8\\), expecting the plus to turn into a minus because the bracket is being subtracted; but that flip happens in Step 3, and here \\(2 × f = 2f\\) and \\(2 × 4 = 8\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: \\(10f − 3 − (2f + 8) = 8f − 11\\)",
        "rootCause": "Error Location Misidentified — Doubted the \\(−11\\), expecting \\(−3 − 8\\) to give \\(−5\\); but \\(−3 − 8 = −11\\), so Step 3 follows correctly from the line before.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that the signs flip correctly in Step 3 \\((−(2f + 8) = −2f − 8)\\) and stopped, without testing Step 1; \\(5 × (−3) = −15\\), so the \\(−3\\) is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "tier": "C",
    "question": "Asha has ₹ \\(d\\). Binu has ₹ \\(35\\) more. Chitra has Asha's and Binu's total. Chitra has?",
    "options": [
      {
        "text": "\\(d + 35\\)",
        "correct": false,
        "feedback": "Chose \\(d + 35\\). Wrote Binu's amount, \\(d + 35\\), and stopped before adding Asha's. With \\(d = 10\\) that is \\(10 + 35 = 45\\), but Chitra has \\(10 + 45 = 55\\).",
        "misconceptionId": "G7-SOLVEEND:d15-A"
      },
      {
        "text": "\\(2d + 70\\)",
        "correct": false,
        "feedback": "Chose \\(2d + 70\\). Doubled Binu's amount, \\(2(d + 35)\\), as if Chitra had twice what Binu has. With \\(d = 10\\) that is \\(2 × 45 = 90\\), but Asha's and Binu's together are \\(10 + 45 = 55\\).",
        "misconceptionId": "G7-OTHER:d15-B"
      },
      {
        "text": "\\(3d + 35\\)",
        "correct": false,
        "feedback": "Chose \\(3d + 35\\). Added Asha's \\(d\\) a second time after already adding it, \\(d + (d + 35) + d\\). With \\(d = 10\\) that is \\(10 + 45 + 10 = 65\\), but Chitra has only \\(55\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(2d + 35\\)",
        "correct": true,
        "feedback": "Correct. Binu has \\(d + 35\\), and Chitra has Asha's and Binu's together: \\(d + (d + 35) = 2d + 35\\). With \\(d = 10\\) that is \\(10 + 45 = 55 = 2 × 10 + 35\\)."
      }
    ],
    "backward": "No Stage 7 source covers relating three amounts of money with one letter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d15-A",
        "description": "Chose \\(d + 35\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Wrote Binu's amount, \\(d + 35\\), and stopped before adding Asha's.",
        "remediation": "With \\(d = 10\\) that is \\(10 + 35 = 45\\), but Chitra has \\(10 + 45 = 55\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d15-B",
        "description": "Chose \\(2d + 70\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubled Binu's amount, \\(2(d + 35)\\), as if Chitra had twice what Binu has.",
        "remediation": "With \\(d = 10\\) that is \\(2 × 45 = 90\\), but Asha's and Binu's together are \\(10 + 45 = 55\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(3d + 35\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added Asha's \\(d\\) a second time after already adding it, \\(d + (d + 35) + d\\).",
        "remediation": "With \\(d = 10\\) that is \\(10 + 45 + 10 = 65\\), but Chitra has only \\(55\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Formulae",
    "tier": "S",
    "question": "\\(q\\) is the cost of \\(n\\) items. Which rule fits \\(q = 80n − 25\\)?",
    "options": [
      {
        "text": "₹ \\(25\\) per item, less ₹ \\(80\\) off",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\) per item, less ₹ \\(80\\) off. Swapped the two numbers, making the rate \\(25\\); but the \\(80\\) sits beside \\(n\\), so it is the price of each item.",
        "misconceptionId": "G7-SWAP:d16-A"
      },
      {
        "text": "₹ \\(80\\) per item, less ₹ \\(25\\) off",
        "correct": true,
        "feedback": "Correct. \\(80n\\) is ₹ \\(80\\) for each item, and the \\(25\\) taken away is a fixed ₹ \\(25\\) off the total, once."
      },
      {
        "text": "₹ \\(55\\) per item",
        "correct": false,
        "feedback": "Chose ₹ \\(55\\) per item. Subtracted the two numbers \\((80 − 25 = 55)\\) and charged that for every item, but the \\(25\\) has no \\(n\\) beside it, so it comes off once.",
        "misconceptionId": "G7-OTHER:d16-C"
      },
      {
        "text": "₹ \\(80\\) per item, plus ₹ \\(25\\) delivery",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\) per item, plus ₹ \\(25\\) delivery. Read the minus sign as a plus, adding ₹ \\(25\\) once; a minus sign takes ₹ \\(25\\) off the total.",
        "misconceptionId": "G7-WORDEXPR:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers giving the rule in words for a formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d16-A",
        "description": "Chose ₹ \\(25\\) per item, less ₹ \\(80\\) off",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers, making the rate \\(25\\); but the \\(80\\) sits beside \\(n\\), so it is the price of each item.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OTHER:d16-C",
        "description": "Chose ₹ \\(55\\) per item",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the two numbers \\((80 − 25 = 55)\\) and charged that for every item, but the \\(25\\) has no \\(n\\) beside it, so it comes off once.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d16-D",
        "description": "Chose ₹ \\(80\\) per item, plus ₹ \\(25\\) delivery",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the minus sign as a plus, adding ₹ \\(25\\) once; a minus sign takes ₹ \\(25\\) off the total.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "tier": "H",
    "question": "Which step is first wrong? Simplify \\((8d + 3) − (5d − 6) − 2d\\). Step 1: \\(8d + 3 − 5d + 6 − 2d\\). Step 2: \\(8d − 5d − 2d + 3 − 6\\). Step 3: \\(d − 3\\).",
    "options": [
      {
        "text": "Step 2: \\(8d − 5d − 2d + 3 − 6\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: \\(−(5d − 6) = −5d + 6\\). Step 1 adds \\(6\\) but Step 2 subtracts \\(6\\), so the number changed sign when regrouped. It should be \\(8d − 5d − 2d + 3 + 6\\), so Step 2 is the first wrong step."
      },
      {
        "text": "Step 1: \\(8d + 3 − 5d + 6 − 2d\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(8d + 3 − 5d + 6 − 2d\\). Read the minus before the bracket as changing only the first term, so expected the \\(6\\) to stay negative and rejected a positive \\(6\\). The minus changes every term: \\(−(5d − 6) = −5d + 6\\), so Step 1 is right.",
        "misconceptionId": "G7-PARTIAL:d17-B"
      },
      {
        "text": "Step 3: \\(d − 3\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(d − 3\\). Added \\(8\\), \\(5\\) and \\(2\\) \\((8 + 5 + 2 = 15)\\) and expected \\(15d\\), calling \\(d\\) wrong. But \\(8 − 5 − 2 = 1\\) and \\(3 − 6 = −3\\), so \\(d − 3\\) follows from Step 2 and the slip is earlier.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted the working because the final answer looks neat, without comparing each step with the one before. Step 1 adds \\(6\\) but Step 2 subtracts \\(6\\), so one step is wrong.",
        "misconceptionId": "G7-ALWAYSTRUE:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting a bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d17-B",
        "description": "Chose Step 1: \\(8d + 3 − 5d + 6 − 2d\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Read the minus before the bracket as changing only the first term, so expected the \\(6\\) to stay negative and rejected a positive \\(6\\).",
        "remediation": "The minus changes every term: \\(−(5d − 6) = −5d + 6\\), so Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 3: \\(d − 3\\)",
        "rootCause": "Error Location Misidentified — Added \\(8\\), \\(5\\) and \\(2\\) \\((8 + 5 + 2 = 15)\\) and expected \\(15d\\), calling \\(d\\) wrong.",
        "remediation": "But \\(8 − 5 − 2 = 1\\) and \\(3 − 6 = −3\\), so \\(d − 3\\) follows from Step 2 and the slip is earlier."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:d17-D",
        "description": "Chose No step is wrong",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the working because the final answer looks neat, without comparing each step with the one before.",
        "remediation": "Step 1 adds \\(6\\) but Step 2 subtracts \\(6\\), so one step is wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "tier": "H",
    "question": "Anil has some money. Bina has ₹ \\(20\\) more. Chitra has twice Anil’s amount. Together they have ₹ \\(96\\). How much does Anil have?",
    "options": [
      {
        "text": "₹ \\(38\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(38\\). Took \\(20\\) from \\(96\\), \\(96 − 20 = 76\\), but split it between \\(2\\) people, \\(76 ÷ 2 = 38\\), leaving Chitra out; Anil’s amount is \\(1\\) part of \\(4\\), so \\(76 ÷ 4 = 19\\).",
        "misconceptionId": "G7-OTHER:d18-A"
      },
      {
        "text": "₹ \\(29\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(29\\). Added the extra ₹ \\(20\\) to the total, \\(96 + 20 = 116\\), instead of taking it away, then divided by \\(4\\), \\(116 ÷ 4 = 29\\); \\(96 − 20 = 76\\), and \\(76 ÷ 4 = 19\\).",
        "misconceptionId": "G7-OPSWAP:d18-B"
      },
      {
        "text": "₹ \\(19\\)",
        "correct": true,
        "feedback": "Correct. The three amounts total \\(96\\): \\(n + (n + 20) + 2n = 96\\), so \\(4n + 20 = 96\\), \\(4n = 76\\) and \\(n = 19\\)."
      },
      {
        "text": "₹ \\(24\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\). Shared ₹ \\(96\\) among \\(4\\) equal parts, \\(96 ÷ 4 = 24\\), ignoring Bina’s extra ₹ \\(20\\); take the \\(20\\) off first, \\(96 − 20 = 76\\), and \\(76 ÷ 4 = 19\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d18-A",
        "description": "Chose ₹ \\(38\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(20\\) from \\(96\\), \\(96 − 20 = 76\\), but split it between \\(2\\) people, \\(76 ÷ 2 = 38\\), leaving Chitra out; Anil’s amount is \\(1\\) part of \\(4\\), so \\(76 ÷ 4 = 19\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OPSWAP:d18-B",
        "description": "Chose ₹ \\(29\\)",
        "rootCause": "Wrong Operation Substituted — Added the extra ₹ \\(20\\) to the total, \\(96 + 20 = 116\\), instead of taking it away, then divided by \\(4\\), \\(116 ÷ 4 = 29\\); \\(96 − 20 = 76\\), and \\(76 ÷ 4 = 19\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d18-D",
        "description": "Chose ₹ \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared ₹ \\(96\\) among \\(4\\) equal parts, \\(96 ÷ 4 = 24\\), ignoring Bina’s extra ₹ \\(20\\); take the \\(20\\) off first, \\(96 − 20 = 76\\), and \\(76 ÷ 4 = 19\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "tier": "H",
    "question": "A pen costs ₹ \\(p\\). Which situation gives \\(3(p + 4) − 10\\)?",
    "options": [
      {
        "text": "\\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, then a ₹ \\(10\\) bag added",
        "correct": false,
        "feedback": "Chose \\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, then a ₹ \\(10\\) bag added. Changed the minus after the bracket into a plus, \\(3(p + 4) + 10\\). With \\(p = 20\\) that is \\(3 × 24 + 10 = 82\\), not \\(62\\).",
        "misconceptionId": "G7-SIGN:d19-A"
      },
      {
        "text": "\\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, with ₹ \\(10\\) off each set",
        "correct": false,
        "feedback": "Chose \\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, with ₹ \\(10\\) off each set. Put the \\(10\\) inside the bracket, \\(3(p + 4 − 10)\\), so the discount came off every set. With \\(p = 20\\) that is \\(3 × (20 + 4 − 10) = 42\\), not \\(62\\).",
        "misconceptionId": "G7-SCOPE:d19-B"
      },
      {
        "text": "\\(3\\) pens and one ₹ \\(4\\) eraser, then ₹ \\(10\\) off the bill",
        "correct": false,
        "feedback": "Chose \\(3\\) pens and one ₹ \\(4\\) eraser, then ₹ \\(10\\) off the bill. Multiplied only \\(p\\) by \\(3\\) and left the \\(4\\) alone, \\(3p + 4 − 10\\). With \\(p = 20\\) that is \\(60 + 4 − 10 = 54\\), but \\(3(p + 4) − 10\\) is \\(3 × 24 − 10 = 62\\).",
        "misconceptionId": "G7-PARTIAL:d19-C"
      },
      {
        "text": "\\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, then ₹ \\(10\\) off the bill",
        "correct": true,
        "feedback": "Correct. The bracket \\(p + 4\\) is one set, a pen and a ₹ \\(4\\) eraser; \\(3(p + 4)\\) is \\(3\\) sets, and the \\(10\\) is ₹ \\(10\\) taken off the bill. With \\(p = 20\\) that is \\(3 × 24 − 10 = 62\\)."
      }
    ],
    "backward": "No Stage 7 source covers a situation for a bracketed expression; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d19-A",
        "description": "Chose \\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, then a ₹ \\(10\\) bag added",
        "rootCause": "Sign Error (Negative Numbers) — Changed the minus after the bracket into a plus, \\(3(p + 4) + 10\\).",
        "remediation": "With \\(p = 20\\) that is \\(3 × 24 + 10 = 82\\), not \\(62\\)."
      },
      {
        "misconceptionId": "G7-SCOPE:d19-B",
        "description": "Chose \\(3\\) sets, each a pen and a ₹ \\(4\\) eraser, with ₹ \\(10\\) off each set",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Put the \\(10\\) inside the bracket, \\(3(p + 4 − 10)\\), so the discount came off every set.",
        "remediation": "With \\(p = 20\\) that is \\(3 × (20 + 4 − 10) = 42\\), not \\(62\\)."
      },
      {
        "misconceptionId": "G7-PARTIAL:d19-C",
        "description": "Chose \\(3\\) pens and one ₹ \\(4\\) eraser, then ₹ \\(10\\) off the bill",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only \\(p\\) by \\(3\\) and left the \\(4\\) alone, \\(3p + 4 − 10\\).",
        "remediation": "With \\(p = 20\\) that is \\(60 + 4 − 10 = 54\\), but \\(3(p + 4) − 10\\) is \\(3 × 24 − 10 = 62\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Formulae",
    "tier": "H",
    "question": "Which step is first wrong? Rearrange \\(v = \\frac{(3k − 4)}{2}\\). Step 1: \\(2v = 3k − 4\\). Step 2: \\(2v + 4 = 3k\\). Step 3: \\(k = \\frac{(2v + 4)}{3}\\).",
    "options": [
      {
        "text": "Step 1: \\(2v = 3k − 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(2v = 3k − 4\\). Thought the \\(4\\) also needed doubling, but multiplying by \\(2\\) only cancels the division by \\(2\\); with \\(k = 6\\), \\(v = 7\\), and \\(2 × 7 = 14\\) and \\(3 × 6 − 4 = 14\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-A"
      },
      {
        "text": "No step is wrong in this working",
        "correct": true,
        "feedback": "Correct. Test each line with \\(k = 6\\), \\(v = 7\\): \\(2 × 7 = 14\\) and \\(3 × 6 − 4 = 14\\); \\(14 + 4 = 18\\) and \\(3 × 6 = 18\\); \\(18 ÷ 3 = 6\\). Every line holds, so no step is wrong."
      },
      {
        "text": "Step 3: \\(k = \\frac{(2v + 4)}{3}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(k = \\frac{(2v + 4)}{3}\\). Thought the \\(3\\) should be multiplied, but dividing \\(3k\\) by \\(3\\) leaves \\(k\\): \\(14 + 4 = 18\\) and \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G7-STEP:d20-C"
      },
      {
        "text": "Step 2: \\(2v + 4 = 3k\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(2v + 4 = 3k\\). Thought the \\(4\\) should be subtracted because the formula shows − \\(4\\), but adding \\(4\\) cancels it: \\(14 + 4 = 18\\) and \\(3 × 6 = 18\\).",
        "misconceptionId": "G7-STEP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a formula with a fraction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d20-A",
        "description": "Chose Step 1: \\(2v = 3k − 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought the \\(4\\) also needed doubling, but multiplying by \\(2\\) only cancels the division by \\(2\\); with \\(k = 6\\), \\(v = 7\\), and \\(2 × 7 = 14\\) and \\(3 × 6 − 4 = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-STEP:d20-C",
        "description": "Chose Step 3: \\(k = \\frac{(2v + 4)}{3}\\)",
        "rootCause": "Error Location Misidentified — Thought the \\(3\\) should be multiplied, but dividing \\(3k\\) by \\(3\\) leaves \\(k\\): \\(14 + 4 = 18\\) and \\(18 ÷ 3 = 6\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d20-D",
        "description": "Chose Step 2: \\(2v + 4 = 3k\\)",
        "rootCause": "Error Location Misidentified — Thought the \\(4\\) should be subtracted because the formula shows − \\(4\\), but adding \\(4\\) cancels it: \\(14 + 4 = 18\\) and \\(3 × 6 = 18\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Which step is first wrong? Simplify \\((7q + 5) − (3q − 4) + 2q\\). Step 1: \\(7q + 5 − 3q + 4 + 2q\\). Step 2: \\(7q − 3q + 2q + 5 − 4\\). Step 3: \\(6q + 1\\).",
    "options": [
      {
        "text": "Step 1: \\(7q + 5 − 3q + 4 + 2q\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(7q + 5 − 3q + 4 + 2q\\). Changed the sign of the \\(5\\) as well as the signs inside the bracket, expecting every number to flip. Only the bracket after the minus changes: \\(−(3q − 4) = −3q + 4\\), and the \\(5\\) keeps its plus sign, so Step 1 is right.",
        "misconceptionId": "G7-INEQUALITY:r1-A"
      },
      {
        "text": "Step 3: \\(6q + 1\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(6q + 1\\). Combined \\(5\\) and \\(4\\) as \\(5 + 4 = 9\\) and expected \\(6q + 9\\), so doubted the \\(1\\). But Step 2 has \\(5 − 4 = 1\\), so Step 3 follows from Step 2 and the slip is earlier.",
        "misconceptionId": "G7-STEP:r1-B"
      },
      {
        "text": "Step 2: \\(7q − 3q + 2q + 5 − 4\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: \\(−(3q − 4) = −3q + 4\\). Step 1 adds \\(4\\) but Step 2 subtracts \\(4\\), so the number changed sign when regrouped. It should be \\(7q − 3q + 2q + 5 + 4\\), so Step 2 is the first wrong step."
      },
      {
        "text": "No step is wrong in this simplifying",
        "correct": false,
        "feedback": "Chose No step is wrong in this simplifying. Accepted the working because the final answer looks neat, without comparing each step with the one before. Step 1 adds \\(4\\) but Step 2 subtracts \\(4\\), so one step is wrong.",
        "misconceptionId": "G7-ALWAYSTRUE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in subtracting a bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INEQUALITY:r1-A",
        "description": "Chose Step 1: \\(7q + 5 − 3q + 4 + 2q\\)",
        "rootCause": "Inequality Direction Reversed — Changed the sign of the \\(5\\) as well as the signs inside the bracket, expecting every number to flip.",
        "remediation": "Only the bracket after the minus changes: \\(−(3q − 4) = −3q + 4\\), and the \\(5\\) keeps its plus sign, so Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:r1-B",
        "description": "Chose Step 3: \\(6q + 1\\)",
        "rootCause": "Error Location Misidentified — Combined \\(5\\) and \\(4\\) as \\(5 + 4 = 9\\) and expected \\(6q + 9\\), so doubted the \\(1\\).",
        "remediation": "But Step 2 has \\(5 − 4 = 1\\), so Step 3 follows from Step 2 and the slip is earlier."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r1-D",
        "description": "Chose No step is wrong in this simplifying",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the working because the final answer looks neat, without comparing each step with the one before.",
        "remediation": "Step 1 adds \\(4\\) but Step 2 subtracts \\(4\\), so one step is wrong."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Sides of a triangle in cm: \\(x\\); \\(x + 3\\); \\(2x\\). Perimeter \\(71\\) cm. Shortest side?",
    "options": [
      {
        "text": "\\(34\\) cm",
        "correct": false,
        "feedback": "Chose \\(34\\) cm. Solved \\(4x = 68\\) to get \\(x = 17\\), then doubled it, \\(2 × 17 = 34\\), which is the longest side; the shortest side is \\(x = 17\\).",
        "misconceptionId": "G7-OTHER:r2-A"
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Read \\(2x\\) as \\(x + 2\\), so the sides add to \\(x + (x + 3) + (x + 2) = 3x + 5 = 71\\), \\(3x = 66\\) and \\(x = 22\\); twice the first side is \\(2x\\), so \\(4x + 3 = 71\\) and \\(x = 17\\).",
        "misconceptionId": "G7-NOTATION:r2-B"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Solved \\(4x + 3 = 71\\) correctly, \\(71 − 3 = 68\\) and \\(68 ÷ 4 = 17\\), but gave the second side, \\(17 + 3 = 20\\); the question asks for the shortest side, \\(x = 17\\).",
        "misconceptionId": "G7-WRONGQ:r2-C"
      },
      {
        "text": "\\(17\\) cm",
        "correct": true,
        "feedback": "Correct. The sides add to \\(71\\): \\(x + (x + 3) + 2x = 71\\), so \\(4x = 68\\) and \\(x = 17\\), the shortest side."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building an equation from a story with three amounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r2-A",
        "description": "Chose \\(34\\) cm",
        "rootCause": "Not Yet Grouped (Grade 7) — Solved \\(4x = 68\\) to get \\(x = 17\\), then doubled it, \\(2 × 17 = 34\\), which is the longest side; the shortest side is \\(x = 17\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-NOTATION:r2-B",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(2x\\) as \\(x + 2\\), so the sides add to \\(x + (x + 3) + (x + 2) = 3x + 5 = 71\\), \\(3x = 66\\) and \\(x = 22\\); twice the first side is \\(2x\\), so \\(4x + 3 = 71\\) and \\(x = 17\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-WRONGQ:r2-C",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Wrong Value Reported — Solved \\(4x + 3 = 71\\) correctly, \\(71 − 3 = 68\\) and \\(68 ÷ 4 = 17\\), but gave the second side, \\(17 + 3 = 20\\); the question asks for the shortest side, \\(x = 17\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A ticket costs ₹ \\(q\\). Which situation gives \\(5(q − 2) + 6\\)?",
    "options": [
      {
        "text": "\\(5\\) tickets, each ₹ \\(2\\) cheaper, then a ₹ \\(6\\) snack",
        "correct": true,
        "feedback": "Correct. The bracket \\(q − 2\\) is one ticket at ₹ \\(2\\) less; \\(5(q − 2)\\) is \\(5\\) of them, and the \\(6\\) is a ₹ \\(6\\) snack added. With \\(q = 10\\) that is \\(5 × 8 + 6 = 46\\)."
      },
      {
        "text": "\\(6\\) tickets, each ₹ \\(2\\) cheaper, then a ₹ \\(5\\) snack",
        "correct": false,
        "feedback": "Chose \\(6\\) tickets, each ₹ \\(2\\) cheaper, then a ₹ \\(5\\) snack. Swapped the \\(5\\) and the \\(6\\), giving \\(6(q − 2) + 5\\). With \\(q = 10\\) that is \\(6 × 8 + 5 = 53\\), not \\(46\\).",
        "misconceptionId": "G7-SWAP:r3-B"
      },
      {
        "text": "\\(5\\) tickets, each ₹ \\(2\\) cheaper, then ₹ \\(6\\) off the bill",
        "correct": false,
        "feedback": "Chose \\(5\\) tickets, each ₹ \\(2\\) cheaper, then ₹ \\(6\\) off the bill. Read the plus \\(6\\) as a discount, \\(5(q − 2) − 6\\). With \\(q = 10\\) that is \\(5 × 8 − 6 = 34\\), but \\(5(q − 2) + 6\\) is \\(5 × 8 + 6 = 46\\).",
        "misconceptionId": "G7-WORDEXPR:r3-C"
      },
      {
        "text": "\\(5\\) tickets, then \\(2\\) tickets returned and a ₹ \\(6\\) snack",
        "correct": false,
        "feedback": "Chose \\(5\\) tickets, then \\(2\\) tickets returned and a ₹ \\(6\\) snack. Treated the \\(2\\) as a number of tickets, so \\(5q − 2q + 6\\). With \\(q = 10\\) that is \\(50 − 20 + 6 = 36\\), not \\(46\\).",
        "misconceptionId": "G7-WORDEXPR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a situation for a bracketed expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r3-B",
        "description": "Chose \\(6\\) tickets, each ₹ \\(2\\) cheaper, then a ₹ \\(5\\) snack",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(5\\) and the \\(6\\), giving \\(6(q − 2) + 5\\).",
        "remediation": "With \\(q = 10\\) that is \\(6 × 8 + 5 = 53\\), not \\(46\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r3-C",
        "description": "Chose \\(5\\) tickets, each ₹ \\(2\\) cheaper, then ₹ \\(6\\) off the bill",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the plus \\(6\\) as a discount, \\(5(q − 2) − 6\\).",
        "remediation": "With \\(q = 10\\) that is \\(5 × 8 − 6 = 34\\), but \\(5(q − 2) + 6\\) is \\(5 × 8 + 6 = 46\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r3-D",
        "description": "Chose \\(5\\) tickets, then \\(2\\) tickets returned and a ₹ \\(6\\) snack",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Treated the \\(2\\) as a number of tickets, so \\(5q − 2q + 6\\).",
        "remediation": "With \\(q = 10\\) that is \\(50 − 20 + 6 = 36\\), not \\(46\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Which step is first wrong? Writing six less than three times \\(q\\). Step 1: Three times \\(q\\) is \\(3q\\). Step 2: Six less than \\(3q\\) is \\(6 − 3q\\). Step 3: So the expression is \\(6 − 3q\\).",
    "options": [
      {
        "text": "Step 1: Three times \\(q\\) is \\(3q\\)",
        "correct": false,
        "feedback": "Chose Step 1: Three times \\(q\\) is \\(3q\\). Read three times \\(q\\) as \\(q^{3}\\), putting the \\(3\\) as a power instead of a multiplier. With \\(q = 5\\), three times \\(q\\) is \\(3 × 5 = 15\\), but \\(q^{3}\\) is \\(5 × 5 × 5 = 125\\), so Step 1 is right.",
        "misconceptionId": "G7-WRONGOP:r4-A"
      },
      {
        "text": "Step 2: Six less than \\(3q\\) is \\(6 − 3q\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: with \\(q = 5\\), three times \\(q\\) is \\(15\\). Six less than \\(15\\) is \\(15 − 6 = 9\\), but Step 2 writes \\(6 − 3q\\), which is \\(6 − 15 = −9\\), so Step 2 is the first wrong step; it should be \\(3q − 6\\)."
      },
      {
        "text": "Step 3: So the expression is \\(6 − 3q\\)",
        "correct": false,
        "feedback": "Chose Step 3: So the expression is \\(6 − 3q\\). Doubted the last line because it gives a negative answer; but a line is judged against the line before it, and Step 3 repeats Step 2, so the slip came earlier, in Step 2.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "No step is wrong in this expression",
        "correct": false,
        "feedback": "Chose No step is wrong in this expression. Accepted \\(6 − 3q\\) because it lists the numbers in the order they are spoken. With \\(q = 5\\), six less than \\(15\\) is \\(9\\), but \\(6 − 15 = −9\\).",
        "misconceptionId": "G7-WORDEXPR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an expression written from words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r4-A",
        "description": "Chose Step 1: Three times \\(q\\) is \\(3q\\)",
        "rootCause": "Wrong Operation Substituted — Read three times \\(q\\) as \\(q^{3}\\), putting the \\(3\\) as a power instead of a multiplier.",
        "remediation": "With \\(q = 5\\), three times \\(q\\) is \\(3 × 5 = 15\\), but \\(q^{3}\\) is \\(5 × 5 × 5 = 125\\), so Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: So the expression is \\(6 − 3q\\)",
        "rootCause": "Error Location Misidentified — Doubted the last line because it gives a negative answer; but a line is judged against the line before it, and Step 3 repeats Step 2, so the slip came earlier, in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r4-D",
        "description": "Chose No step is wrong in this expression",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Accepted \\(6 − 3q\\) because it lists the numbers in the order they are spoken.",
        "remediation": "With \\(q = 5\\), six less than \\(15\\) is \\(9\\), but \\(6 − 15 = −9\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "The fare in ₹ is \\(q = \\frac{5n}{8} + 80\\). What is the fare when \\(n = 400\\)?",
    "options": [
      {
        "text": "₹ \\(260\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(260\\). Added \\(80\\) to \\(5n\\) first \\((2000 + 80 = 2080)\\) and divided everything by \\(8\\) \\((2080 ÷ 8 = 260)\\), but the \\(8\\) divides only the \\(5n\\) part.",
        "misconceptionId": "G7-INCOMPLETE:r5-A"
      },
      {
        "text": "₹ \\(130\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(130\\). Dropped the \\(5\\) and worked out \\(400 ÷ 8 = 50\\), then added \\(80\\) \\((50 + 80 = 130)\\), but \\(\\frac{5n}{8}\\) means \\(5 × 400 ÷ 8\\).",
        "misconceptionId": "G7-NOTATION:r5-B"
      },
      {
        "text": "₹ \\(135\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(135\\). Added \\(5\\) in place of multiplying by it \\((5 + 400 ÷ 8 + 80 = 5 + 50 + 80 = 135)\\), but \\(5n\\) means \\(5\\) times \\(400\\).",
        "misconceptionId": "G7-WRONGOP:r5-C"
      },
      {
        "text": "₹ \\(330\\)",
        "correct": true,
        "feedback": "Correct. \\(5n = 5 × 400 = 2000\\), then \\(2000 ÷ 8 = 250\\), then add \\(80\\): \\(250 + 80 = 330\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for substituting into a formula with a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r5-A",
        "description": "Chose ₹ \\(260\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(80\\) to \\(5n\\) first \\((2000 + 80 = 2080)\\) and divided everything by \\(8\\) \\((2080 ÷ 8 = 260)\\), but the \\(8\\) divides only the \\(5n\\) part.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-NOTATION:r5-B",
        "description": "Chose ₹ \\(130\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Dropped the \\(5\\) and worked out \\(400 ÷ 8 = 50\\), then added \\(80\\) \\((50 + 80 = 130)\\), but \\(\\frac{5n}{8}\\) means \\(5 × 400 ÷ 8\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-C",
        "description": "Chose ₹ \\(135\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) in place of multiplying by it \\((5 + 400 ÷ 8 + 80 = 5 + 50 + 80 = 135)\\), but \\(5n\\) means \\(5\\) times \\(400\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solving \\(15 − 3k = 6\\). Which step is first wrong? Step 1: \\(−3k = 6 − 15\\). Step 2: \\(−3k = −9\\). Step 3: \\(k = −3\\).",
    "options": [
      {
        "text": "Step 1: \\(−3k = 6 − 15\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(−3k = 6 − 15\\). Changed the left side to \\(3k\\) after taking away \\(15\\), dropping its minus sign; \\(15 − 3k − 15 = −3k\\), so the line is right.",
        "misconceptionId": "G7-SIGN:r6-A"
      },
      {
        "text": "Step 3: \\(k = −3\\)",
        "correct": true,
        "feedback": "Correct. Step 3 is first wrong: \\(−9 ÷ (−3) = 3\\), since a negative divided by a negative is positive, so \\(k = 3\\); check \\(15 − 3 × 3 = 6\\)."
      },
      {
        "text": "No step is wrong: \\(k = −3\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(k = −3\\). Read the last line as following from the one above and skipped the check; \\(15 − 3 × (−3) = 24\\), not \\(6\\), while \\(15 − 3 × 3 = 6\\).",
        "misconceptionId": "G7-ALWAYSTRUE:r6-C"
      },
      {
        "text": "Step 2: \\(−3k = −9\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(−3k = −9\\). Doubted the minus on \\(−9\\) and recomputed \\(6 − 15\\) as \\(9\\); but \\(6\\) is less than \\(15\\), so \\(6 − 15 = −9\\) and the line is right.",
        "misconceptionId": "G7-WORDEXPR:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step with a negative coefficient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r6-A",
        "description": "Chose Step 1: \\(−3k = 6 − 15\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the left side to \\(3k\\) after taking away \\(15\\), dropping its minus sign; \\(15 − 3k − 15 = −3k\\), so the line is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r6-C",
        "description": "Chose No step is wrong: \\(k = −3\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Read the last line as following from the one above and skipped the check; \\(15 − 3 × (−3) = 24\\), not \\(6\\), while \\(15 − 3 × 3 = 6\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r6-D",
        "description": "Chose Step 2: \\(−3k = −9\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Doubted the minus on \\(−9\\) and recomputed \\(6 − 15\\) as \\(9\\); but \\(6\\) is less than \\(15\\), so \\(6 − 15 = −9\\) and the line is right.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "An isosceles triangle has equal sides \\(\\frac{v}{2} + 5\\) and base \\(v\\). Which expression gives its perimeter?",
    "options": [
      {
        "text": "\\(2v + 10\\)",
        "correct": true,
        "feedback": "Correct. Two equal sides give \\(2(\\frac{v}{2} + 5) = v + 10\\), and the base adds \\(v\\): \\(v + 10 + v = 2v + 10\\). With \\(v = 2\\) the sides are \\(6\\), \\(6\\) and \\(2\\), and \\(6 + 6 + 2 = 14 = 4 + 10\\)."
      },
      {
        "text": "\\(2v + 5\\)",
        "correct": false,
        "feedback": "Chose \\(2v + 5\\). Wrote the \\(5\\) once instead of once for each equal side, \\(v + 5 + v\\). With \\(v = 2\\) that gives \\(4 + 5 = 9\\), not \\(14\\).",
        "misconceptionId": "G7-WRONGOP:r7-B"
      },
      {
        "text": "\\(3v + 10\\)",
        "correct": false,
        "feedback": "Chose \\(3v + 10\\). Counted the base twice along with both equal sides, \\(2(\\frac{v}{2} + 5) + 2v\\). With \\(v = 2\\) that is \\(6 + 6 + 2 + 2 = 16\\), not \\(14\\).",
        "misconceptionId": "G7-PERIMEXPR:r7-C"
      },
      {
        "text": "\\(\\frac{3v}{2} + 10\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3v}{2} + 10\\). Doubled the \\(5\\) to \\(10\\) but left \\(\\frac{v}{2}\\) undoubled, \\(\\frac{v}{2} + 10 + v\\). With \\(v = 2\\) that is \\(1 + 10 + 2 = 13\\), not \\(14\\).",
        "misconceptionId": "G7-REARRANGE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a perimeter with a fractional side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r7-B",
        "description": "Chose \\(2v + 5\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(5\\) once instead of once for each equal side, \\(v + 5 + v\\).",
        "remediation": "With \\(v = 2\\) that gives \\(4 + 5 = 9\\), not \\(14\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r7-C",
        "description": "Chose \\(3v + 10\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Counted the base twice along with both equal sides, \\(2(\\frac{v}{2} + 5) + 2v\\).",
        "remediation": "With \\(v = 2\\) that is \\(6 + 6 + 2 + 2 = 16\\), not \\(14\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:r7-D",
        "description": "Chose \\(\\frac{3v}{2} + 10\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Doubled the \\(5\\) to \\(10\\) but left \\(\\frac{v}{2}\\) undoubled, \\(\\frac{v}{2} + 10 + v\\).",
        "remediation": "With \\(v = 2\\) that is \\(1 + 10 + 2 = 13\\), not \\(14\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(f = 600 − 8n\\) litres remain in a tank. Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(n = \\frac{(f − 600)}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{(f − 600)}{8}\\). Subtracted \\(600\\) from both sides, divided by \\(8\\) and dropped the minus sign; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(440 − 600 = −160\\), so \\(−160 ÷ 8 = −20\\), not \\(20\\).",
        "misconceptionId": "G7-REARRANGE:r8-A"
      },
      {
        "text": "\\(n = 8(600 − f)\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8(600 − f)\\). Multiplied by \\(8\\) instead of dividing; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(600 − 440 = 160\\), so \\(8 × 160 = 1280\\), not \\(20\\).",
        "misconceptionId": "G7-OPSWAP:r8-B"
      },
      {
        "text": "\\(n = \\frac{(600 − f)}{8}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(8n\\) to both sides: \\(f + 8n = 600\\), subtract \\(f\\): \\(8n = 600 − f\\), then divide by \\(8\\): \\(n = \\frac{(600 − f)}{8}\\). Check: \\(f = 440\\) gives \\(600 − 440 = 160\\) and \\(160 ÷ 8 = 20\\)."
      },
      {
        "text": "\\(n = \\frac{600}{8} − f\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{600}{8} − f\\). Divided only the \\(600\\) by \\(8\\) and left the other term alone; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(600 ÷ 8 − 440 = 75 − 440 = −365\\), not \\(20\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing the subject of a formula with a subtracted term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:r8-A",
        "description": "Chose \\(n = \\frac{(f − 600)}{8}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(600\\) from both sides, divided by \\(8\\) and dropped the minus sign; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(440 − 600 = −160\\), so \\(−160 ÷ 8 = −20\\), not \\(20\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:r8-B",
        "description": "Chose \\(n = 8(600 − f)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(8\\) instead of dividing; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(600 − 440 = 160\\), so \\(8 × 160 = 1280\\), not \\(20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-D",
        "description": "Chose \\(n = \\frac{600}{8} − f\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(600\\) by \\(8\\) and left the other term alone; with \\(n = 20\\), \\(f = 600 − 8 × 20 = 440\\), and \\(600 ÷ 8 − 440 = 75 − 440 = −365\\), not \\(20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which step is first wrong for \\(60 − 4n^{2}\\) when \\(n = −3\\)? Step 1: \\(n^{2} = (−3) × (−3) = 9\\). Step 2: \\(4n^{2} = (4 × (−3))^{2} = 144\\). Step 3: \\(60 − 144 = −84\\).",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Expected the square of a negative number to be negative, \\(−9\\); but \\((−3) × (−3) = 9\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r9-A"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 squares \\(4 × (−3)\\) as a whole \\(((−12)^{2} = 144)\\), but only \\(n\\) is squared in \\(4n^{2}\\): \\(4 × 9 = 36\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Subtracted the wrong way round, expecting \\(144 − 60 = 84\\); the expression starts with \\(60\\), so \\(60 − 144 = −84\\) follows correctly from Step 2.",
        "misconceptionId": "G7-STEP:r9-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked the arithmetic, \\((−12)^{2} = 144\\) and \\(60 − 144 = −84\\), and trusted the lines; but \\(4n^{2}\\) means \\(4 × n^{2}\\), and \\(4 × 9 = 36\\), not \\(144\\).",
        "misconceptionId": "G7-NOTATION:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step when a negative is substituted into a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r9-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Expected the square of a negative number to be negative, \\(−9\\); but \\((−3) × (−3) = 9\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r9-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Subtracted the wrong way round, expecting \\(144 − 60 = 84\\); the expression starts with \\(60\\), so \\(60 − 144 = −84\\) follows correctly from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-NOTATION:r9-D",
        "description": "Chose No step is wrong",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Checked the arithmetic, \\((−12)^{2} = 144\\) and \\(60 − 144 = −84\\), and trusted the lines; but \\(4n^{2}\\) means \\(4 × n^{2}\\), and \\(4 × 9 = 36\\), not \\(144\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which step is first wrong in simplifying \\(4(3q − 2) − 2(q − 5)\\)? Step 1: \\(4(3q − 2) = 12q − 8\\). Step 2: \\(2(q − 5) = 2q − 5\\). Step 3: \\(12q − 8 − (2q − 5) = 10q − 3\\).",
    "options": [
      {
        "text": "Step 1: \\(4(3q − 2) = 12q − 8\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4(3q − 2) = 12q − 8\\). Took \\(4 × (−2)\\) as positive \\(8\\), expecting \\(12q + 8\\), as if a negative inside changed sign when multiplied; but \\(4 × (−2) = −8\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 3: \\(12q − 8 − (2q − 5) = 10q − 3\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(12q − 8 − (2q − 5) = 10q − 3\\). Expected \\(−(2q − 5)\\) to give \\(−2q − 5\\), so \\(10q − 3\\) looked wrong; but \\(−(2q − 5) = −2q + 5\\), so Step 3 follows correctly from Step 2.",
        "misconceptionId": "G7-STEP:r10-B"
      },
      {
        "text": "Step 2: \\(2(q − 5) = 2q − 5\\)",
        "correct": true,
        "feedback": "Correct. Step 2 multiplies only the first term: \\(2 × q = 2q\\), but \\(2 × (−5) = −10\\), not \\(−5\\). The right working is \\(12q − 8 − (2q − 10) = 12q − 8 − 2q + 10 = 10q + 2\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked the arithmetic of Step 3 (\\(12q − 2q = 10q\\) and \\(−8 + 5 = −3\\)), which follows from Step 2, and never tested \\(2 × (−5)\\); it is \\(−10\\), not \\(−5\\).",
        "misconceptionId": "G7-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in expanding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 1: \\(4(3q − 2) = 12q − 8\\)",
        "rootCause": "Error Location Misidentified — Took \\(4 × (−2)\\) as positive \\(8\\), expecting \\(12q + 8\\), as if a negative inside changed sign when multiplied; but \\(4 × (−2) = −8\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r10-B",
        "description": "Chose Step 3: \\(12q − 8 − (2q − 5) = 10q − 3\\)",
        "rootCause": "Error Location Misidentified — Expected \\(−(2q − 5)\\) to give \\(−2q − 5\\), so \\(10q − 3\\) looked wrong; but \\(−(2q − 5) = −2q + 5\\), so Step 3 follows correctly from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r10-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked the arithmetic of Step 3 (\\(12q − 2q = 10q\\) and \\(−8 + 5 = −3\\)), which follows from Step 2, and never tested \\(2 × (−5)\\); it is \\(−10\\), not \\(−5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
  title: "Algebraic Expressions and Equations — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every algebraic expressions and equations cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1500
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
