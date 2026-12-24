// Algebraic Expressions and Equations — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-algebraic-expressions-equations-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch7AlgebraicExpressionsEquationsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-7-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 4;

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
    "tier": "S",
    "question": "\\(6c\\) is said to mean \\(6\\) cakes. What is wrong with that?",
    "options": [
      {
        "text": "c stands for a number, not for cakes.",
        "correct": true,
        "feedback": "Correct. c holds a number, so \\(6c\\) is \\(6\\) times that number and not a count of cakes."
      },
      {
        "text": "Nothing is wrong; a letter stands for the word it begins with.",
        "correct": false,
        "feedback": "Chose that nothing is wrong. Read the letter as the word it begins with, so c became cakes; a letter in an expression holds a number.",
        "misconceptionId": "G6-TESTVALUE:w1-B"
      },
      {
        "text": "The \\(6\\) should be written after the c.",
        "correct": false,
        "feedback": "Chose The \\(6\\) should be written after the c. Moved the numeral behind the letter, which is not how a product is written; the fault here is in the reading of c, not the order.",
        "misconceptionId": "G6-NEGATIVE:w1-C"
      },
      {
        "text": "c stands for \\(1\\), so \\(6c\\) is just \\(6\\).",
        "correct": false,
        "feedback": "Chose that c stands for \\(1\\). Fixed the letter at \\(1\\), which makes \\(6c\\) equal \\(6\\) every time; c may hold any number.",
        "misconceptionId": "G6-PLACEVALUE:w1-D"
      }
    ],
    "retryHint": "Ask what kind of thing a letter in an expression always holds.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TESTVALUE:w1-B",
        "description": "Chose Nothing is wrong; a letter stands for the word it begins with.",
        "rootCause": "Expressions Called Equal Without Testing a Value — Read the letter as the word it begins with, so c became cakes; a letter in an expression holds a number.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w1-C",
        "description": "Chose The \\(6\\) should be written after the c.",
        "rootCause": "Negative Number Error (Temperature) — Moved the numeral behind the letter, which is not how a product is written; the fault here is in the reading of c, not the order.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:w1-D",
        "description": "Chose c stands for \\(1\\), so \\(6c\\) is just \\(6\\).",
        "rootCause": "Place Value Confused (Digit Value) — Fixed the letter at \\(1\\), which makes \\(6c\\) equal \\(6\\) every time; c may hold any number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "H",
    "question": "Which term makes \\(3(p + 2) + 5p\\) = ☐ + \\(6\\) true?",
    "options": [
      {
        "text": "\\(5p\\)",
        "correct": false,
        "feedback": "Chose \\(5p\\). Copied the term outside the bracket and forgot the \\(3p\\) the bracket produces; both lots of \\(p\\) belong in the blank.",
        "misconceptionId": "G6-SOLVEORDER:w2-A"
      },
      {
        "text": "\\(8p\\)",
        "correct": true,
        "feedback": "Correct. \\(3(p + 2) = 3p + 6\\), and \\(3p + 5p = 8p\\), so the blank is \\(8p\\)."
      },
      {
        "text": "\\(10p\\)",
        "correct": false,
        "feedback": "Chose \\(10p\\). Swept the \\(2\\) in with the \\(p\\) terms, \\(3 + 2 + 5 = 10\\); expanding gives the constant \\(6\\), which is already written after the blank.",
        "misconceptionId": "G6-OTHER:w2-C"
      },
      {
        "text": "\\(3p\\)",
        "correct": false,
        "feedback": "Chose \\(3p\\). Kept only the \\(p\\) term from the bracket and left the \\(5p\\) outside unused.",
        "misconceptionId": "G6-SOLVEORDER:w2-D"
      }
    ],
    "retryHint": "Expand the bracket first, then collect every term that carries \\(p\\).",
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:w2-A",
        "description": "Chose \\(5p\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the term outside the bracket and forgot the \\(3p\\) the bracket produces; both lots of \\(p\\) belong in the blank.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-OTHER:w2-C",
        "description": "Chose \\(10p\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Swept the \\(2\\) in with the \\(p\\) terms, \\(3 + 2 + 5 = 10\\); expanding gives the constant \\(6\\), which is already written after the blank.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:w2-D",
        "description": "Chose \\(3p\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Kept only the \\(p\\) term from the bracket and left the \\(5p\\) outside unused.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "tier": "S",
    "question": "In P = 4s for a square's perimeter, s stands for what?",
    "options": [
      {
        "text": "The number of sides",
        "correct": false,
        "feedback": "Chose The number of sides. Took s for the \\(4\\) in the formula; the number of sides is already printed as \\(4\\).",
        "misconceptionId": "G6-OTHER:w3-A"
      },
      {
        "text": "The distance all the way round",
        "correct": false,
        "feedback": "Chose The distance all the way round. Took s for the perimeter; the perimeter is P, which is four times s.",
        "misconceptionId": "G6-PERIMEXPR:w3-B"
      },
      {
        "text": "The length of one side",
        "correct": true,
        "feedback": "Correct. Four sides of length s give P = 4s, so s is the length of one side."
      },
      {
        "text": "The square itself",
        "correct": false,
        "feedback": "Chose The square itself. Read the letter as the shape rather than as a number; a letter always stands for a number here.",
        "misconceptionId": "G6-WRONGQ:w3-D"
      }
    ],
    "retryHint": "Ask which quantity in the formula is already written as a numeral.",
    "backward": "6Ps5, making a rule with letters, from earlier years, covers stating a relationship generally with a letter; a formula as a named object is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w3-A",
        "description": "Chose The number of sides",
        "rootCause": "Not Yet Grouped (Grade 6) — Took s for the \\(4\\) in the formula; the number of sides is already printed as \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:w3-B",
        "description": "Chose The distance all the way round",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took s for the perimeter; the perimeter is P, which is four times s.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-WRONGQ:w3-D",
        "description": "Chose The square itself",
        "rootCause": "Wrong Value Reported — Read the letter as the shape rather than as a number; a letter always stands for a number here.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "tier": "S",
    "question": "Which situation does \\(3x = 24\\) say?",
    "options": [
      {
        "text": "My number is three times \\(24\\).",
        "correct": false,
        "feedback": "Chose My number is three times \\(24\\). Made the number the product, \\(x = 3 × 24\\); \\(3x = 24\\) makes \\(3x\\) the total.",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "My number is three more than \\(24\\).",
        "correct": false,
        "feedback": "Chose My number is three more than \\(24\\). Read the product as an addition and made the number the total; in symbols that is \\(x = 24 + 3\\).",
        "misconceptionId": "G6-OTHER:w4-B"
      },
      {
        "text": "Three more than my number is \\(24\\).",
        "correct": false,
        "feedback": "Chose Three more than my number is \\(24\\). Read \\(3x\\) as \\(x + 3\\); in symbols that situation is \\(x + 3 = 24\\).",
        "misconceptionId": "G6-NOTATION:w4-C"
      },
      {
        "text": "Three times my number is \\(24\\).",
        "correct": true,
        "feedback": "Correct. \\(3x\\) means three lots of \\(x\\), so the equation says three times the number comes to \\(24\\)."
      }
    ],
    "retryHint": "Read \\(3x\\) aloud before you read the equals sign.",
    "backward": "No Stage 6 source — reading an equation back into words is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose My number is three times \\(24\\).",
        "rootCause": "Wrong Operation Substituted — Made the number the product, \\(x = 3 × 24\\); \\(3x = 24\\) makes \\(3x\\) the total.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w4-B",
        "description": "Chose My number is three more than \\(24\\).",
        "rootCause": "Not Yet Grouped (Grade 6) — Read the product as an addition and made the number the total; in symbols that is \\(x = 24 + 3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-NOTATION:w4-C",
        "description": "Chose Three more than my number is \\(24\\).",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(3x\\) as \\(x + 3\\); in symbols that situation is \\(x + 3 = 24\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "tier": "C",
    "question": "Find the value of \\(4 + 6n\\) when \\(n = 7\\).",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Added \\(4\\) and \\(6\\) first and then multiplied, \\(10 × 7 = 70\\); the multiplication \\(6n\\) comes first, so the value is \\(4 + 42 = 46\\).",
        "misconceptionId": "G6-MULTALL:w5-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Added the coefficient to the value, \\(4 + 6 + 7 = 17\\); the \\(6\\) in front of \\(n\\) multiplies it, so the value is \\(4 + 42 = 46\\).",
        "misconceptionId": "G6-MULTALL:w5-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Worked \\(6 × 7 = 42\\) and left the \\(4\\) out; the constant belongs in the value, so it is \\(4 + 42 = 46\\).",
        "misconceptionId": "G6-CONSTDROP:w5-C"
      },
      {
        "text": "\\(46\\)",
        "correct": true,
        "feedback": "Correct. \\(6n\\) is \\(6 × 7 = 42\\), and that is added to \\(4\\), giving \\(4 + 42 = 46\\)."
      }
    ],
    "retryHint": "Decide which operation the expression does first, then do the other one.",
    "backward": "6Nc22, the laws of arithmetic, from Stage 6, for the order of operations, extended here beyond numbers to an expression with a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:w5-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added \\(4\\) and \\(6\\) first and then multiplied, \\(10 × 7 = 70\\); the multiplication \\(6n\\) comes first, so the value is \\(4 + 42 = 46\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-MULTALL:w5-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(4 + 6 + 7 = 17\\); the \\(6\\) in front of \\(n\\) multiplies it, so the value is \\(4 + 42 = 46\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-CONSTDROP:w5-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Constant Term Left Out of the Answer — Worked \\(6 × 7 = 42\\) and left the \\(4\\) out; the constant belongs in the value, so it is \\(4 + 42 = 46\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Twice a number \\(p\\), plus \\(10\\), is \\(70\\). Find \\(p + 20\\).",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Stopped at the value of \\(p\\) and never added the \\(20\\); \\(p = 30\\), so \\(p + 20 = 50\\).",
        "misconceptionId": "G6-SOLVEEND:w6-A"
      },
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. \\(2p = 70 − 10 = 60\\), so \\(p = 30\\) and \\(p + 20 = 50\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Divided \\(70\\) by \\(2\\) and left the \\(10\\) alone, so \\(p\\) became \\(35\\) and \\(35 + 20 = 55\\); the \\(10\\) comes off first.",
        "misconceptionId": "G6-CONSTDROP:w6-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Added the \\(10\\) instead of subtracting it, so \\(70 + 10 = 80\\), \\(p = 40\\) and \\(40 + 20 = 60\\); subtracting gives \\(p = 30\\).",
        "misconceptionId": "G6-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Undo the added \\(10\\) first, then the doubling, and only then deal with \\(p + 20\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:w6-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Stopped at the value of \\(p\\) and never added the \\(20\\); \\(p = 30\\), so \\(p + 20 = 50\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-CONSTDROP:w6-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Constant Term Left Out of the Answer — Divided \\(70\\) by \\(2\\) and left the \\(10\\) alone, so \\(p\\) became \\(35\\) and \\(35 + 20 = 55\\); the \\(10\\) comes off first.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(10\\) instead of subtracting it, so \\(70 + 10 = 80\\), \\(p = 40\\) and \\(40 + 20 = 60\\); subtracting gives \\(p = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "tier": "S",
    "question": "How many terms has \\(7m + 9 − 3n + 6\\)?",
    "options": [
      {
        "text": "\\(4\\) terms",
        "correct": true,
        "feedback": "Correct. The signs split the expression into 7m; \\(9\\); \\(−3n\\) and \\(6\\), so it has \\(4\\) terms."
      },
      {
        "text": "\\(2\\) terms",
        "correct": false,
        "feedback": "Chose \\(2\\) terms. Kept only the parts carrying a letter and discarded both plain numbers; \\(9\\) and \\(6\\) are terms in their own right, making \\(4\\) in all.",
        "misconceptionId": "G6-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(1\\) term",
        "correct": false,
        "feedback": "Chose \\(1\\) term. Treated the whole line as one quantity because no bracket separates anything; each + or − sign begins a new term, and this expression holds \\(4\\).",
        "misconceptionId": "G6-SIGN:w7-C"
      },
      {
        "text": "\\(5\\) terms",
        "correct": false,
        "feedback": "Chose \\(5\\) terms. Split 7m into the numeral \\(7\\) and the letter m and counted each, giving one term too many; 7m is a single term.",
        "misconceptionId": "G6-COUNT:w7-D"
      }
    ],
    "retryHint": "Mark where each + or − sign splits the expression.",
    "backward": "The word term has no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w7-B",
        "description": "Chose \\(2\\) terms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept only the parts carrying a letter and discarded both plain numbers; \\(9\\) and \\(6\\) are terms in their own right, making \\(4\\) in all.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SIGN:w7-C",
        "description": "Chose \\(1\\) term",
        "rootCause": "Sign Error (Negative Numbers) — Treated the whole line as one quantity because no bracket separates anything; each + or − sign begins a new term, and this expression holds \\(4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-COUNT:w7-D",
        "description": "Chose \\(5\\) terms",
        "rootCause": "Counting Off-By-One — Split 7m into the numeral \\(7\\) and the letter m and counted each, giving one term too many; 7m is a single term.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "H",
    "question": "Is \\(3(a + 4) − a = 2a + 4\\) right? If not, give the right side.",
    "options": [
      {
        "text": "Right; both sides are \\(2a + 4\\)",
        "correct": false,
        "feedback": "Chose Right; both sides are \\(2a + 4\\). Multiplied only the a by \\(3\\) and left the \\(4\\), so \\(3a + 4 − a\\) looked like \\(2a + 4\\); the \\(4\\) also takes the \\(3\\), which gives \\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-A"
      },
      {
        "text": "Wrong; it is \\(4a + 12\\)",
        "correct": false,
        "feedback": "Chose Wrong; it is \\(4a + 12\\). Added the a instead of subtracting it, so \\(3a + a = 4a\\); the minus gives \\(3a − a = 2a\\).",
        "misconceptionId": "G6-OPSWAP:w8-B"
      },
      {
        "text": "Wrong; it is \\(2a + 12\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(3a + 12\\), and \\(3a − a\\) is \\(2a\\), so the right side is \\(2a + 12\\)."
      },
      {
        "text": "Wrong; it is \\(2a + 7\\)",
        "correct": false,
        "feedback": "Chose Wrong; it is \\(2a + 7\\). Added the \\(3\\) and the \\(4\\) instead of multiplying them, so \\(3 + 4 = 7\\); \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Expand the bracket first, then collect the a terms, then compare with the right side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w8-A",
        "description": "Chose Right; both sides are \\(2a + 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the a by \\(3\\) and left the \\(4\\), so \\(3a + 4 − a\\) looked like \\(2a + 4\\); the \\(4\\) also takes the \\(3\\), which gives \\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-B",
        "description": "Chose Wrong; it is \\(4a + 12\\)",
        "rootCause": "Wrong Operation Substituted — Added the a instead of subtracting it, so \\(3a + a = 4a\\); the minus gives \\(3a − a = 2a\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-D",
        "description": "Chose Wrong; it is \\(2a + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) and the \\(4\\) instead of multiplying them, so \\(3 + 4 = 7\\); \\(3 × 4 = 12\\).",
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
    "clusterName": "Letters, terms and notation",
    "tier": "S",
    "question": "What does \\(2a + b\\) mean?",
    "options": [
      {
        "text": "twice the sum of two numbers",
        "correct": false,
        "feedback": "Chose twice the sum of two numbers. Multiplied b by the \\(2\\) as well, as though a bracket held \\(a + b\\); only a is doubled before b is added.",
        "misconceptionId": "G6-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(2\\), one number and another number all added",
        "correct": false,
        "feedback": "Chose \\(2\\), one number and another number all added. Added the \\(2\\) as a third quantity instead of multiplying a by it; \\(2a\\) is \\(2\\) times a.",
        "misconceptionId": "G6-OPSWAP:d1-B"
      },
      {
        "text": "two numbers multiplied, then \\(2\\) added",
        "correct": false,
        "feedback": "Chose two numbers multiplied, then \\(2\\) added. Multiplied the two letters together and moved the \\(2\\) to the end as a constant; the \\(2\\) multiplies a, and b is added on.",
        "misconceptionId": "G6-MULTALL:d1-C"
      },
      {
        "text": "twice one number, added to another number",
        "correct": true,
        "feedback": "Correct. \\(2a\\) is \\(2\\) times the number a, and the separate number b is added to it."
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond one letter to an expression in two letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d1-A",
        "description": "Chose twice the sum of two numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied b by the \\(2\\) as well, as though a bracket held \\(a + b\\); only a is doubled before b is added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d1-B",
        "description": "Chose \\(2\\), one number and another number all added",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) as a third quantity instead of multiplying a by it; \\(2a\\) is \\(2\\) times a.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MULTALL:d1-C",
        "description": "Chose two numbers multiplied, then \\(2\\) added",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Multiplied the two letters together and moved the \\(2\\) to the end as a constant; the \\(2\\) multiplies a, and b is added on.",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "S",
    "question": "Expand \\(7(2 + n)\\).",
    "options": [
      {
        "text": "\\(14 + 7n\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 2 = 14\\) and the \\(7\\) multiplies the \\(n\\) to give \\(7n\\), so the expansion is \\(14 + 7n\\)."
      },
      {
        "text": "\\(9 + 7n\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 7n\\). Added the \\(7\\) to the \\(2\\) instead of multiplying, \\(7 + 2 = 9\\); the bracket means multiply, so the number becomes \\(14\\).",
        "misconceptionId": "G6-OPSWAP:d2-B"
      },
      {
        "text": "\\(2 + 7n\\)",
        "correct": false,
        "feedback": "Chose \\(2 + 7n\\). Copied the \\(2\\) and multiplied only the \\(n\\); everything inside the bracket is multiplied by \\(7\\).",
        "misconceptionId": "G6-SOLVEORDER:d2-C"
      },
      {
        "text": "\\(14 + n\\)",
        "correct": false,
        "feedback": "Chose \\(14 + n\\). Multiplied the \\(2\\) and copied the \\(n\\); the \\(7\\) multiplies the letter as well, giving \\(7n\\).",
        "misconceptionId": "G6-SOLVEORDER:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d2-B",
        "description": "Chose \\(9 + 7n\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(7\\) to the \\(2\\) instead of multiplying, \\(7 + 2 = 9\\); the bracket means multiply, so the number becomes \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d2-C",
        "description": "Chose \\(2 + 7n\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the \\(2\\) and multiplied only the \\(n\\); everything inside the bracket is multiplied by \\(7\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d2-D",
        "description": "Chose \\(14 + n\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied the \\(2\\) and copied the \\(n\\); the \\(7\\) multiplies the letter as well, giving \\(7n\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "tier": "T",
    "question": "Mani has m marbles, which is \\(9\\) fewer than Padma's. Which expression gives Padma's?",
    "options": [
      {
        "text": "\\(m − 9\\)",
        "correct": false,
        "feedback": "Chose \\(m − 9\\). Subtracted \\(9\\) because the words say 'fewer'; Mani holds the smaller count, so Padma has \\(9\\) more.",
        "misconceptionId": "G6-COMPARE:d3-A"
      },
      {
        "text": "\\(m + 9\\)",
        "correct": true,
        "feedback": "Correct. Mani's m is \\(9\\) fewer than Padma's, so Padma has \\(9\\) more than m, giving \\(m + 9\\)."
      },
      {
        "text": "\\(9 − m\\)",
        "correct": false,
        "feedback": "Chose \\(9 − m\\). Took m from \\(9\\), reversing the two counts; at \\(m = 20\\) that gives \\(−11\\) marbles.",
        "misconceptionId": "G6-MULTIPLES:d3-C"
      },
      {
        "text": "m/\\(9\\)",
        "correct": false,
        "feedback": "Chose m/\\(9\\). Divided m by \\(9\\); a comparison of \\(9\\) fewer uses adding or subtracting, not sharing into \\(9\\) parts.",
        "misconceptionId": "G6-DIVLINE:d3-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this comparison in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d3-A",
        "description": "Chose \\(m − 9\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(9\\) because the words say 'fewer'; Mani holds the smaller count, so Padma has \\(9\\) more.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d3-C",
        "description": "Chose \\(9 − m\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took m from \\(9\\), reversing the two counts; at \\(m = 20\\) that gives \\(−11\\) marbles.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-DIVLINE:d3-D",
        "description": "Chose m/\\(9\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided m by \\(9\\); a comparison of \\(9\\) fewer uses adding or subtracting, not sharing into \\(9\\) parts.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "tier": "H",
    "question": "One fare is ₹c; \\(3\\) fares plus ₹\\(6\\) make ₹\\(30\\). Which equation and fare?",
    "options": [
      {
        "text": "\\(3c − 6 = 30\\), so \\(c = 12\\)",
        "correct": false,
        "feedback": "Chose \\(3c − 6 = 30\\), so \\(c = 12\\). Took the ₹\\(6\\) away where the words add it; three fares and ₹\\(6\\) together make ₹\\(30\\).",
        "misconceptionId": "G6-OTHER:d4-A"
      },
      {
        "text": "\\(3(c + 6) = 30\\), so \\(c = 4\\)",
        "correct": false,
        "feedback": "Chose \\(3(c + 6) = 30\\), so \\(c = 4\\). Added the ₹\\(6\\) to one fare before multiplying, so the ₹\\(6\\) was counted three times; it is added once, after the three fares.",
        "misconceptionId": "G6-REARRANGE:d4-B"
      },
      {
        "text": "\\(3c + 6 = 30\\), so \\(c = 8\\)",
        "correct": true,
        "feedback": "Correct. Three fares cost \\(3c\\), so \\(3c + 6 = 30\\); then \\(30 − 6 = 24\\) and \\(24 ÷ 3 = 8\\)."
      },
      {
        "text": "\\(c + 6 = 30\\), so \\(c = 24\\)",
        "correct": false,
        "feedback": "Chose \\(c + 6 = 30\\), so \\(c = 24\\). Counted one fare instead of three, so the coefficient was lost; three fares cost \\(3c\\).",
        "misconceptionId": "G6-DEGREE:d4-D"
      }
    ],
    "backward": "6Ps6 — making sense of and representing a word problem, from earlier years, extended here beyond representing it to solving the equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d4-A",
        "description": "Chose \\(3c − 6 = 30\\), so \\(c = 12\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the ₹\\(6\\) away where the words add it; three fares and ₹\\(6\\) together make ₹\\(30\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-REARRANGE:d4-B",
        "description": "Chose \\(3(c + 6) = 30\\), so \\(c = 4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the ₹\\(6\\) to one fare before multiplying, so the ₹\\(6\\) was counted three times; it is added once, after the three fares.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-DEGREE:d4-D",
        "description": "Chose \\(c + 6 = 30\\), so \\(c = 24\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted one fare instead of three, so the coefficient was lost; three fares cost \\(3c\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "tier": "C",
    "question": "\\(p = 6\\) and \\(q = 5\\). Find the value of \\(3p − 5q\\).",
    "options": [
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\). Swapped the two values, working \\(3 × 5 = 15\\) and \\(5 × 6 = 30\\) to get \\(−15\\); \\(p\\) is \\(6\\) and \\(q\\) is \\(5\\), so it is \\(18 − 25 = −7\\).",
        "misconceptionId": "G6-SWAP:d5-A"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. \\(3p\\) is \\(3 × 6 = 18\\) and \\(5q\\) is \\(5 × 5 = 25\\), so the value is \\(18 − 25 = −7\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Subtracted in the wrong order, taking \\(18\\) from \\(25\\) to get \\(7\\); the expression takes \\(5q\\) from \\(3p\\), so it is \\(18 − 25 = −7\\).",
        "misconceptionId": "G6-DIGITORDER:d5-C"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). Added each coefficient to its value, \\(3 + 6 = 9\\) and \\(5 + 5 = 10\\), then subtracted; the coefficients multiply, so it is \\(18 − 25 = −7\\).",
        "misconceptionId": "G6-DEGREE:d5-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d5-A",
        "description": "Chose \\(−15\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two values, working \\(3 × 5 = 15\\) and \\(5 × 6 = 30\\) to get \\(−15\\); \\(p\\) is \\(6\\) and \\(q\\) is \\(5\\), so it is \\(18 − 25 = −7\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-DIGITORDER:d5-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Subtracted in the wrong order, taking \\(18\\) from \\(25\\) to get \\(7\\); the expression takes \\(5q\\) from \\(3p\\), so it is \\(18 − 25 = −7\\).",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G6-DEGREE:d5-D",
        "description": "Chose \\(−1\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added each coefficient to its value, \\(3 + 6 = 9\\) and \\(5 + 5 = 10\\), then subtracted; the coefficients multiply, so it is \\(18 − 25 = −7\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "Which line is first wrong? Line \\(1\\): \\(3(y + 6) = 27\\) Line \\(2\\): \\(3y + 6 = 27\\) Line \\(3\\): \\(3y = 21\\) Line \\(4\\): \\(y = 7\\)",
    "options": [
      {
        "text": "Line \\(1\\), the equation given",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the equation given. Rejected the equation the problem starts from; the question supplies Line \\(1\\), so it cannot be the mistake.",
        "misconceptionId": "G6-LINEJUDGE:d6-A"
      },
      {
        "text": "Line \\(4\\), the division",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the division. Blamed the last line because \\(y = 7\\) fails in \\(3(y + 6) = 27\\), where \\(3 × 13 = 39\\); but \\(21 ÷ 3 = 7\\) is correct, and the fault is two lines earlier.",
        "misconceptionId": "G6-LINEJUDGE:d6-B"
      },
      {
        "text": "Line \\(3\\), the subtraction",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the subtraction. Blamed the subtraction, though \\(27 − 6 = 21\\) is correct given Line \\(2\\); the fault is a line earlier.",
        "misconceptionId": "G6-LINEJUDGE:d6-C"
      },
      {
        "text": "Line \\(2\\), the bracket",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) multiplies only the \\(y\\), but \\(3(y + 6)\\) is \\(3y + 18\\), not \\(3y + 6\\); Lines \\(3\\) and \\(4\\) then follow correctly from Line \\(2\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d6-A",
        "description": "Chose Line \\(1\\), the equation given",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Rejected the equation the problem starts from; the question supplies Line \\(1\\), so it cannot be the mistake.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d6-B",
        "description": "Chose Line \\(4\\), the division",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line because \\(y = 7\\) fails in \\(3(y + 6) = 27\\), where \\(3 × 13 = 39\\); but \\(21 ÷ 3 = 7\\) is correct, and the fault is two lines earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d6-C",
        "description": "Chose Line \\(3\\), the subtraction",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the subtraction, though \\(27 − 6 = 21\\) is correct given Line \\(2\\); the fault is a line earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "tier": "S",
    "question": "Which expression is m divided by \\(7\\)?",
    "options": [
      {
        "text": "m/\\(7\\)",
        "correct": true,
        "feedback": "Correct. The quantity being divided goes above the line, so m divided by \\(7\\) is m/\\(7\\)."
      },
      {
        "text": "7m",
        "correct": false,
        "feedback": "Chose 7m. Multiplied m by \\(7\\) instead of dividing by it; m divided by \\(7\\) is m/\\(7\\).",
        "misconceptionId": "G6-OPSWAP:d7-B"
      },
      {
        "text": "\\(7\\)/m",
        "correct": false,
        "feedback": "Chose \\(7\\)/m. Divided \\(7\\) by m instead of m by \\(7\\), putting the divisor above the line; m divided by \\(7\\) is m/\\(7\\).",
        "misconceptionId": "G6-DIVLINE:d7-C"
      },
      {
        "text": "\\(m − 7\\)",
        "correct": false,
        "feedback": "Chose \\(m − 7\\). Subtracted \\(7\\) from m instead of dividing by it; m divided by \\(7\\) is m/\\(7\\).",
        "misconceptionId": "G6-OPSWAP:d7-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond stating a rule to writing a quotient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d7-B",
        "description": "Chose 7m",
        "rootCause": "Wrong Operation Substituted — Multiplied m by \\(7\\) instead of dividing by it; m divided by \\(7\\) is m/\\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DIVLINE:d7-C",
        "description": "Chose \\(7\\)/m",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(7\\) by m instead of m by \\(7\\), putting the divisor above the line; m divided by \\(7\\) is m/\\(7\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-OPSWAP:d7-D",
        "description": "Chose \\(m − 7\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7\\) from m instead of dividing by it; m divided by \\(7\\) is m/\\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "C",
    "question": "Subtract \\(3x − 2\\) from \\(8x + 5\\).",
    "options": [
      {
        "text": "\\(5x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 3\\). Took away \\(3x\\) and then took away \\(2\\) as well, \\(5 − 2 = 3\\); taking away a \\(2\\) that is already subtracted adds it back, giving \\(5 + 2 = 7\\).",
        "misconceptionId": "G6-WRONGOP:d8-A"
      },
      {
        "text": "\\(11x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(11x + 3\\). Added the two expressions, \\(8x + 3x = 11x\\), instead of subtracting one from the other, which gives \\(8x − 3x = 5x\\).",
        "misconceptionId": "G6-OPSWAP:d8-B"
      },
      {
        "text": "\\(5x + 7\\)",
        "correct": true,
        "feedback": "Correct. \\(8x − 3x = 5x\\) and \\(5 − (−2) = 7\\), so the answer is \\(5x + 7\\)."
      },
      {
        "text": "\\(12x\\)",
        "correct": false,
        "feedback": "Chose \\(12x\\). Collected every number into one count of \\(x\\), \\(8 + 5 − 3 + 2 = 12\\); the \\(5\\) and the \\(2\\) carry no \\(x\\).",
        "misconceptionId": "G6-CARRY:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers subtracting one expression from another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d8-A",
        "description": "Chose \\(5x + 3\\)",
        "rootCause": "Wrong Operation Substituted — Took away \\(3x\\) and then took away \\(2\\) as well, \\(5 − 2 = 3\\); taking away a \\(2\\) that is already subtracted adds it back, giving \\(5 + 2 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d8-B",
        "description": "Chose \\(11x + 3\\)",
        "rootCause": "Wrong Operation Substituted — Added the two expressions, \\(8x + 3x = 11x\\), instead of subtracting one from the other, which gives \\(8x − 3x = 5x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CARRY:d8-D",
        "description": "Chose \\(12x\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Collected every number into one count of \\(x\\), \\(8 + 5 − 3 + 2 = 12\\); the \\(5\\) and the \\(2\\) carry no \\(x\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "tier": "H",
    "question": "Five books cost ₹\\(155\\); which formula gives the cost c of \\(q\\) books?",
    "options": [
      {
        "text": "\\(c = 155q\\)",
        "correct": false,
        "feedback": "Chose \\(c = 155q\\). Multiplied by the price of five books; one book costs \\(155 ÷ 5 =\\) ₹\\(31\\), so \\(q\\) books cost \\(31q\\).",
        "misconceptionId": "G6-OTHER:d9-A"
      },
      {
        "text": "\\(c = 31q\\)",
        "correct": true,
        "feedback": "Correct. One book costs \\(155 ÷ 5 =\\) ₹\\(31\\), so \\(q\\) books cost \\(31q\\) rupees, giving \\(c = 31q\\)."
      },
      {
        "text": "\\(c = \\frac{155}{q}\\)",
        "correct": false,
        "feedback": "Chose \\(c = \\frac{155}{q}\\). Divided ₹\\(155\\) by the number of books, as if ₹\\(155\\) were shared out; ₹\\(155\\) buys five books, and each book costs ₹\\(31\\).",
        "misconceptionId": "G6-DIVLINE:d9-C"
      },
      {
        "text": "\\(c = \\frac{q}{31}\\)",
        "correct": false,
        "feedback": "Chose \\(c = \\frac{q}{31}\\). Divided the number of books by the price, making the price a divisor; at \\(q = 5\\) that gives much less than the ₹\\(155\\) five books cost.",
        "misconceptionId": "G6-WORDEXPR:d9-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this cost in symbols; a formula as a named object is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d9-A",
        "description": "Chose \\(c = 155q\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied by the price of five books; one book costs \\(155 ÷ 5 =\\) ₹\\(31\\), so \\(q\\) books cost \\(31q\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DIVLINE:d9-C",
        "description": "Chose \\(c = \\frac{155}{q}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided ₹\\(155\\) by the number of books, as if ₹\\(155\\) were shared out; ₹\\(155\\) buys five books, and each book costs ₹\\(31\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-WORDEXPR:d9-D",
        "description": "Chose \\(c = \\frac{q}{31}\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Divided the number of books by the price, making the price a divisor; at \\(q = 5\\) that gives much less than the ₹\\(155\\) five books cost.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "tier": "T",
    "question": "Solve \\(7x − 14 = 28\\).",
    "options": [
      {
        "text": "\\(x = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(28 + 14 = 42\\) and \\(42 ÷ 7 = 6\\); check \\(7 × 6 − 14 = 28\\)."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). Took \\(14\\) off \\(28\\) where undoing − \\(14\\) adds it: \\(28 − 14 = 14\\) and \\(14 ÷ 7 = 2\\), and \\(7 × 2 − 14\\) is \\(0\\).",
        "misconceptionId": "G6-REARRANGE:d10-B"
      },
      {
        "text": "\\(x = 18\\)",
        "correct": false,
        "feedback": "Chose \\(x = 18\\). Divided before undoing the \\(14\\): \\(28 ÷ 7 = 4\\) and \\(4 + 14 = 18\\), and \\(7 × 18 − 14\\) is \\(112\\).",
        "misconceptionId": "G6-REARRANGE:d10-C"
      },
      {
        "text": "\\(x = 42\\)",
        "correct": false,
        "feedback": "Chose \\(x = 42\\). Added \\(14\\) to \\(28\\) but never divided by \\(7\\): \\(28 + 14 = 42\\), and \\(7 × 42 − 14\\) is \\(280\\).",
        "misconceptionId": "G6-SOLVEEND:d10-D"
      }
    ],
    "backward": "No Stage 6 source — solving by inverse operations is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d10-B",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(14\\) off \\(28\\) where undoing − \\(14\\) adds it: \\(28 − 14 = 14\\) and \\(14 ÷ 7 = 2\\), and \\(7 × 2 − 14\\) is \\(0\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:d10-C",
        "description": "Chose \\(x = 18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided before undoing the \\(14\\): \\(28 ÷ 7 = 4\\) and \\(4 + 14 = 18\\), and \\(7 × 18 − 14\\) is \\(112\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d10-D",
        "description": "Chose \\(x = 42\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(14\\) to \\(28\\) but never divided by \\(7\\): \\(28 + 14 = 42\\), and \\(7 × 42 − 14\\) is \\(280\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "tier": "C",
    "question": "C = \\(3t + 4\\) gives cost in ₹. Find C when \\(t = 7\\).",
    "options": [
      {
        "text": "C = ₹\\(33\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(33\\). Added inside first and worked \\(3 × 11 = 33\\); only t is multiplied by \\(3\\), so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "misconceptionId": "G6-MULTALL:d11-A"
      },
      {
        "text": "C = ₹\\(11\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(11\\). Ignored the \\(3\\) and worked \\(7 + 4 = 11\\); the formula multiplies t by \\(3\\) first, so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-B"
      },
      {
        "text": "C = ₹\\(37\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(37\\). Wrote \\(3\\) and \\(7\\) side by side as \\(37\\) and left the \\(4\\) out; \\(3t\\) means \\(3 × 7 = 21\\), so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "misconceptionId": "G6-NOTATION:d11-C"
      },
      {
        "text": "C = ₹\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(3t\\) at \\(t = 7\\) is \\(3 × 7 = 21\\), and C = \\(21 + 4 =\\) ₹\\(25\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into a formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:d11-A",
        "description": "Chose C = ₹\\(33\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added inside first and worked \\(3 × 11 = 33\\); only t is multiplied by \\(3\\), so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-B",
        "description": "Chose C = ₹\\(11\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(3\\) and worked \\(7 + 4 = 11\\); the formula multiplies t by \\(3\\) first, so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-NOTATION:d11-C",
        "description": "Chose C = ₹\\(37\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Wrote \\(3\\) and \\(7\\) side by side as \\(37\\) and left the \\(4\\) out; \\(3t\\) means \\(3 × 7 = 21\\), so C = \\(21 + 4 =\\) ₹\\(25\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "True or false: \\(3n + 2\\) is \\(18\\) when \\(n = 4\\). Correct it if false.",
    "options": [
      {
        "text": "True; \\(3 × 6\\) is \\(18\\)",
        "correct": false,
        "feedback": "Chose True; \\(3 × 6\\) is \\(18\\). Multiplied the \\(3\\) by \\(4 + 2\\) instead of only by \\(4\\), so \\(3 × 6 = 18\\); the \\(2\\) is added after, giving \\(12 + 2 = 14\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-A"
      },
      {
        "text": "False; it is \\(9\\)",
        "correct": false,
        "feedback": "Chose False; it is \\(9\\). Added the \\(3\\) to the \\(4\\) instead of multiplying, so \\(3 + 4 + 2 = 9\\); \\(3n\\) means \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-OPSWAP:d12-B"
      },
      {
        "text": "False; it is \\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(3n\\) is \\(3 × 4 = 12\\), and \\(12 + 2 = 14\\), so the value is \\(14\\) and not \\(18\\)."
      },
      {
        "text": "False; it is \\(24\\)",
        "correct": false,
        "feedback": "Chose False; it is \\(24\\). Multiplied all three numbers together, so \\(3 × 4 × 2 = 24\\); the \\(2\\) is added, not multiplied.",
        "misconceptionId": "G6-MULTALL:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d12-A",
        "description": "Chose True; \\(3 × 6\\) is \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(3\\) by \\(4 + 2\\) instead of only by \\(4\\), so \\(3 × 6 = 18\\); the \\(2\\) is added after, giving \\(12 + 2 = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d12-B",
        "description": "Chose False; it is \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) to the \\(4\\) instead of multiplying, so \\(3 + 4 + 2 = 9\\); \\(3n\\) means \\(3 × 4 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MULTALL:d12-D",
        "description": "Chose False; it is \\(24\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Multiplied all three numbers together, so \\(3 × 4 × 2 = 24\\); the \\(2\\) is added, not multiplied.",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "tier": "H",
    "question": "Which statement about \\(\\frac{n}{4}\\) and \\(\\frac{4}{n}\\) is right?",
    "options": [
      {
        "text": "\\(\\frac{4}{n}\\) shares \\(n\\) into \\(4\\) parts; \\(\\frac{n}{4}\\) shares \\(4\\) into \\(n\\) parts.",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{n}\\) shares \\(n\\) into \\(4\\) parts; \\(\\frac{n}{4}\\) shares \\(4\\) into \\(n\\) parts. Exchanged the roles of the two symbols, reading the number below the line as the one being shared; the quantity above the line is shared.",
        "misconceptionId": "G6-DIVLINE:d13-A"
      },
      {
        "text": "Both mean \\(n\\) shared into \\(4\\) parts, because order does not matter in division.",
        "correct": false,
        "feedback": "Chose that both mean \\(n\\) shared into \\(4\\) parts. Applied the commutative law to a division; when \\(n\\) is \\(8\\), \\(\\frac{n}{4}\\) is \\(2\\) while \\(\\frac{4}{n}\\) is less than \\(1\\), so order does matter.",
        "misconceptionId": "G6-WORDEXPR:d13-B"
      },
      {
        "text": "\\(\\frac{n}{4}\\) shares \\(n\\) into \\(4\\) parts; \\(\\frac{4}{n}\\) shares \\(4\\) into \\(n\\) parts.",
        "correct": true,
        "feedback": "Correct. The quantity above the line is the one being shared, so \\(\\frac{n}{4}\\) shares \\(n\\) into \\(4\\) parts and \\(\\frac{4}{n}\\) shares \\(4\\) into \\(n\\) parts."
      },
      {
        "text": "\\(\\frac{n}{4}\\) means \\(4\\) times \\(n\\); \\(\\frac{4}{n}\\) means \\(n\\) times \\(4\\).",
        "correct": false,
        "feedback": "Chose \\(\\frac{n}{4}\\) means \\(4\\) times \\(n\\); \\(\\frac{4}{n}\\) means \\(n\\) times \\(4\\). Read the dividing line as a multiplication sign; a line between two quantities divides, so \\(\\frac{n}{4}\\) shares \\(n\\) into \\(4\\) parts.",
        "misconceptionId": "G6-DIVLINE:d13-D"
      }
    ],
    "backward": "Reading a term over a number has no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:d13-A",
        "description": "Chose \\(\\frac{4}{n}\\) shares \\(n\\) into \\(4\\) parts; \\(\\frac{n}{4}\\) shares \\(4\\) into \\(n\\) parts.",
        "rootCause": "Division Expression Written the Wrong Way Up — Exchanged the roles of the two symbols, reading the number below the line as the one being shared; the quantity above the line is shared.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-WORDEXPR:d13-B",
        "description": "Chose Both mean \\(n\\) shared into \\(4\\) parts, because order does not matter in division.",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Applied the commutative law to a division; when \\(n\\) is \\(8\\), \\(\\frac{n}{4}\\) is \\(2\\) while \\(\\frac{4}{n}\\) is less than \\(1\\), so order does matter.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-DIVLINE:d13-D",
        "description": "Chose \\(\\frac{n}{4}\\) means \\(4\\) times \\(n\\); \\(\\frac{4}{n}\\) means \\(n\\) times \\(4\\).",
        "rootCause": "Division Expression Written the Wrong Way Up — Read the dividing line as a multiplication sign; a line between two quantities divides, so \\(\\frac{n}{4}\\) shares \\(n\\) into \\(4\\) parts.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "T",
    "question": "Simplify \\(3(2m − 4) + 5m\\).",
    "options": [
      {
        "text": "\\(11m − 12\\)",
        "correct": true,
        "feedback": "Correct. \\(3(2m − 4) = 6m − 12\\), and \\(6m + 5m = 11m\\), so the answer is \\(11m − 12\\)."
      },
      {
        "text": "\\(11m + 12\\)",
        "correct": false,
        "feedback": "Chose \\(11m + 12\\). Multiplied both terms but turned the minus into a plus; the \\(4\\) is taken away inside the bracket, so \\(12\\) is taken away after expanding.",
        "misconceptionId": "G6-SCOPE:d14-B"
      },
      {
        "text": "\\(7m − 4\\)",
        "correct": false,
        "feedback": "Chose \\(7m − 4\\). Removed the bracket without multiplying, leaving \\(2m − 4 + 5m\\); the \\(3\\) multiplies both terms inside it.",
        "misconceptionId": "G6-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(11m − 4\\)",
        "correct": false,
        "feedback": "Chose \\(11m − 4\\). Multiplied 2m by \\(3\\) and copied the \\(4\\) unchanged, then collected \\(6m + 5m\\) correctly; \\(3 × 4 = 12\\), so the constant is \\(12\\).",
        "misconceptionId": "G6-SOLVEORDER:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SCOPE:d14-B",
        "description": "Chose \\(11m + 12\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Multiplied both terms but turned the minus into a plus; the \\(4\\) is taken away inside the bracket, so \\(12\\) is taken away after expanding.",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-C",
        "description": "Chose \\(7m − 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed the bracket without multiplying, leaving \\(2m − 4 + 5m\\); the \\(3\\) multiplies both terms inside it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d14-D",
        "description": "Chose \\(11m − 4\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied 2m by \\(3\\) and copied the \\(4\\) unchanged, then collected \\(6m + 5m\\) correctly; \\(3 × 4 = 12\\), so the constant is \\(12\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "tier": "C",
    "question": "Read \\(5p − 2\\) in words, where \\(p\\) is a pencil's cost in rupees.",
    "options": [
      {
        "text": "₹\\(2\\) more than five pencils' cost",
        "correct": false,
        "feedback": "Chose ₹\\(2\\) more than five pencils' cost. Added ₹\\(2\\) where the sign subtracts; that reading is \\(5p + 2\\).",
        "misconceptionId": "G6-SIGN:d15-A"
      },
      {
        "text": "Five times ₹\\(2\\) less than a pencil",
        "correct": false,
        "feedback": "Chose Five times ₹\\(2\\) less than a pencil. Subtracted ₹\\(2\\) before multiplying; that reading is \\(5(p − 2)\\), which takes off ₹\\(10\\).",
        "misconceptionId": "G6-REARRANGE:d15-B"
      },
      {
        "text": "₹\\(5\\) less than two pencils' cost",
        "correct": false,
        "feedback": "Chose ₹\\(5\\) less than two pencils' cost. Exchanged the \\(5\\) and the \\(2\\); that reading is \\(2p − 5\\), a different expression.",
        "misconceptionId": "G6-NEGATIVE:d15-C"
      },
      {
        "text": "₹\\(2\\) less than five pencils' cost",
        "correct": true,
        "feedback": "Correct. \\(5p\\) is the cost of five pencils and the minus takes ₹\\(2\\) off, so it reads ₹\\(2\\) less than five pencils' cost."
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers reading a simple expression built from one letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d15-A",
        "description": "Chose ₹\\(2\\) more than five pencils' cost",
        "rootCause": "Sign Error (Negative Numbers) — Added ₹\\(2\\) where the sign subtracts; that reading is \\(5p + 2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-REARRANGE:d15-B",
        "description": "Chose Five times ₹\\(2\\) less than a pencil",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted ₹\\(2\\) before multiplying; that reading is \\(5(p − 2)\\), which takes off ₹\\(10\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d15-C",
        "description": "Chose ₹\\(5\\) less than two pencils' cost",
        "rootCause": "Negative Number Error (Temperature) — Exchanged the \\(5\\) and the \\(2\\); that reading is \\(2p − 5\\), a different expression.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "tier": "S",
    "question": "Which value satisfies \\(18 &lt; y\\)?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Read \\(18 &lt; y\\) as '\\(y\\) is less than \\(18\\)' and picked a value below \\(18\\); the sign puts \\(18\\) below \\(y\\).",
        "misconceptionId": "G6-WORDEXPR:d16-A"
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. \\(18 &lt; y\\) says \\(y\\) stands above \\(18\\), and \\(21\\) is \\(3\\) above \\(18\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Counted the bound itself although the sign is strict; \\(18 &lt; y\\) needs \\(y\\) above \\(18\\), and \\(18\\) is not above itself.",
        "misconceptionId": "G6-SIGN:d16-C"
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). Dropped the minus sign and compared \\(20\\) with \\(18\\); \\(−20\\) lies below zero, well under \\(18\\).",
        "misconceptionId": "G6-SIGN:d16-D"
      }
    ],
    "backward": "No Stage 6 source — an open interval in one term is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:d16-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read \\(18 &lt; y\\) as '\\(y\\) is less than \\(18\\)' and picked a value below \\(18\\); the sign puts \\(18\\) below \\(y\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-SIGN:d16-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Sign Error (Negative Numbers) — Counted the bound itself although the sign is strict; \\(18 &lt; y\\) needs \\(y\\) above \\(18\\), and \\(18\\) is not above itself.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:d16-D",
        "description": "Chose \\(−20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign and compared \\(20\\) with \\(18\\); \\(−20\\) lies below zero, well under \\(18\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "tier": "H",
    "question": "Find the value of \\(10 − 3a − a\\) when \\(a = −7\\).",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": true,
        "feedback": "Correct. \\(3a\\) is \\(3 × (−7) = −21\\), so \\(10 − (−21) = 31\\), and \\(31 − (−7) = 31 + 7 = 38\\)."
      },
      {
        "text": "\\(−18\\)",
        "correct": false,
        "feedback": "Chose \\(−18\\). Dropped the minus sign on both terms and worked \\(10 − 21 − 7 = −18\\); \\(3a\\) is \\(−21\\) and a is \\(−7\\), so taking both away gives \\(10 + 21 + 7 = 38\\).",
        "misconceptionId": "G6-SIGN:d17-B"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Worked \\(10 − (−21) = 31\\) and left the last term out; − a is also − \\((−7)\\), so \\(31 + 7 = 38\\).",
        "misconceptionId": "G6-CONSTDROP:d17-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Added the coefficient to the value, \\(3 + (−7) = −4\\), so \\(10 − (−4) = 14\\) and \\(14 + 7 = 21\\); the \\(3\\) multiplies a, giving \\(38\\).",
        "misconceptionId": "G6-MULTALL:d17-D"
      }
    ],
    "backward": "From Chapter 2 of this grade, where a negative number is multiplied and subtracted.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d17-B",
        "description": "Chose \\(−18\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on both terms and worked \\(10 − 21 − 7 = −18\\); \\(3a\\) is \\(−21\\) and a is \\(−7\\), so taking both away gives \\(10 + 21 + 7 = 38\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d17-C",
        "description": "Chose \\(31\\)",
        "rootCause": "Constant Term Left Out of the Answer — Worked \\(10 − (−21) = 31\\) and left the last term out; − a is also − \\((−7)\\), so \\(31 + 7 = 38\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-MULTALL:d17-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(3 + (−7) = −4\\), so \\(10 − (−4) = 14\\) and \\(14 + 7 = 21\\); the \\(3\\) multiplies a, giving \\(38\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "tier": "H",
    "question": "Is \\(3(n + 2) − n = n + 8\\) true for every \\(n\\), and why?",
    "options": [
      {
        "text": "Yes; both sides give \\(10\\) when \\(n = 2\\)",
        "correct": false,
        "feedback": "Chose Yes; both sides give \\(10\\) when \\(n = 2\\). Tested \\(n = 2\\) alone, where \\(3 × 4 − 2 = 10\\) and \\(2 + 8 = 10\\), and called one match a rule; at \\(n = 5\\) the sides are \\(16\\) and \\(13\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "No; \\(n = 2\\) is a counterexample",
        "correct": false,
        "feedback": "Chose No; \\(n = 2\\) is a counterexample. Added the \\(3\\) and the \\(2\\) instead of multiplying, reading the left as \\(2n + 5\\), which is \\(9\\) at \\(n = 2\\); the true left side is \\(10\\), equal to the right.",
        "misconceptionId": "G6-OPSWAP:d18-B"
      },
      {
        "text": "No; \\(n = 5\\) is a counterexample",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(3n + 6\\), so the left side is \\(2n + 6\\); at \\(n = 5\\) the sides are \\(3 × 7 − 5 = 16\\) and \\(5 + 8 = 13\\), so they differ."
      },
      {
        "text": "No; the sides agree only when \\(n = 6\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(n = 6\\). Multiplied only the \\(n\\) by \\(3\\), so \\(2n + 2 = n + 8\\) gave \\(n = 6\\); at \\(n = 6\\) the true sides are \\(18\\) and \\(14\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose Yes; both sides give \\(10\\) when \\(n = 2\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested \\(n = 2\\) alone, where \\(3 × 4 − 2 = 10\\) and \\(2 + 8 = 10\\), and called one match a rule; at \\(n = 5\\) the sides are \\(16\\) and \\(13\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-B",
        "description": "Chose No; \\(n = 2\\) is a counterexample",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) and the \\(2\\) instead of multiplying, reading the left as \\(2n + 5\\), which is \\(9\\) at \\(n = 2\\); the true left side is \\(10\\), equal to the right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-D",
        "description": "Chose No; the sides agree only when \\(n = 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(n\\) by \\(3\\), so \\(2n + 2 = n + 8\\) gave \\(n = 6\\); at \\(n = 6\\) the true sides are \\(18\\) and \\(14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "tier": "H",
    "question": "Rekha has twice Suresh's \\(n\\) books; Mani \\(4\\) fewer than Rekha. Which gives Mani's?",
    "options": [
      {
        "text": "\\(2(n − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(2(n − 4)\\). Took \\(4\\) off Suresh's count before doubling; that comes to \\(2n − 8\\), so \\(8\\) is taken away instead of \\(4\\).",
        "misconceptionId": "G6-WRONGOP:d19-A"
      },
      {
        "text": "\\(4 − 2n\\)",
        "correct": false,
        "feedback": "Chose \\(4 − 2n\\). Took Rekha's count from \\(4\\), reversing the subtraction; at \\(n = 5\\) that gives \\(−6\\) books.",
        "misconceptionId": "G6-OTHER:d19-B"
      },
      {
        "text": "\\(n − 4\\)",
        "correct": false,
        "feedback": "Chose \\(n − 4\\). Took \\(4\\) from Suresh's \\(n\\) instead of from Rekha's doubled count; Mani is compared with Rekha.",
        "misconceptionId": "G6-COMPARE:d19-C"
      },
      {
        "text": "\\(2n − 4\\)",
        "correct": true,
        "feedback": "Correct. Rekha has \\(2n\\), and \\(4\\) fewer than that is \\(2n − 4\\)."
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this chain of comparisons in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d19-A",
        "description": "Chose \\(2(n − 4)\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(4\\) off Suresh's count before doubling; that comes to \\(2n − 8\\), so \\(8\\) is taken away instead of \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:d19-B",
        "description": "Chose \\(4 − 2n\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took Rekha's count from \\(4\\), reversing the subtraction; at \\(n = 5\\) that gives \\(−6\\) books.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:d19-C",
        "description": "Chose \\(n − 4\\)",
        "rootCause": "Values Not Actually Compared — Took \\(4\\) from Suresh's \\(n\\) instead of from Rekha's doubled count; Mani is compared with Rekha.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "tier": "H",
    "question": "Test each value in \\(4y + 26 = 6\\): which is the root, and why?",
    "options": [
      {
        "text": "\\(y = 8\\), because \\(6 + 26 = 32\\) and \\(32 ÷ 4 = 8\\).",
        "correct": false,
        "feedback": "Chose \\(y = 8\\), on \\(6 + 26 = 32\\) and \\(32 ÷ 4 = 8\\). Added \\(26\\) to \\(6\\) instead of subtracting it, so the constant kept its sign; \\(4 × 8 + 26\\) is \\(58\\).",
        "misconceptionId": "G6-OPSWAP:d20-A"
      },
      {
        "text": "\\(y = −5\\), because \\(4 × (−5) + 26 = 6\\).",
        "correct": true,
        "feedback": "Correct. \\(6 − 26 = −20\\) and \\(−20 ÷ 4 = −5\\); testing gives \\(4 × (−5) + 26 = 6\\)."
      },
      {
        "text": "\\(y = 5\\), because \\(26 − 6 = 20\\) and \\(20 ÷ 4 = 5\\).",
        "correct": false,
        "feedback": "Chose \\(y = 5\\), on \\(26 − 6 = 20\\) and \\(20 ÷ 4 = 5\\). Subtracted the smaller number from the larger and lost the minus sign; \\(6 − 26\\) is \\(−20\\), and \\(4 × 5 + 26\\) is \\(46\\).",
        "misconceptionId": "G6-SIGN:d20-C"
      },
      {
        "text": "\\(y = −20\\), because \\(6 − 26 = −20\\).",
        "correct": false,
        "feedback": "Chose \\(y = −20\\), on \\(6 − 26 = −20\\). Undid the \\(26\\) but never divided by \\(4\\); \\(4 × (−20) + 26\\) is \\(−54\\).",
        "misconceptionId": "G6-SOLVEEND:d20-D"
      }
    ],
    "backward": "No Stage 6 source — the words solution and root are an extension here; a negative value comes from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d20-A",
        "description": "Chose \\(y = 8\\), because \\(6 + 26 = 32\\) and \\(32 ÷ 4 = 8\\).",
        "rootCause": "Wrong Operation Substituted — On \\(6 + 26 = 32\\) and \\(32 ÷ 4 = 8\\).",
        "remediation": "Added \\(26\\) to \\(6\\) instead of subtracting it, so the constant kept its sign; \\(4 × 8 + 26\\) is \\(58\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d20-C",
        "description": "Chose \\(y = 5\\), because \\(26 − 6 = 20\\) and \\(20 ÷ 4 = 5\\).",
        "rootCause": "Sign Error (Negative Numbers) — On \\(26 − 6 = 20\\) and \\(20 ÷ 4 = 5\\).",
        "remediation": "Subtracted the smaller number from the larger and lost the minus sign; \\(6 − 26\\) is \\(−20\\), and \\(4 × 5 + 26\\) is \\(46\\)."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d20-D",
        "description": "Chose \\(y = −20\\), because \\(6 − 26 = −20\\).",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — On \\(6 − 26 = −20\\).",
        "remediation": "Undid the \\(26\\) but never divided by \\(4\\); \\(4 × (−20) + 26\\) is \\(−54\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(p = −6\\). Find the value of \\(\\frac{p}{3} + p + 4\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Dropped the minus sign on every \\(p\\) and worked \\(2 + 6 + 4 = 12\\); with \\(p = −6\\) the terms are \\(−2\\) and \\(−6\\), so the value is \\(−2 − 6 + 4 = −4\\).",
        "misconceptionId": "G6-SIGN:r1-A"
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). Multiplied by \\(3\\) instead of dividing, \\(3 × (−6) = −18\\), then \\(−18 − 6 + 4 = −20\\); \\(\\frac{p}{3}\\) means \\(p\\) divided by \\(3\\), so the value is \\(−4\\).",
        "misconceptionId": "G6-OPSWAP:r1-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{p}{3}\\) is \\(−6 ÷ 3 = −2\\), so the value is \\(−2 + (−6) + 4 = −4\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Added the \\(3\\) instead of dividing by it, \\(−6 + 3 = −3\\), then \\(−3 − 6 + 4 = −5\\); the term is a division, so the value is \\(−2 − 6 + 4 = −4\\).",
        "misconceptionId": "G6-OPSWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value of \\(10 − 3a − a\\) at a negative a.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r1-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on every \\(p\\) and worked \\(2 + 6 + 4 = 12\\); with \\(p = −6\\) the terms are \\(−2\\) and \\(−6\\), so the value is \\(−2 − 6 + 4 = −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-B",
        "description": "Chose \\(−20\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(3\\) instead of dividing, \\(3 × (−6) = −18\\), then \\(−18 − 6 + 4 = −20\\); \\(\\frac{p}{3}\\) means \\(p\\) divided by \\(3\\), so the value is \\(−4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) instead of dividing by it, \\(−6 + 3 = −3\\), then \\(−3 − 6 + 4 = −5\\); the term is a division, so the value is \\(−2 − 6 + 4 = −4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which claim is true for every m?",
    "options": [
      {
        "text": "\\(4(m + 1) − m = 5m + 4\\)",
        "correct": false,
        "feedback": "Chose \\(4(m + 1) − m = 5m + 4\\). Added the m instead of subtracting it, so \\(4m + 4 + m\\) gave \\(5m + 4\\); at \\(m = 1\\) the sides are \\(7\\) and \\(9\\).",
        "misconceptionId": "G6-OPSWAP:r2-A"
      },
      {
        "text": "\\(4(m + 1) − m = 3m + 1\\)",
        "correct": false,
        "feedback": "Chose \\(4(m + 1) − m = 3m + 1\\). Multiplied only the m by \\(4\\) and then took m away, so \\(4m + 1 − m\\) gave \\(3m + 1\\); at \\(m = 1\\) the sides are \\(7\\) and \\(4\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(4(m + 1) − m = 4m + 3\\)",
        "correct": false,
        "feedback": "Chose \\(4(m + 1) − m = 4m + 3\\). Took \\(1\\) away instead of m, so \\(4m + 4 − 1\\) gave \\(4m + 3\\); at \\(m = 2\\) the sides are \\(10\\) and \\(11\\).",
        "misconceptionId": "G6-WRONGOP:r2-C"
      },
      {
        "text": "\\(4(m + 1) − m = 3m + 4\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(4m + 4\\), and taking away m leaves \\(3m + 4\\); at \\(m = 3\\) both sides are \\(13\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim after expanding and collecting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r2-A",
        "description": "Chose \\(4(m + 1) − m = 5m + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added the m instead of subtracting it, so \\(4m + 4 + m\\) gave \\(5m + 4\\); at \\(m = 1\\) the sides are \\(7\\) and \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-B",
        "description": "Chose \\(4(m + 1) − m = 3m + 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the m by \\(4\\) and then took m away, so \\(4m + 1 − m\\) gave \\(3m + 1\\); at \\(m = 1\\) the sides are \\(7\\) and \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r2-C",
        "description": "Chose \\(4(m + 1) − m = 4m + 3\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(1\\) away instead of m, so \\(4m + 4 − 1\\) gave \\(4m + 3\\); at \\(m = 2\\) the sides are \\(10\\) and \\(11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Sunil scored \\(3\\) times Mani's m; Padma \\(5\\) more than Sunil. Which expression is Padma's?",
    "options": [
      {
        "text": "\\(3m + 5\\)",
        "correct": true,
        "feedback": "Correct. Sunil scored 3m, and \\(5\\) more than that is \\(3m + 5\\)."
      },
      {
        "text": "\\(3(m + 5)\\)",
        "correct": false,
        "feedback": "Chose \\(3(m + 5)\\). Added \\(5\\) before multiplying by \\(3\\); that comes to \\(3m + 15\\), which is \\(10\\) marks too many.",
        "misconceptionId": "G6-REARRANGE:r3-B"
      },
      {
        "text": "\\(5m + 3\\)",
        "correct": false,
        "feedback": "Chose \\(5m + 3\\). Exchanged the \\(3\\) and the \\(5\\); Mani's marks are trebled, so the \\(3\\) must multiply m.",
        "misconceptionId": "G6-NUMLINE:r3-C"
      },
      {
        "text": "8m",
        "correct": false,
        "feedback": "Chose 8m. Added \\(3\\) and \\(5\\) and multiplied m by the total; the \\(5\\) is extra marks, not extra lots of m.",
        "misconceptionId": "G6-NUMLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a count built from two comparisons.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r3-B",
        "description": "Chose \\(3(m + 5)\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(5\\) before multiplying by \\(3\\); that comes to \\(3m + 15\\), which is \\(10\\) marks too many.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-NUMLINE:r3-C",
        "description": "Chose \\(5m + 3\\)",
        "rootCause": "Number Line Reading Error — Exchanged the \\(3\\) and the \\(5\\); Mani's marks are trebled, so the \\(3\\) must multiply m.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-NUMLINE:r3-D",
        "description": "Chose 8m",
        "rootCause": "Number Line Reading Error — Added \\(3\\) and \\(5\\) and multiplied m by the total; the \\(5\\) is extra marks, not extra lots of m.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A chair at ₹\\(p\\) is ₹\\(7\\) less than a table. Which expression gives the table's?",
    "options": [
      {
        "text": "\\(p − 7\\)",
        "correct": false,
        "feedback": "Chose \\(p − 7\\). Subtracted ₹\\(7\\) because the words say 'less'; the chair is the cheaper one, so the table costs ₹\\(7\\) more.",
        "misconceptionId": "G6-WORDEXPR:r4-A"
      },
      {
        "text": "\\(p + 7\\)",
        "correct": true,
        "feedback": "Correct. The chair's ₹\\(p\\) is ₹\\(7\\) less than the table, so the table costs \\(p + 7\\) rupees."
      },
      {
        "text": "\\(7p\\)",
        "correct": false,
        "feedback": "Chose \\(7p\\). Multiplied ₹\\(p\\) by \\(7\\); '₹\\(7\\) less' compares by subtracting, so seven chairs' cost is far too much.",
        "misconceptionId": "G6-COMPARE:r4-C"
      },
      {
        "text": "\\(\\frac{7}{p}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{p}\\). Divided \\(7\\) by the chair's cost, putting the numeral on top; comparing two costs does not share ₹\\(7\\) out.",
        "misconceptionId": "G6-DIVLINE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a count given by comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:r4-A",
        "description": "Chose \\(p − 7\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted ₹\\(7\\) because the words say 'less'; the chair is the cheaper one, so the table costs ₹\\(7\\) more.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-COMPARE:r4-C",
        "description": "Chose \\(7p\\)",
        "rootCause": "Values Not Actually Compared — Multiplied ₹\\(p\\) by \\(7\\); '₹\\(7\\) less' compares by subtracting, so seven chairs' cost is far too much.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-DIVLINE:r4-D",
        "description": "Chose \\(\\frac{7}{p}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(7\\) by the chair's cost, putting the numeral on top; comparing two costs does not share ₹\\(7\\) out.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "\\(7\\) less than twice my number \\(x\\) is \\(15\\); which equation and number?",
    "options": [
      {
        "text": "\\(2x − 7 = 15\\), so \\(x = 22\\)",
        "correct": false,
        "feedback": "Chose \\(2x − 7 = 15\\), so \\(x = 22\\). Added \\(7\\) to \\(15\\) and stopped there, never halving: \\(15 + 7 = 22\\), and \\(2 × 22 − 7\\) is \\(37\\).",
        "misconceptionId": "G6-SOLVEEND:r5-A"
      },
      {
        "text": "\\(7 − 2x = 15\\), so \\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(7 − 2x = 15\\), so \\(x = −4\\). Reversed the two parts of the subtraction, taking twice the number away from \\(7\\); the words take \\(7\\) away from twice the number.",
        "misconceptionId": "G6-DOUBLE:r5-B"
      },
      {
        "text": "\\(2x + 7 = 15\\), so \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 7 = 15\\), so \\(x = 4\\). Built an addition where the words say \\(7\\) less, then solved that equation correctly; \\(2 × 4 − 7\\) is \\(1\\), not \\(15\\).",
        "misconceptionId": "G6-OTHER:r5-C"
      },
      {
        "text": "\\(2x − 7 = 15\\), so \\(x = 11\\)",
        "correct": true,
        "feedback": "Correct. Twice the number is \\(2x\\), and \\(7\\) less than it is \\(2x − 7\\), so \\(15 + 7 = 22\\) and \\(22 ÷ 2 = 11\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a price equation and solving it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:r5-A",
        "description": "Chose \\(2x − 7 = 15\\), so \\(x = 22\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(7\\) to \\(15\\) and stopped there, never halving: \\(15 + 7 = 22\\), and \\(2 × 22 − 7\\) is \\(37\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-DOUBLE:r5-B",
        "description": "Chose \\(7 − 2x = 15\\), so \\(x = −4\\)",
        "rootCause": "Number Counted Twice or Left Out — Reversed the two parts of the subtraction, taking twice the number away from \\(7\\); the words take \\(7\\) away from twice the number.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G6-OTHER:r5-C",
        "description": "Chose \\(2x + 7 = 15\\), so \\(x = 4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Built an addition where the words say \\(7\\) less, then solved that equation correctly; \\(2 × 4 − 7\\) is \\(1\\), not \\(15\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which line is first wrong? Line \\(1\\): \\(2(y + 5) + 3y = 45\\) Line \\(2\\): \\(2y + 10 + 3y = 45\\) Line \\(3\\): \\(15y = 45\\) Line \\(4\\): \\(y = 3\\)",
    "options": [
      {
        "text": "Line \\(1\\), the equation given",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the equation given. Blamed the equation the question supplies; Line \\(1\\) is the starting point, so it cannot be the mistake.",
        "misconceptionId": "G6-LINEJUDGE:r6-A"
      },
      {
        "text": "Line \\(3\\), the collecting",
        "correct": true,
        "feedback": "Correct. \\(2y + 3y = 5y\\), so Line \\(3\\) should read \\(5y + 10 = 45\\); the \\(10\\) cannot join the \\(y\\) terms to make \\(15y\\)."
      },
      {
        "text": "Line \\(2\\), the bracket",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the bracket. Doubted the expansion, but two lots of \\(y\\) make \\(2y\\) and \\(2 × 5 = 10\\), so \\(2y + 10 + 3y\\) is correct.",
        "misconceptionId": "G6-LINEJUDGE:r6-C"
      },
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Trusted the tidy last line \\(y = 3\\) without testing it; \\(2 × 8 + 9 = 25\\), not \\(45\\), so some line above is wrong.",
        "misconceptionId": "G6-ALWAYSTRUE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in an expansion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r6-A",
        "description": "Chose Line \\(1\\), the equation given",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the equation the question supplies; Line \\(1\\) is the starting point, so it cannot be the mistake.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r6-C",
        "description": "Chose Line \\(2\\), the bracket",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the expansion, but two lots of \\(y\\) make \\(2y\\) and \\(2 × 5 = 10\\), so \\(2y + 10 + 3y\\) is correct.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:r6-D",
        "description": "Chose No line is wrong",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the tidy last line \\(y = 3\\) without testing it; \\(2 × 8 + 9 = 25\\), not \\(45\\), so some line above is wrong.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Same fare daily; \\(7\\) days cost ₹\\(203\\). Which formula gives c for \\(n\\) days?",
    "options": [
      {
        "text": "\\(c = 29n\\)",
        "correct": true,
        "feedback": "Correct. One day costs \\(203 ÷ 7 =\\) ₹\\(29\\), so \\(n\\) days cost \\(29n\\) rupees, giving \\(c = 29n\\)."
      },
      {
        "text": "\\(c = n + 29\\)",
        "correct": false,
        "feedback": "Chose \\(c = n + 29\\). Added ₹\\(29\\) to the number of days; the daily fare repeats \\(n\\) times, so it multiplies.",
        "misconceptionId": "G6-WRONGOP:r7-B"
      },
      {
        "text": "\\(c = 203n\\)",
        "correct": false,
        "feedback": "Chose \\(c = 203n\\). Multiplied by the whole week's fare; one day costs \\(203 ÷ 7 =\\) ₹\\(29\\), so \\(n\\) days cost \\(29n\\).",
        "misconceptionId": "G6-OTHER:r7-C"
      },
      {
        "text": "\\(c = \\frac{29}{n}\\)",
        "correct": false,
        "feedback": "Chose \\(c = \\frac{29}{n}\\). Divided the daily fare by the number of days; travelling more days costs more, not less.",
        "misconceptionId": "G6-DIVLINE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the cost of a number of books.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r7-B",
        "description": "Chose \\(c = n + 29\\)",
        "rootCause": "Wrong Operation Substituted — Added ₹\\(29\\) to the number of days; the daily fare repeats \\(n\\) times, so it multiplies.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:r7-C",
        "description": "Chose \\(c = 203n\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied by the whole week's fare; one day costs \\(203 ÷ 7 =\\) ₹\\(29\\), so \\(n\\) days cost \\(29n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DIVLINE:r7-D",
        "description": "Chose \\(c = \\frac{29}{n}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided the daily fare by the number of days; travelling more days costs more, not less.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Find the root of \\(6x − 30 = −12\\).",
    "options": [
      {
        "text": "\\(x = −7\\)",
        "correct": false,
        "feedback": "Chose \\(x = −7\\). Took \\(30\\) off \\(−12\\) where undoing − \\(30\\) adds it: \\(−12 − 30 = −42\\) and \\(−42 ÷ 6 = −7\\), and \\(6 × (−7) − 30\\) is \\(−72\\).",
        "misconceptionId": "G6-REARRANGE:r8-A"
      },
      {
        "text": "\\(x = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\). Dropped the minus sign from \\(−12\\) and worked with \\(12\\): \\(12 + 30 = 42\\) and \\(42 ÷ 6 = 7\\), and \\(6 × 7 − 30\\) is \\(12\\).",
        "misconceptionId": "G6-SIGN:r8-B"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(−12 + 30 = 18\\) and \\(18 ÷ 6 = 3\\); check \\(6 × 3 − 30 = −12\\)."
      },
      {
        "text": "\\(x = −12\\)",
        "correct": false,
        "feedback": "Chose \\(x = −12\\). Gave the value of the whole side as the value of \\(x\\); \\(6 × (−12) − 30\\) is \\(−102\\), which is not \\(−12\\).",
        "misconceptionId": "G6-TESTVALUE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a two-step equation with a subtracted constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r8-A",
        "description": "Chose \\(x = −7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(30\\) off \\(−12\\) where undoing − \\(30\\) adds it: \\(−12 − 30 = −42\\) and \\(−42 ÷ 6 = −7\\), and \\(6 × (−7) − 30\\) is \\(−72\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SIGN:r8-B",
        "description": "Chose \\(x = 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(−12\\) and worked with \\(12\\): \\(12 + 30 = 42\\) and \\(42 ÷ 6 = 7\\), and \\(6 × 7 − 30\\) is \\(12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-TESTVALUE:r8-D",
        "description": "Chose \\(x = −12\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Gave the value of the whole side as the value of \\(x\\); \\(6 × (−12) − 30\\) is \\(−102\\), which is not \\(−12\\).",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which statement about t/\\(3\\) and \\(3t\\) is right?",
    "options": [
      {
        "text": "t/\\(3\\) is \\(3\\) less than t; \\(3t\\) is \\(3\\) more than t.",
        "correct": false,
        "feedback": "Chose that t/\\(3\\) is \\(3\\) less than t and \\(3t\\) is \\(3\\) more than t. Read both signs as adding or taking away; when t is \\(9\\), t/\\(3\\) is \\(3\\) and \\(3t\\) is \\(27\\), while \\(3\\) less than \\(9\\) is \\(6\\) and \\(3\\) more than \\(9\\) is \\(12\\).",
        "misconceptionId": "G6-WORDEXPR:r9-A"
      },
      {
        "text": "t/\\(3\\) shares t into \\(3\\) parts; \\(3t\\) is \\(3\\) lots of t.",
        "correct": true,
        "feedback": "Correct. A line between two quantities divides, so t/\\(3\\) shares t into \\(3\\) parts, and a numeral in front of a letter multiplies, so \\(3t\\) is \\(3\\) lots of t."
      },
      {
        "text": "t/\\(3\\) is \\(3\\) lots of t; \\(3t\\) shares t into \\(3\\) parts.",
        "correct": false,
        "feedback": "Chose t/\\(3\\) is \\(3\\) lots of t; \\(3t\\) shares t into \\(3\\) parts. Exchanged the two forms, taking the one written with a line as the product; the line divides and a numeral in front multiplies.",
        "misconceptionId": "G6-WRONGOP:r9-C"
      },
      {
        "text": "t/\\(3\\) shares \\(3\\) into t parts; \\(3t\\) is \\(3\\) lots of t.",
        "correct": false,
        "feedback": "Chose that t/\\(3\\) shares \\(3\\) into t parts. Turned the division upside down, dividing \\(3\\) by the letter; the quantity above the line is the one being shared, so t/\\(3\\) shares t.",
        "misconceptionId": "G6-DIVLINE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a term over a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:r9-A",
        "description": "Chose t/\\(3\\) is \\(3\\) less than t; \\(3t\\) is \\(3\\) more than t.",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read both signs as adding or taking away; when t is \\(9\\), t/\\(3\\) is \\(3\\) and \\(3t\\) is \\(27\\), while \\(3\\) less than \\(9\\) is \\(6\\) and \\(3\\) more than \\(9\\) is \\(12\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-C",
        "description": "Chose t/\\(3\\) is \\(3\\) lots of t; \\(3t\\) shares t into \\(3\\) parts.",
        "rootCause": "Wrong Operation Substituted — Exchanged the two forms, taking the one written with a line as the product; the line divides and a numeral in front multiplies.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DIVLINE:r9-D",
        "description": "Chose t/\\(3\\) shares \\(3\\) into t parts; \\(3t\\) is \\(3\\) lots of t.",
        "rootCause": "Division Expression Written the Wrong Way Up — Turned the division upside down, dividing \\(3\\) by the letter; the quantity above the line is the one being shared, so t/\\(3\\) shares t.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Write \\(2(3s − 5) + 4s\\) in its simplest form.",
    "options": [
      {
        "text": "\\(9s − 10\\)",
        "correct": false,
        "feedback": "Chose \\(9s − 10\\). Added the \\(2\\) to the \\(3\\) in front of s, \\(2 + 3 = 5\\), giving \\(5s − 10 + 4s\\); multiplying gives \\(2 × 3 = 6\\), so the bracket yields 6s.",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(6s − 10\\)",
        "correct": false,
        "feedback": "Chose \\(6s − 10\\). Expanded the bracket and then stopped, leaving the 4s outside out of the answer.",
        "misconceptionId": "G6-CONSTDROP:r10-B"
      },
      {
        "text": "\\(10s − 10\\)",
        "correct": true,
        "feedback": "Correct. \\(2(3s − 5) = 6s − 10\\), and \\(6s + 4s = 10s\\), so the answer is \\(10s − 10\\)."
      },
      {
        "text": "\\(10s − 5\\)",
        "correct": false,
        "feedback": "Chose \\(10s − 5\\). Multiplied 3s by \\(2\\) but copied the \\(5\\) unchanged before collecting; \\(2 × 5 = 10\\), so the constant taken away is \\(10\\).",
        "misconceptionId": "G6-SOLVEORDER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying \\(3(2m − 4) + 5m\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(9s − 10\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(2\\) to the \\(3\\) in front of s, \\(2 + 3 = 5\\), giving \\(5s − 10 + 4s\\); multiplying gives \\(2 × 3 = 6\\), so the bracket yields 6s.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r10-B",
        "description": "Chose \\(6s − 10\\)",
        "rootCause": "Constant Term Left Out of the Answer — Expanded the bracket and then stopped, leaving the 4s outside out of the answer.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:r10-D",
        "description": "Chose \\(10s − 5\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied 3s by \\(2\\) but copied the \\(5\\) unchanged before collecting; \\(2 × 5 = 10\\), so the constant taken away is \\(10\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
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
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 28-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every algebra cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 28 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1680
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
