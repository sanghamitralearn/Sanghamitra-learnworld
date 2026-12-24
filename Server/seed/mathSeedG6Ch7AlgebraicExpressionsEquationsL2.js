// Algebraic Expressions and Equations — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-algebraic-expressions-equations-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch7AlgebraicExpressionsEquationsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-7-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 2;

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
    "question": "Which expression means \\(8\\) times a number m?",
    "options": [
      {
        "text": "\\(m − 8\\)",
        "correct": false,
        "feedback": "Chose \\(m − 8\\). Took \\(8\\) away from m instead of multiplying; \\(8\\) times m is written 8m.",
        "misconceptionId": "G6-OPSWAP:w1-A"
      },
      {
        "text": "\\(8 + m\\)",
        "correct": false,
        "feedback": "Chose \\(8 + m\\). Added the \\(8\\) to the letter instead of multiplying by it; \\(8\\) times m is 8m.",
        "misconceptionId": "G6-OPSWAP:w1-B"
      },
      {
        "text": "8m",
        "correct": true,
        "feedback": "Correct. A numeral multiplying a letter is written in front of it with no sign, so \\(8\\) times m is 8m."
      },
      {
        "text": "m/\\(8\\)",
        "correct": false,
        "feedback": "Chose m/\\(8\\). Divided m by \\(8\\) instead of multiplying by it; \\(8\\) times m is 8m.",
        "misconceptionId": "G6-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Decide which of the two symbols is written first in a product.",
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond stating a rule to writing a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w1-A",
        "description": "Chose \\(m − 8\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(8\\) away from m instead of multiplying; \\(8\\) times m is written 8m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w1-B",
        "description": "Chose \\(8 + m\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(8\\) to the letter instead of multiplying by it; \\(8\\) times m is 8m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w1-D",
        "description": "Chose m/\\(8\\)",
        "rootCause": "Wrong Operation Substituted — Divided m by \\(8\\) instead of multiplying by it; \\(8\\) times m is 8m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which term makes \\(6y\\) + ☐ − \\(2y = 9y\\) true?",
    "options": [
      {
        "text": "\\(5y\\)",
        "correct": true,
        "feedback": "Correct. \\(6y − 2y = 4y\\) already, and \\(9y − 4y = 5y\\), so the blank is \\(5y\\)."
      },
      {
        "text": "\\(3y\\)",
        "correct": false,
        "feedback": "Chose \\(3y\\). Took \\(9 − 6 = 3\\) and ignored the − \\(2y\\); that term is taken away as well, so the blank must replace it too.",
        "misconceptionId": "G6-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(7y\\)",
        "correct": false,
        "feedback": "Chose \\(7y\\). Worked from \\(9 − 2 = 7\\) and left the \\(6y\\) out of the count; all three terms on the left make up the \\(9y\\).",
        "misconceptionId": "G6-CONSTDROP:w2-C"
      },
      {
        "text": "\\(y\\)",
        "correct": false,
        "feedback": "Chose \\(y\\). Subtracted the \\(2\\) as well, \\(9 − 6 − 2 = 1\\); the \\(2y\\) is already taken away on the left, so it must be added back.",
        "misconceptionId": "G6-OTHER:w2-D"
      }
    ],
    "retryHint": "Collect the terms you can see first, then ask what is still missing from \\(9y\\).",
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w2-B",
        "description": "Chose \\(3y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(9 − 6 = 3\\) and ignored the − \\(2y\\); that term is taken away as well, so the blank must replace it too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CONSTDROP:w2-C",
        "description": "Chose \\(7y\\)",
        "rootCause": "Constant Term Left Out of the Answer — Worked from \\(9 − 2 = 7\\) and left the \\(6y\\) out of the count; all three terms on the left make up the \\(9y\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-OTHER:w2-D",
        "description": "Chose \\(y\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the \\(2\\) as well, \\(9 − 6 − 2 = 1\\); the \\(2y\\) is already taken away on the left, so it must be added back.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Write the pen's cost: \\(8\\) rupees more than a pencil's \\(q\\) rupees.",
    "options": [
      {
        "text": "\\(\\frac{8}{q}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{q}\\). Divided \\(8\\) by \\(q\\), putting the numeral on top; sharing \\(8\\) rupees out does not add \\(8\\) rupees.",
        "misconceptionId": "G6-DIVLINE:w3-A"
      },
      {
        "text": "\\(8q\\)",
        "correct": false,
        "feedback": "Chose \\(8q\\). Multiplied \\(q\\) by \\(8\\); \\(8q\\) is the cost of eight pencils, not \\(8\\) rupees more than one.",
        "misconceptionId": "G6-OTHER:w3-B"
      },
      {
        "text": "\\(q − 8\\)",
        "correct": false,
        "feedback": "Chose \\(q − 8\\). Subtracted \\(8\\) from \\(q\\); the pen costs more than the pencil, so the sign must be a plus.",
        "misconceptionId": "G6-SIGN:w3-C"
      },
      {
        "text": "\\(q + 8\\)",
        "correct": true,
        "feedback": "Correct. More than means add, so \\(8\\) rupees more than \\(q\\) rupees is \\(q + 8\\)."
      }
    ],
    "retryHint": "Decide which operation 'more than' asks for before you look at the options.",
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this cost in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:w3-A",
        "description": "Chose \\(\\frac{8}{q}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(8\\) by \\(q\\), putting the numeral on top; sharing \\(8\\) rupees out does not add \\(8\\) rupees.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-OTHER:w3-B",
        "description": "Chose \\(8q\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(q\\) by \\(8\\); \\(8q\\) is the cost of eight pencils, not \\(8\\) rupees more than one.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SIGN:w3-C",
        "description": "Chose \\(q − 8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(8\\) from \\(q\\); the pen costs more than the pencil, so the sign must be a plus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which one of these is not an equation?",
    "options": [
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). Read it as just an answer, but it has two sides joined by an equals sign, so it is an equation.",
        "misconceptionId": "G6-SIGN:w4-A"
      },
      {
        "text": "\\(7 + 2m\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 2m\\) has no equals sign, so it states nothing; it is an expression."
      },
      {
        "text": "\\(18 = 3y\\)",
        "correct": false,
        "feedback": "Chose \\(18 = 3y\\). Rejected it because the number stands first, but a statement of equality may be written either way round.",
        "misconceptionId": "G6-PERIMEXPR:w4-C"
      },
      {
        "text": "\\(2y = 9 + 5\\)",
        "correct": false,
        "feedback": "Chose \\(2y = 9 + 5\\). Read it as two calculations side by side, but the equals sign joins them into one statement.",
        "misconceptionId": "G6-NOTATION:w4-D"
      }
    ],
    "retryHint": "Look for the equals sign in each option before you choose.",
    "backward": "No Stage 6 source — an equation and its two sides are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w4-A",
        "description": "Chose \\(x = 8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read it as just an answer, but it has two sides joined by an equals sign, so it is an equation.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:w4-C",
        "description": "Chose \\(18 = 3y\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Rejected it because the number stands first, but a statement of equality may be written either way round.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-NOTATION:w4-D",
        "description": "Chose \\(2y = 9 + 5\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read it as two calculations side by side, but the equals sign joins them into one statement.",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(p = 5\\). Which value does \\(4p − 3\\) take?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added the coefficient to the value, \\(4 + 5 = 9\\), then took off \\(3\\) to get \\(6\\); \\(4p\\) is \\(4 × 5 = 20\\), so the value is \\(20 − 3 = 17\\).",
        "misconceptionId": "G6-MULTALL:w5-A"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Read the minus sign as a plus and worked \\(20 + 3 = 23\\); the \\(3\\) is taken away, so the value is \\(20 − 3 = 17\\).",
        "misconceptionId": "G6-WORDEXPR:w5-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Subtracted inside first, \\(5 − 3 = 2\\), then multiplied by \\(4\\) to get \\(8\\); the multiplication comes first, so \\(20 − 3 = 17\\).",
        "misconceptionId": "G6-MULTALL:w5-C"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(4p\\) is \\(4 × 5 = 20\\), and taking off the constant gives \\(20 − 3 = 17\\)."
      }
    ],
    "retryHint": "Work out the product that the coefficient asks for before you touch the constant.",
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:w5-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(4 + 5 = 9\\), then took off \\(3\\) to get \\(6\\); \\(4p\\) is \\(4 × 5 = 20\\), so the value is \\(20 − 3 = 17\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-WORDEXPR:w5-B",
        "description": "Chose \\(23\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the minus sign as a plus and worked \\(20 + 3 = 23\\); the \\(3\\) is taken away, so the value is \\(20 − 3 = 17\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-MULTALL:w5-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Subtracted inside first, \\(5 − 3 = 2\\), then multiplied by \\(4\\) to get \\(8\\); the multiplication comes first, so \\(20 − 3 = 17\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which simplification is wrong?",
    "options": [
      {
        "text": "\\(4m + 3m = 7m\\)",
        "correct": false,
        "feedback": "Chose \\(4m + 3m = 7m\\). Multiplied \\(4 × 3\\) and expected 12m, but like terms add, so \\(4 + 3 = 7\\) and 7m is right.",
        "misconceptionId": "G6-LIKETERMS:w6-A"
      },
      {
        "text": "\\(9t − 4t = 5t\\)",
        "correct": false,
        "feedback": "Chose \\(9t − 4t = 5t\\). Added \\(9 + 4\\) and expected \\(13t\\), but the minus takes \\(4\\) from \\(9\\), so \\(9 − 4 = 5\\) and \\(5t\\) is right.",
        "misconceptionId": "G6-SIGN:w6-B"
      },
      {
        "text": "\\(6p − p = 6\\)",
        "correct": true,
        "feedback": "Correct. The last \\(p\\) counts as one \\(p\\), so \\(6p − p\\) is \\(5p\\) and not \\(6\\)."
      },
      {
        "text": "\\(2a + 5a − a = 6a\\)",
        "correct": false,
        "feedback": "Chose \\(2a + 5a − a = 6a\\). Dropped the lone a's count of one and expected \\(7a\\), but \\(2 + 5 − 1 = 6\\), so \\(6a\\) is right.",
        "misconceptionId": "G6-OTHER:w6-D"
      }
    ],
    "retryHint": "Collect the coefficients line by line, remembering a letter on its own counts as \\(1\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LIKETERMS:w6-A",
        "description": "Chose \\(4m + 3m = 7m\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Multiplied \\(4 × 3\\) and expected 12m, but like terms add, so \\(4 + 3 = 7\\) and 7m is right.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G6-SIGN:w6-B",
        "description": "Chose \\(9t − 4t = 5t\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(9 + 4\\) and expected \\(13t\\), but the minus takes \\(4\\) from \\(9\\), so \\(9 − 4 = 5\\) and \\(5t\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:w6-D",
        "description": "Chose \\(2a + 5a − a = 6a\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the lone a's count of one and expected \\(7a\\), but \\(2 + 5 − 1 = 6\\), so \\(6a\\) is right.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A bag holds \\(24\\) sweets for \\(n\\) children; \\(\\frac{24}{n}\\) counts what?",
    "options": [
      {
        "text": "The number of sweets each child gets",
        "correct": true,
        "feedback": "Correct. Dividing \\(24\\) sweets by \\(n\\) children gives one child's share, so \\(\\frac{24}{n}\\) is the number of sweets each child gets."
      },
      {
        "text": "The number of children sharing each sweet",
        "correct": false,
        "feedback": "Chose The number of children sharing each sweet. Divided \\(n\\) by \\(24\\), turning the division over; that reading is \\(\\frac{n}{24}\\).",
        "misconceptionId": "G6-DIVLINE:w7-B"
      },
      {
        "text": "The total sweets for \\(n\\) children",
        "correct": false,
        "feedback": "Chose The total sweets for \\(n\\) children. Multiplied \\(24\\) by \\(n\\), reading the line as a product; that total is \\(24n\\).",
        "misconceptionId": "G6-NEGATIVE:w7-C"
      },
      {
        "text": "How many more sweets than children there are",
        "correct": false,
        "feedback": "Chose How many more sweets than children there are. Subtracted \\(n\\) from \\(24\\), reading the line as a minus sign; that difference is \\(24 − n\\).",
        "misconceptionId": "G6-SIGN:w7-D"
      }
    ],
    "retryHint": "Decide which quantity is being cut into equal parts before you read the line.",
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this sharing in symbols, extended here beyond writing the symbols to reading them back as a situation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:w7-B",
        "description": "Chose The number of children sharing each sweet",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(n\\) by \\(24\\), turning the division over; that reading is \\(\\frac{n}{24}\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w7-C",
        "description": "Chose The total sweets for \\(n\\) children",
        "rootCause": "Negative Number Error (Temperature) — Multiplied \\(24\\) by \\(n\\), reading the line as a product; that total is \\(24n\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-SIGN:w7-D",
        "description": "Chose How many more sweets than children there are",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(n\\) from \\(24\\), reading the line as a minus sign; that difference is \\(24 − n\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which statement is true when \\(t = 8\\)?",
    "options": [
      {
        "text": "\\(t &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(t &gt; 8\\). Counted \\(8\\) as greater than itself; \\(&gt;\\) leaves the bound out, and \\(8\\) is not more than \\(8\\).",
        "misconceptionId": "G6-COUNT:w8-A"
      },
      {
        "text": "\\(t ≤ 8\\)",
        "correct": true,
        "feedback": "Correct. \\(≤\\) takes the bound in, and \\(8\\) is not more than \\(8\\), so \\(t ≤ 8\\) holds."
      },
      {
        "text": "\\(t &lt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(t &lt; 8\\). Counted \\(8\\) as less than itself; \\(&lt;\\) leaves the bound out, and \\(8\\) is not below \\(8\\).",
        "misconceptionId": "G6-WORDEXPR:w8-C"
      },
      {
        "text": "\\(t ≥ 10\\)",
        "correct": false,
        "feedback": "Chose \\(t ≥ 10\\). Compared the two numbers the wrong way round: the statement needs \\(8\\) to be at least \\(10\\), and \\(8\\) is \\(2\\) below \\(10\\).",
        "misconceptionId": "G6-PERIMEXPR:w8-D"
      }
    ],
    "retryHint": "Decide first which way each sign points, then read it with \\(8\\).",
    "backward": "No Stage 6 source — an open interval in one term is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w8-A",
        "description": "Chose \\(t &gt; 8\\)",
        "rootCause": "Counting Off-By-One — Counted \\(8\\) as greater than itself; \\(&gt;\\) leaves the bound out, and \\(8\\) is not more than \\(8\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-WORDEXPR:w8-C",
        "description": "Chose \\(t &lt; 8\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Counted \\(8\\) as less than itself; \\(&lt;\\) leaves the bound out, and \\(8\\) is not below \\(8\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:w8-D",
        "description": "Chose \\(t ≥ 10\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Compared the two numbers the wrong way round: the statement needs \\(8\\) to be at least \\(10\\), and \\(8\\) is \\(2\\) below \\(10\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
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
    "question": "Which part of \\(3a + 5 − b\\) is the constant?",
    "options": [
      {
        "text": "\\(3a\\)",
        "correct": false,
        "feedback": "Chose \\(3a\\). Picked the first term because it is written first; a constant is a term with no letter in it.",
        "misconceptionId": "G6-CONSTDROP:d1-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Picked the numeral that multiplies a, which is the coefficient and not the constant; the constant is the term \\(5\\).",
        "misconceptionId": "G6-DEGREE:d1-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The terms are \\(3a\\); \\(5\\) and −b, and only \\(5\\) has no letter in it, so \\(5\\) is the constant."
      },
      {
        "text": "b",
        "correct": false,
        "feedback": "Chose b. Picked the letter standing on its own because nothing is written in front of it; b is a letter, so its term is not constant.",
        "misconceptionId": "G6-PARTIAL:d1-D"
      }
    ],
    "backward": "The words term, coefficient and constant have no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:d1-A",
        "description": "Chose \\(3a\\)",
        "rootCause": "Constant Term Left Out of the Answer — Picked the first term because it is written first; a constant is a term with no letter in it.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-DEGREE:d1-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Picked the numeral that multiplies a, which is the coefficient and not the constant; the constant is the term \\(5\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-PARTIAL:d1-D",
        "description": "Chose b",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Picked the letter standing on its own because nothing is written in front of it; b is a letter, so its term is not constant.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Expand \\(3(x + 4)\\).",
    "options": [
      {
        "text": "\\(3x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 4\\). Multiplied only the first term inside the bracket; the \\(3\\) multiplies everything in it, so \\(3 × 4 = 12\\) as well.",
        "misconceptionId": "G6-PARTIAL:d2-A"
      },
      {
        "text": "\\(3x + 12\\)",
        "correct": true,
        "feedback": "Correct. The \\(3\\) multiplies both terms, so the \\(x\\) becomes \\(3x\\) and \\(3 × 4 = 12\\), giving \\(3x + 12\\)."
      },
      {
        "text": "\\(x + 12\\)",
        "correct": false,
        "feedback": "Chose \\(x + 12\\). Multiplied only the \\(4\\) and copied the \\(x\\); the \\(x\\) is also inside the bracket, so it becomes \\(3x\\).",
        "misconceptionId": "G6-SOLVEORDER:d2-C"
      },
      {
        "text": "\\(3x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 7\\). Added the \\(3\\) to the \\(4\\) instead of multiplying, \\(3 + 4 = 7\\); the bracket means multiply, so the constant becomes \\(12\\).",
        "misconceptionId": "G6-OPSWAP:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:d2-A",
        "description": "Chose \\(3x + 4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term inside the bracket; the \\(3\\) multiplies everything in it, so \\(3 × 4 = 12\\) as well.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d2-C",
        "description": "Chose \\(x + 12\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied only the \\(4\\) and copied the \\(x\\); the \\(x\\) is also inside the bracket, so it becomes \\(3x\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-D",
        "description": "Chose \\(3x + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) to the \\(4\\) instead of multiplying, \\(3 + 4 = 7\\); the bracket means multiply, so the constant becomes \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which expression is three more than twice \\(y\\)?",
    "options": [
      {
        "text": "\\(y + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y + 5\\). Added \\(2\\) for 'twice' and then \\(3\\), so \\(y\\) is never doubled; twice \\(y\\) is \\(2y\\), not \\(y\\) and \\(2\\).",
        "misconceptionId": "G6-DOUBLE:d3-A"
      },
      {
        "text": "\\(2(y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(2(y + 3)\\). Added \\(3\\) first and doubled afterwards, which doubles the \\(3\\) as well; that gives \\(2y + 6\\).",
        "misconceptionId": "G6-SOLVEORDER:d3-B"
      },
      {
        "text": "\\(3y + 2\\)",
        "correct": false,
        "feedback": "Chose \\(3y + 2\\). Multiplied \\(y\\) by \\(3\\) and added \\(2\\), exchanging the two numerals; twice \\(y\\) means multiply \\(y\\) by \\(2\\).",
        "misconceptionId": "G6-DOUBLE:d3-C"
      },
      {
        "text": "\\(2y + 3\\)",
        "correct": true,
        "feedback": "Correct. Twice \\(y\\) is \\(2y\\), and three more adds \\(3\\), giving \\(2y + 3\\)."
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers building a simple expression such as \\(2n + 5\\) from one letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DOUBLE:d3-A",
        "description": "Chose \\(y + 5\\)",
        "rootCause": "Number Counted Twice or Left Out — Added \\(2\\) for 'twice' and then \\(3\\), so \\(y\\) is never doubled; twice \\(y\\) is \\(2y\\), not \\(y\\) and \\(2\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d3-B",
        "description": "Chose \\(2(y + 3)\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added \\(3\\) first and doubled afterwards, which doubles the \\(3\\) as well; that gives \\(2y + 6\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-DOUBLE:d3-C",
        "description": "Chose \\(3y + 2\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(y\\) by \\(3\\) and added \\(2\\), exchanging the two numerals; twice \\(y\\) means multiply \\(y\\) by \\(2\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(\\frac{x}{4} = 6\\).",
    "options": [
      {
        "text": "\\(x = 24\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(4\\): \\(6 × 4 = 24\\), and \\(24 ÷ 4 = 6\\)."
      },
      {
        "text": "\\(x = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\). Added the two numbers instead of undoing the division: \\(4 + 6 = 10\\), and \\(10 ÷ 4\\) is not \\(6\\).",
        "misconceptionId": "G6-REARRANGE:d4-B"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). Subtracted the divisor from the R.H.S instead of multiplying by it: \\(6 − 4 = 2\\), and \\(2 ÷ 4\\) is not \\(6\\).",
        "misconceptionId": "G6-OPSWAP:d4-C"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). Gave the value of the whole side as the value of \\(x\\); \\(\\frac{x}{4}\\) is \\(6\\), so \\(x\\) is \\(6 × 4 = 24\\).",
        "misconceptionId": "G6-TESTVALUE:d4-D"
      }
    ],
    "backward": "No Stage 6 source — solving by inverse operations is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d4-B",
        "description": "Chose \\(x = 10\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the two numbers instead of undoing the division: \\(4 + 6 = 10\\), and \\(10 ÷ 4\\) is not \\(6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-OPSWAP:d4-C",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the divisor from the R.H.S instead of multiplying by it: \\(6 − 4 = 2\\), and \\(2 ÷ 4\\) is not \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-TESTVALUE:d4-D",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Gave the value of the whole side as the value of \\(x\\); \\(\\frac{x}{4}\\) is \\(6\\), so \\(x\\) is \\(6 × 4 = 24\\).",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(\\frac{n}{4} + 1\\) when \\(n = 24\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Divided \\(24\\) by \\(4\\) to get \\(6\\) and then left the + \\(1\\) out; the constant belongs in the value, so it is \\(6 + 1 = 7\\).",
        "misconceptionId": "G6-CONSTDROP:d5-A"
      },
      {
        "text": "\\(97\\)",
        "correct": false,
        "feedback": "Chose \\(97\\). Multiplied by \\(4\\) instead of dividing, \\(24 × 4 = 96\\), then added \\(1\\); \\(\\frac{n}{4}\\) means \\(n\\) divided by \\(4\\), so the value is \\(6 + 1 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d5-B"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{n}{4}\\) at \\(n = 24\\) is \\(24 ÷ 4 = 6\\), and \\(6 + 1 = 7\\)."
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Added the \\(4\\) instead of dividing by it, \\(24 + 4 + 1 = 29\\); the term \\(\\frac{n}{4}\\) is a division, so the value is \\(6 + 1 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d5-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:d5-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Constant Term Left Out of the Answer — Divided \\(24\\) by \\(4\\) to get \\(6\\) and then left the + \\(1\\) out; the constant belongs in the value, so it is \\(6 + 1 = 7\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-B",
        "description": "Chose \\(97\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(4\\) instead of dividing, \\(24 × 4 = 96\\), then added \\(1\\); \\(\\frac{n}{4}\\) means \\(n\\) divided by \\(4\\), so the value is \\(6 + 1 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-D",
        "description": "Chose \\(29\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) instead of dividing by it, \\(24 + 4 + 1 = 29\\); the term \\(\\frac{n}{4}\\) is a division, so the value is \\(6 + 1 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Expand \\(4(x + 2)\\), then find its value at \\(x = 7\\).",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added the \\(4\\) to the \\(7\\) instead of multiplying, so \\(4 + 7 = 11\\) and \\(11 + 8 = 19\\); the term \\(4x\\) at \\(x = 7\\) is \\(4 × 7 = 28\\).",
        "misconceptionId": "G6-OPSWAP:d6-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied only the \\(x\\) by \\(4\\) and left the \\(2\\) alone, so \\(4x + 2\\) gives \\(28 + 2 = 30\\); the \\(2\\) is multiplied too, giving \\(8\\).",
        "misconceptionId": "G6-PARTIAL:d6-B"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added the \\(4\\) and the \\(2\\) instead of multiplying them, so \\(4x + 6\\) gives \\(28 + 6 = 34\\); \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-OPSWAP:d6-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(4x + 8\\), and at \\(x = 7\\) that is \\(28 + 8 = 36\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d6-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) to the \\(7\\) instead of multiplying, so \\(4 + 7 = 11\\) and \\(11 + 8 = 19\\); the term \\(4x\\) at \\(x = 7\\) is \\(4 × 7 = 28\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARTIAL:d6-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the \\(x\\) by \\(4\\) and left the \\(2\\) alone, so \\(4x + 2\\) gives \\(28 + 2 = 30\\); the \\(2\\) is multiplied too, giving \\(8\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-C",
        "description": "Chose \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) and the \\(2\\) instead of multiplying them, so \\(4x + 6\\) gives \\(28 + 6 = 34\\); \\(4 × 2 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which expression means the same as \\(t + t + t\\)?",
    "options": [
      {
        "text": "\\(3t\\)",
        "correct": true,
        "feedback": "Correct. Three lots of t are added here, and \\(3\\) lots of t is written \\(3t\\)."
      },
      {
        "text": "t/\\(3\\)",
        "correct": false,
        "feedback": "Chose t/\\(3\\). Shared one t into \\(3\\) parts instead of adding three ts; three lots of t added is \\(3t\\).",
        "misconceptionId": "G6-OPSWAP:d7-B"
      },
      {
        "text": "\\(t + 3\\)",
        "correct": false,
        "feedback": "Chose \\(t + 3\\). Kept the plus sign and turned the other two ts into the numeral \\(3\\); three ts added make \\(3\\) lots of t, which is \\(3t\\).",
        "misconceptionId": "G6-SIGN:d7-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Wrote only how many ts there are and dropped the letter; the answer must still count ts, so it is \\(3t\\).",
        "misconceptionId": "G6-LIKETERMS:d7-D"
      }
    ],
    "backward": "Writing repeated addition of a letter as a coefficient has no Stage 6 source; extended here beyond 6Nc22's laws over numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d7-B",
        "description": "Chose t/\\(3\\)",
        "rootCause": "Wrong Operation Substituted — Shared one t into \\(3\\) parts instead of adding three ts; three lots of t added is \\(3t\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:d7-C",
        "description": "Chose \\(t + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Kept the plus sign and turned the other two ts into the numeral \\(3\\); three ts added make \\(3\\) lots of t, which is \\(3t\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-LIKETERMS:d7-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Wrote only how many ts there are and dropped the letter; the answer must still count ts, so it is \\(3t\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Add \\(2x + 3\\) and \\(4x − 1\\).",
    "options": [
      {
        "text": "\\(8x\\)",
        "correct": false,
        "feedback": "Chose \\(8x\\). Collected every number into one count of \\(x\\), \\(2 + 3 + 4 − 1 = 8\\); the \\(3\\) and the \\(1\\) carry no \\(x\\), so they are added separately.",
        "misconceptionId": "G6-CARRY:d8-A"
      },
      {
        "text": "\\(6x + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(2x + 4x = 6x\\) and \\(3 − 1 = 2\\), so the sum is \\(6x + 2\\)."
      },
      {
        "text": "\\(6x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 4\\). Added the \\(1\\) instead of taking it away, \\(3 + 1 = 4\\); the second expression ends in − \\(1\\), so the constants give \\(3 − 1 = 2\\).",
        "misconceptionId": "G6-OPSWAP:d8-C"
      },
      {
        "text": "\\(6x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 3\\). Kept the first constant and left the − \\(1\\) out of the sum; both constants belong in the answer.",
        "misconceptionId": "G6-CONSTDROP:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers adding two expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d8-A",
        "description": "Chose \\(8x\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Collected every number into one count of \\(x\\), \\(2 + 3 + 4 − 1 = 8\\); the \\(3\\) and the \\(1\\) carry no \\(x\\), so they are added separately.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-OPSWAP:d8-C",
        "description": "Chose \\(6x + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(1\\) instead of taking it away, \\(3 + 1 = 4\\); the second expression ends in − \\(1\\), so the constants give \\(3 − 1 = 2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d8-D",
        "description": "Chose \\(6x + 3\\)",
        "rootCause": "Constant Term Left Out of the Answer — Kept the first constant and left the − \\(1\\) out of the sum; both constants belong in the answer.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which formula gives a square's perimeter P in cm, from side s cm?",
    "options": [
      {
        "text": "P = 4s",
        "correct": true,
        "feedback": "Correct. Four equal sides of s cm give P = 4s, measured in cm."
      },
      {
        "text": "P = 3s",
        "correct": false,
        "feedback": "Chose P = 3s. Counted three sides; a square has four equal sides, so at \\(s = 10\\) the way round is \\(40\\) cm, not \\(30\\) cm.",
        "misconceptionId": "G6-PERIMEXPR:d9-B"
      },
      {
        "text": "P = \\(s + 4\\)",
        "correct": false,
        "feedback": "Chose P = \\(s + 4\\). Added \\(4\\) to the side instead of taking the side four times; four sides of s cm total 4s cm.",
        "misconceptionId": "G6-PERIMEXPR:d9-C"
      },
      {
        "text": "P = s/\\(4\\)",
        "correct": false,
        "feedback": "Chose P = s/\\(4\\). Divided the side by \\(4\\); that gives a quarter of one side, which is shorter than the side itself.",
        "misconceptionId": "G6-DIVLINE:d9-D"
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers stating a relationship generally with a letter; a formula as a named object is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERIMEXPR:d9-B",
        "description": "Chose P = 3s",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Counted three sides; a square has four equal sides, so at \\(s = 10\\) the way round is \\(40\\) cm, not \\(30\\) cm.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d9-C",
        "description": "Chose P = \\(s + 4\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added \\(4\\) to the side instead of taking the side four times; four sides of s cm total 4s cm.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-DIVLINE:d9-D",
        "description": "Chose P = s/\\(4\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided the side by \\(4\\); that gives a quarter of one side, which is shorter than the side itself.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which value satisfies \\(x &gt; −8\\)?",
    "options": [
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). Counted the bound itself although the sign is strict; \\(&gt;\\) leaves \\(−8\\) out, because \\(−8\\) is not above itself.",
        "misconceptionId": "G6-SIGN:d10-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) lies above \\(−8\\), and \\(&gt;\\) asks for a value above the bound."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Read \\(&gt;\\) as \\(&lt;\\) and picked a value below the bound; \\(−12\\) is \\(4\\) below \\(−8\\).",
        "misconceptionId": "G6-OTHER:d10-C"
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). Compared \\(20\\) with \\(8\\) and read \\(−20\\) as the greater number; among negatives the larger digits mean the smaller number, so \\(−20\\) is \\(12\\) below \\(−8\\).",
        "misconceptionId": "G6-SIGN:d10-D"
      }
    ],
    "backward": "No Stage 6 source — an open interval in one term is an extension here; a negative value comes from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d10-A",
        "description": "Chose \\(−8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Counted the bound itself although the sign is strict; \\(&gt;\\) leaves \\(−8\\) out, because \\(−8\\) is not above itself.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d10-C",
        "description": "Chose \\(−12\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(&gt;\\) as \\(&lt;\\) and picked a value below the bound; \\(−12\\) is \\(4\\) below \\(−8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SIGN:d10-D",
        "description": "Chose \\(−20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Compared \\(20\\) with \\(8\\) and read \\(−20\\) as the greater number; among negatives the larger digits mean the smaller number, so \\(−20\\) is \\(12\\) below \\(−8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(2a + 3b\\) when \\(a = 5\\) and \\(b = 4\\).",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Swapped the two values, working \\(2 × 4 = 8\\) and \\(3 × 5 = 15\\) to get \\(23\\); a is \\(5\\) and b is \\(4\\), so it is \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-SWAP:d11-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added each coefficient to its value, \\(2 + 5 = 7\\) and \\(3 + 4 = 7\\), then added those; the coefficients multiply, so it is \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-DEGREE:d11-B"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Collected the unlike terms as \\(5ab\\) first and then worked \\(5 × 5 × 4 = 100\\); \\(2a\\) and \\(3b\\) cannot be collected, so it is \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-LIKETERMS:d11-C"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. \\(2a\\) is \\(2 × 5 = 10\\) and \\(3b\\) is \\(3 × 4 = 12\\), so the value is \\(10 + 12 = 22\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d11-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two values, working \\(2 × 4 = 8\\) and \\(3 × 5 = 15\\) to get \\(23\\); a is \\(5\\) and b is \\(4\\), so it is \\(10 + 12 = 22\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-DEGREE:d11-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added each coefficient to its value, \\(2 + 5 = 7\\) and \\(3 + 4 = 7\\), then added those; the coefficients multiply, so it is \\(10 + 12 = 22\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-LIKETERMS:d11-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Collected the unlike terms as \\(5ab\\) first and then worked \\(5 × 5 × 4 = 100\\); \\(2a\\) and \\(3b\\) cannot be collected, so it is \\(10 + 12 = 22\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is \\(3(n + 2) = 3n + 5\\) true for every \\(n\\), and why?",
    "options": [
      {
        "text": "Yes; \\(3 + 2\\) gives the \\(5\\)",
        "correct": false,
        "feedback": "Chose Yes; \\(3 + 2\\) gives the \\(5\\). Added the multiplier \\(3\\) to the \\(2\\) instead of multiplying, so \\(3 + 2 = 5\\); the bracket gives \\(3 × 2 = 6\\), and at \\(n = 4\\) the sides are \\(18\\) and \\(17\\).",
        "misconceptionId": "G6-OPSWAP:d12-A"
      },
      {
        "text": "No; the sides agree only when \\(n = 1\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(n = 1\\). Took the gap \\(6 − 5 = 1\\) between the constants as the value of \\(n\\); at \\(n = 1\\) the sides are \\(9\\) and \\(8\\).",
        "misconceptionId": "G6-RULE:d12-B"
      },
      {
        "text": "No; the sides differ when \\(n = 4\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(3n + 6\\), and at \\(n = 4\\) the sides are \\(3 × 6 = 18\\) and \\(12 + 5 = 17\\), so they differ."
      },
      {
        "text": "No; the sides agree only when \\(n = 0\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(n = 0\\). Dropped both constants when testing \\(n = 0\\), as if each side were \\(0\\); the sides there are \\(6\\) and \\(5\\).",
        "misconceptionId": "G6-CONSTDROP:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d12-A",
        "description": "Chose Yes; \\(3 + 2\\) gives the \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Added the multiplier \\(3\\) to the \\(2\\) instead of multiplying, so \\(3 + 2 = 5\\); the bracket gives \\(3 × 2 = 6\\), and at \\(n = 4\\) the sides are \\(18\\) and \\(17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d12-B",
        "description": "Chose No; the sides agree only when \\(n = 1\\)",
        "rootCause": "Sequence Rule Misread — Took the gap \\(6 − 5 = 1\\) between the constants as the value of \\(n\\); at \\(n = 1\\) the sides are \\(9\\) and \\(8\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d12-D",
        "description": "Chose No; the sides agree only when \\(n = 0\\)",
        "rootCause": "Constant Term Left Out of the Answer — Dropped both constants when testing \\(n = 0\\), as if each side were \\(0\\); the sides there are \\(6\\) and \\(5\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "In \\(m = 4p\\), which statement is right?",
    "options": [
      {
        "text": "\\(4\\) can be any number and \\(p\\) is always \\(4\\).",
        "correct": false,
        "feedback": "Chose \\(4\\) can be any number and \\(p\\) is always \\(4\\). Swapped the letter and the numeral, treating the numeral as the part that varies; a numeral is fixed and a letter is free.",
        "misconceptionId": "G6-SWAP:d13-A"
      },
      {
        "text": "m and \\(p\\) are always the same number.",
        "correct": false,
        "feedback": "Chose m and \\(p\\) are always the same number. Read the equals sign as meaning the two letters hold one number; m is \\(4\\) times \\(p\\), so they are equal only when \\(p\\) is \\(0\\).",
        "misconceptionId": "G6-SIGN:d13-B"
      },
      {
        "text": "m is always \\(4\\), whatever \\(p\\) is.",
        "correct": false,
        "feedback": "Chose m is always \\(4\\), whatever \\(p\\) is. Took the only numeral in the formula as the value of m; m is \\(4\\) times \\(p\\), so when \\(p\\) is \\(3\\), m is \\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(p\\) can be any number and \\(4\\) is always \\(4\\).",
        "correct": true,
        "feedback": "Correct. \\(p\\) is a letter, so it may hold any number, while \\(4\\) is a numeral and never changes."
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond stating a rule to telling a variable from a constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d13-A",
        "description": "Chose \\(4\\) can be any number and \\(p\\) is always \\(4\\).",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letter and the numeral, treating the numeral as the part that varies; a numeral is fixed and a letter is free.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:d13-B",
        "description": "Chose m and \\(p\\) are always the same number.",
        "rootCause": "Sign Error (Negative Numbers) — Read the equals sign as meaning the two letters hold one number; m is \\(4\\) times \\(p\\), so they are equal only when \\(p\\) is \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-C",
        "description": "Chose m is always \\(4\\), whatever \\(p\\) is.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the only numeral in the formula as the value of m; m is \\(4\\) times \\(p\\), so when \\(p\\) is \\(3\\), m is \\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(5x + 3y − 2x + 4y\\).",
    "options": [
      {
        "text": "\\(7x + 7y\\)",
        "correct": false,
        "feedback": "Chose \\(7x + 7y\\). Read − \\(2x\\) as + \\(2x\\) and made the \\(x\\) count \\(5 + 2 = 7\\); the \\(2x\\) is taken away, so the \\(x\\) count is \\(5 − 2 = 3\\).",
        "misconceptionId": "G6-MULTIPLES:d14-A"
      },
      {
        "text": "\\(10xy\\)",
        "correct": false,
        "feedback": "Chose \\(10xy\\). Collected all four terms as if they were alike and multiplied the letters, \\(5 + 3 − 2 + 4 = 10\\); \\(x\\) terms and \\(y\\) terms cannot be joined.",
        "misconceptionId": "G6-OTHER:d14-B"
      },
      {
        "text": "\\(3x + 7y\\)",
        "correct": true,
        "feedback": "Correct. \\(5x − 2x = 3x\\) and \\(3y + 4y = 7y\\), so the expression is \\(3x + 7y\\)."
      },
      {
        "text": "\\(7x + 3y\\)",
        "correct": false,
        "feedback": "Chose \\(7x + 3y\\). Wrote each count against the other letter; the \\(7\\) counts lots of \\(y\\) and the \\(3\\) counts lots of \\(x\\).",
        "misconceptionId": "G6-MULTIPLES:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d14-A",
        "description": "Chose \\(7x + 7y\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Read − \\(2x\\) as + \\(2x\\) and made the \\(x\\) count \\(5 + 2 = 7\\); the \\(2x\\) is taken away, so the \\(x\\) count is \\(5 − 2 = 3\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-OTHER:d14-B",
        "description": "Chose \\(10xy\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Collected all four terms as if they were alike and multiplied the letters, \\(5 + 3 − 2 + 4 = 10\\); \\(x\\) terms and \\(y\\) terms cannot be joined.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d14-D",
        "description": "Chose \\(7x + 3y\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Wrote each count against the other letter; the \\(7\\) counts lots of \\(y\\) and the \\(3\\) counts lots of \\(x\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which formula gives the cost c in rupees of \\(q\\) books at ₹\\(23\\) each?",
    "options": [
      {
        "text": "\\(c = 23q\\)",
        "correct": true,
        "feedback": "Correct. Each book costs ₹\\(23\\), so \\(q\\) books cost \\(23q\\) rupees, giving \\(c = 23q\\)."
      },
      {
        "text": "\\(c = \\frac{23}{q}\\)",
        "correct": false,
        "feedback": "Chose \\(c = \\frac{23}{q}\\). Divided ₹\\(23\\) by the number of books, sharing one book's price out; more books cost more, not less.",
        "misconceptionId": "G6-DIVLINE:d15-B"
      },
      {
        "text": "\\(c = q + 23\\)",
        "correct": false,
        "feedback": "Chose \\(c = q + 23\\). Added \\(23\\) to the number of books; at \\(q = 5\\) that gives ₹\\(28\\), while five books cost ₹\\(115\\).",
        "misconceptionId": "G6-CONSTRAINT:d15-C"
      },
      {
        "text": "\\(c = \\frac{q}{23}\\)",
        "correct": false,
        "feedback": "Chose \\(c = \\frac{q}{23}\\). Divided the number of books by \\(23\\), making the price a divisor; the price multiplies the count.",
        "misconceptionId": "G6-DIVLINE:d15-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this cost in symbols; a formula as a named object is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:d15-B",
        "description": "Chose \\(c = \\frac{23}{q}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided ₹\\(23\\) by the number of books, sharing one book's price out; more books cost more, not less.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-CONSTRAINT:d15-C",
        "description": "Chose \\(c = q + 23\\)",
        "rootCause": "Constraint Not Checked (Optimisation) — Added \\(23\\) to the number of books; at \\(q = 5\\) that gives ₹\\(28\\), while five books cost ₹\\(115\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G6-DIVLINE:d15-D",
        "description": "Chose \\(c = \\frac{q}{23}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided the number of books by \\(23\\), making the price a divisor; the price multiplies the count.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which of these is the root of \\(2n + 3 = 25\\)?",
    "options": [
      {
        "text": "\\(n = 14\\)",
        "correct": false,
        "feedback": "Chose \\(n = 14\\). Added \\(3\\) to \\(25\\) instead of subtracting it, then divided: \\(28 ÷ 2 = 14\\), and \\(2 × 14 + 3\\) is \\(31\\).",
        "misconceptionId": "G6-OPSWAP:d16-A"
      },
      {
        "text": "\\(n = 11\\)",
        "correct": true,
        "feedback": "Correct. \\(25 − 3 = 22\\) and \\(22 ÷ 2 = 11\\); testing gives \\(2 × 11 + 3 = 25\\)."
      },
      {
        "text": "\\(n = 22\\)",
        "correct": false,
        "feedback": "Chose \\(n = 22\\). Took \\(3\\) off \\(25\\) but never divided by \\(2\\): \\(25 − 3 = 22\\), and \\(2 × 22 + 3\\) is \\(47\\).",
        "misconceptionId": "G6-SOLVEEND:d16-C"
      },
      {
        "text": "\\(n = 3\\)",
        "correct": false,
        "feedback": "Chose \\(n = 3\\). Read the constant standing in the equation as the root; testing it gives \\(2 × 3 + 3 = 9\\), not \\(25\\).",
        "misconceptionId": "G6-TESTVALUE:d16-D"
      }
    ],
    "backward": "No Stage 6 source — the words solution and root are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d16-A",
        "description": "Chose \\(n = 14\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to \\(25\\) instead of subtracting it, then divided: \\(28 ÷ 2 = 14\\), and \\(2 × 14 + 3\\) is \\(31\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d16-C",
        "description": "Chose \\(n = 22\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(3\\) off \\(25\\) but never divided by \\(2\\): \\(25 − 3 = 22\\), and \\(2 × 22 + 3\\) is \\(47\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-TESTVALUE:d16-D",
        "description": "Chose \\(n = 3\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Read the constant standing in the equation as the root; testing it gives \\(2 × 3 + 3 = 9\\), not \\(25\\).",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "P = \\(2(l + b)\\) gives perimeter in cm. Find P when \\(l = 11\\); \\(b = 4\\).",
    "options": [
      {
        "text": "P = \\(26\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(26\\) cm. Doubled only the first term inside the bracket, \\(2 × 11 = 22\\), then added \\(4\\); both lengths are inside, so P = \\(2 × 15 = 30\\) cm.",
        "misconceptionId": "G6-PARTIAL:d17-A"
      },
      {
        "text": "P = \\(88\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(88\\) cm. Multiplied all three numbers, \\(2 × 11 × 4 = 88\\); the lengths are added inside the bracket, so P = \\(2 × 15 = 30\\) cm.",
        "misconceptionId": "G6-SCOPE:d17-B"
      },
      {
        "text": "P = \\(15\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(15\\) cm. Added the two lengths, \\(11 + 4 = 15\\), and left the doubling out; the formula doubles that sum, so P = \\(30\\) cm.",
        "misconceptionId": "G6-CONSTDROP:d17-C"
      },
      {
        "text": "P = \\(30\\) cm",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(11 + 4 = 15\\), and then P = \\(2 × 15 = 30\\) cm."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into a formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:d17-A",
        "description": "Chose P = \\(26\\) cm",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Doubled only the first term inside the bracket, \\(2 × 11 = 22\\), then added \\(4\\); both lengths are inside, so P = \\(2 × 15 = 30\\) cm.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-SCOPE:d17-B",
        "description": "Chose P = \\(88\\) cm",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Multiplied all three numbers, \\(2 × 11 × 4 = 88\\); the lengths are added inside the bracket, so P = \\(2 × 15 = 30\\) cm.",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d17-C",
        "description": "Chose P = \\(15\\) cm",
        "rootCause": "Constant Term Left Out of the Answer — Added the two lengths, \\(11 + 4 = 15\\), and left the doubling out; the formula doubles that sum, so P = \\(30\\) cm.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is \\(2(n + 3) = 2n + 6\\) true for every \\(n\\), and why?",
    "options": [
      {
        "text": "No; the sides differ when \\(n = 5\\)",
        "correct": false,
        "feedback": "Chose No; the sides differ when \\(n = 5\\). Multiplied only the \\(n\\) by \\(2\\), reading the left side as \\(2n + 3\\), which gives \\(13\\) at \\(n = 5\\) against \\(16\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-A"
      },
      {
        "text": "Yes; each term in the bracket is multiplied by \\(2\\)",
        "correct": true,
        "feedback": "Correct. Two lots of \\(n\\) make \\(2n\\) and two lots of \\(3\\) make \\(2 × 3 = 6\\), so the bracket gives \\(2n + 6\\) and the sides agree at every \\(n\\); at \\(n = 5\\) both are \\(16\\)."
      },
      {
        "text": "No; the sides agree only when \\(n = 3\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(n = 3\\). Tested \\(n = 3\\), where both sides give \\(12\\), and stopped, so one matching value looked like the only one; at \\(n = 5\\) both give \\(16\\) as well.",
        "misconceptionId": "G6-PARTIAL:d18-C"
      },
      {
        "text": "Yes; the \\(2\\) is added to \\(n\\) and to \\(3\\)",
        "correct": false,
        "feedback": "Chose Yes; the \\(2\\) is added to \\(n\\) and to \\(3\\). Added the \\(2\\) into the bracket instead of multiplying, which would give \\(n + 2\\) and \\(5\\) rather than \\(2n\\) and \\(6\\); the verdict is right but this reason fails.",
        "misconceptionId": "G6-WRONGQ:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d18-A",
        "description": "Chose No; the sides differ when \\(n = 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(n\\) by \\(2\\), reading the left side as \\(2n + 3\\), which gives \\(13\\) at \\(n = 5\\) against \\(16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PARTIAL:d18-C",
        "description": "Chose No; the sides agree only when \\(n = 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Tested \\(n = 3\\), where both sides give \\(12\\), and stopped, so one matching value looked like the only one; at \\(n = 5\\) both give \\(16\\) as well.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-WRONGQ:d18-D",
        "description": "Chose Yes; the \\(2\\) is added to \\(n\\) and to \\(3\\)",
        "rootCause": "Wrong Value Reported — Added the \\(2\\) into the bracket instead of multiplying, which would give \\(n + 2\\) and \\(5\\) rather than \\(2n\\) and \\(6\\); the verdict is right but this reason fails.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which statement about \\(3a\\) is right, and why?",
    "options": [
      {
        "text": "It means \\(3\\) times a number, because a stands for a number.",
        "correct": true,
        "feedback": "Correct. a holds a number, and a numeral in front of a letter multiplies it, so \\(3a\\) is \\(3\\) times that number."
      },
      {
        "text": "It means \\(3\\) apples, because a stands for apples.",
        "correct": false,
        "feedback": "Chose It means \\(3\\) apples, because a stands for apples. Read the letter as the object it begins with, so a became apples; a holds a number, so \\(3a\\) is \\(3\\) times that number.",
        "misconceptionId": "G6-WRONGOP:d19-B"
      },
      {
        "text": "It means \\(3\\) more than a, because the \\(3\\) is written in front.",
        "correct": false,
        "feedback": "Chose It means \\(3\\) more than a, because the \\(3\\) is written in front. Added the \\(3\\) to the letter because the two are written side by side; side by side means multiply, so \\(3a\\) is \\(3\\) times a number.",
        "misconceptionId": "G6-NOTATION:d19-C"
      },
      {
        "text": "It means \\(3\\) times a number, because a always stands for \\(1\\).",
        "correct": false,
        "feedback": "Chose It means \\(3\\) times a number, because a always stands for \\(1\\). Fixed the letter at \\(1\\), which would make \\(3a\\) equal \\(3\\) every time; the reading is right but the reason is false, because a may hold any number.",
        "misconceptionId": "G6-NEGATIVE:d19-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d19-B",
        "description": "Chose It means \\(3\\) apples, because a stands for apples.",
        "rootCause": "Wrong Operation Substituted — Read the letter as the object it begins with, so a became apples; a holds a number, so \\(3a\\) is \\(3\\) times that number.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NOTATION:d19-C",
        "description": "Chose It means \\(3\\) more than a, because the \\(3\\) is written in front.",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added the \\(3\\) to the letter because the two are written side by side; side by side means multiply, so \\(3a\\) is \\(3\\) times a number.",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d19-D",
        "description": "Chose It means \\(3\\) times a number, because a always stands for \\(1\\).",
        "rootCause": "Negative Number Error (Temperature) — Fixed the letter at \\(1\\), which would make \\(3a\\) equal \\(3\\) every time; the reading is right but the reason is false, because a may hold any number.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Expand \\(4(2y − 3)\\).",
    "options": [
      {
        "text": "\\(8y − 3\\)",
        "correct": false,
        "feedback": "Chose \\(8y − 3\\). Multiplied \\(2y\\) by \\(4\\) and then copied the \\(3\\) unchanged; the \\(4\\) multiplies the \\(3\\) too, giving \\(12\\).",
        "misconceptionId": "G6-SOLVEORDER:d20-A"
      },
      {
        "text": "\\(8y + 12\\)",
        "correct": false,
        "feedback": "Chose \\(8y + 12\\). Multiplied both terms but wrote a plus where the bracket has a minus; \\(3\\) is taken away inside, so it is taken away after expanding.",
        "misconceptionId": "G6-SIGN:d20-B"
      },
      {
        "text": "\\(8y − 12\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 2y = 8y\\) and \\(4 × 3 = 12\\), and the \\(3\\) is taken away, so the answer is \\(8y − 12\\)."
      },
      {
        "text": "\\(6y − 12\\)",
        "correct": false,
        "feedback": "Chose \\(6y − 12\\). Added the \\(4\\) to the \\(2\\) in front of \\(y\\), \\(4 + 2 = 6\\), instead of multiplying; \\(4 × 2 = 8\\), so the first term is \\(8y\\).",
        "misconceptionId": "G6-OPSWAP:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:d20-A",
        "description": "Chose \\(8y − 3\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied \\(2y\\) by \\(4\\) and then copied the \\(3\\) unchanged; the \\(4\\) multiplies the \\(3\\) too, giving \\(12\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-SIGN:d20-B",
        "description": "Chose \\(8y + 12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied both terms but wrote a plus where the bracket has a minus; \\(3\\) is taken away inside, so it is taken away after expanding.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:d20-D",
        "description": "Chose \\(6y − 12\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) to the \\(2\\) in front of \\(y\\), \\(4 + 2 = 6\\), instead of multiplying; \\(4 × 2 = 8\\), so the first term is \\(8y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Is \\(3n + 2\\) right for \\(3\\) books more than twice Suresh's \\(n\\) books, and why?",
    "options": [
      {
        "text": "Yes, because \\(3n + 2\\) multiplies and then adds, as the words do",
        "correct": false,
        "feedback": "Chose Yes, because \\(3n + 2\\) multiplies and then adds, as the words do. Matched the shape without checking which numeral multiplies; the words double \\(n\\), so the coefficient must be \\(2\\).",
        "misconceptionId": "G6-DEGREE:d21-A"
      },
      {
        "text": "No, because \\(n\\) should stand for the \\(3\\) extra books, not Suresh's books",
        "correct": false,
        "feedback": "Chose No, because \\(n\\) should stand for the \\(3\\) extra books, not Suresh's books. Reassigned the letter to the extra books; the wording defines \\(n\\) as Suresh's books, and the fault lies in the numerals.",
        "misconceptionId": "G6-OTHER:d21-B"
      },
      {
        "text": "Yes, because \\(3n + 2\\) and \\(2n + 3\\) are the same expression",
        "correct": false,
        "feedback": "Chose Yes, because \\(3n + 2\\) and \\(2n + 3\\) are the same expression. Claimed the two agree; at \\(n = 2\\) one gives \\(8\\) and the other gives \\(7\\), so they do not.",
        "misconceptionId": "G6-TESTVALUE:d21-C"
      },
      {
        "text": "No, because it triples \\(n\\) and adds \\(2\\) instead of doubling \\(n\\) and adding \\(3\\)",
        "correct": true,
        "feedback": "Correct. Twice \\(n\\) is \\(2n\\) and \\(3\\) books more adds \\(3\\), so the expression is \\(2n + 3\\), not \\(3n + 2\\)."
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this comparison in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEGREE:d21-A",
        "description": "Chose Yes, because \\(3n + 2\\) multiplies and then adds, as the words do",
        "rootCause": "Coefficient, Term or Degree Misread — Matched the shape without checking which numeral multiplies; the words double \\(n\\), so the coefficient must be \\(2\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-OTHER:d21-B",
        "description": "Chose No, because \\(n\\) should stand for the \\(3\\) extra books, not Suresh's books",
        "rootCause": "Not Yet Grouped (Grade 6) — Reassigned the letter to the extra books; the wording defines \\(n\\) as Suresh's books, and the fault lies in the numerals.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-TESTVALUE:d21-C",
        "description": "Chose Yes, because \\(3n + 2\\) and \\(2n + 3\\) are the same expression",
        "rootCause": "Expressions Called Equal Without Testing a Value — Claimed the two agree; at \\(n = 2\\) one gives \\(8\\) and the other gives \\(7\\), so they do not.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(3x + 18 = 6\\).",
    "options": [
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). Added \\(18\\) to \\(6\\) instead of subtracting it, then divided: \\(24 ÷ 3 = 8\\), and \\(3 × 8 + 18\\) is \\(42\\).",
        "misconceptionId": "G6-OPSWAP:d22-A"
      },
      {
        "text": "\\(x = −16\\)",
        "correct": false,
        "feedback": "Chose \\(x = −16\\). Divided before undoing the \\(18\\): \\(6 ÷ 3 = 2\\) and \\(2 − 18 = −16\\), and \\(3 × (−16) + 18\\) is \\(−30\\).",
        "misconceptionId": "G6-REARRANGE:d22-B"
      },
      {
        "text": "\\(x = −4\\)",
        "correct": true,
        "feedback": "Correct. \\(6 − 18 = −12\\) and \\(−12 ÷ 3 = −4\\); check \\(3 × (−4) + 18 = 6\\)."
      },
      {
        "text": "\\(x = −12\\)",
        "correct": false,
        "feedback": "Chose \\(x = −12\\). Took \\(18\\) off \\(6\\) but never divided by \\(3\\): \\(6 − 18 = −12\\), and \\(3 × (−12) + 18\\) is \\(−18\\).",
        "misconceptionId": "G6-SOLVEEND:d22-D"
      }
    ],
    "backward": "No Stage 6 source — solving by inverse operations is an extension here; a negative value comes from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d22-A",
        "description": "Chose \\(x = 8\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(18\\) to \\(6\\) instead of subtracting it, then divided: \\(24 ÷ 3 = 8\\), and \\(3 × 8 + 18\\) is \\(42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-REARRANGE:d22-B",
        "description": "Chose \\(x = −16\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided before undoing the \\(18\\): \\(6 ÷ 3 = 2\\) and \\(2 − 18 = −16\\), and \\(3 × (−16) + 18\\) is \\(−30\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d22-D",
        "description": "Chose \\(x = −12\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(18\\) off \\(6\\) but never divided by \\(3\\): \\(6 − 18 = −12\\), and \\(3 × (−12) + 18\\) is \\(−18\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(2a + 8\\) when \\(a = −4\\).",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. \\(2a\\) at \\(a = −4\\) is \\(2 × (−4) = −8\\), and \\(−8 + 8 = 0\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added the coefficient to the value, \\(2 + (−4) = −2\\), then \\(−2 + 8 = 6\\); the \\(2\\) multiplies a, so the value is \\(−8 + 8 = 0\\).",
        "misconceptionId": "G6-MULTALL:d23-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Dropped the minus sign on the value and worked \\(2 × 4 = 8\\), then \\(8 + 8 = 16\\); with \\(a = −4\\), \\(2a\\) is \\(−8\\), so the value is \\(−8 + 8 = 0\\).",
        "misconceptionId": "G6-SIGN:d23-C"
      },
      {
        "text": "\\(−16\\)",
        "correct": false,
        "feedback": "Chose \\(−16\\). Subtracted the constant instead of adding it, \\(−8 − 8 = −16\\); the expression adds \\(8\\), so the value is \\(−8 + 8 = 0\\).",
        "misconceptionId": "G6-OPSWAP:d23-D"
      }
    ],
    "backward": "From Chapter 2 of this grade, where a negative number is multiplied.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:d23-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(2 + (−4) = −2\\), then \\(−2 + 8 = 6\\); the \\(2\\) multiplies a, so the value is \\(−8 + 8 = 0\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-SIGN:d23-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on the value and worked \\(2 × 4 = 8\\), then \\(8 + 8 = 16\\); with \\(a = −4\\), \\(2a\\) is \\(−8\\), so the value is \\(−8 + 8 = 0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:d23-D",
        "description": "Chose \\(−16\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the constant instead of adding it, \\(−8 − 8 = −16\\); the expression adds \\(8\\), so the value is \\(−8 + 8 = 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(n\\) tickets at ₹\\(6\\) each plus ₹\\(3\\) booking cost ₹\\(45\\). Find \\(n\\).",
    "options": [
      {
        "text": "\\(n = 42\\)",
        "correct": false,
        "feedback": "Chose \\(n = 42\\). Subtracted the \\(3\\) and never divided by the \\(6\\), so \\(45 − 3 = 42\\); dividing gives \\(42 ÷ 6 = 7\\).",
        "misconceptionId": "G6-SOLVEEND:d24-A"
      },
      {
        "text": "\\(n = 7\\)",
        "correct": true,
        "feedback": "Correct. The cost is \\(6n + 3 = 45\\), so \\(6n = 45 − 3 = 42\\) and \\(n = 42 ÷ 6 = 7\\)."
      },
      {
        "text": "\\(n = 8\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8\\). Added the \\(3\\) instead of subtracting it, so \\(45 + 3 = 48\\) and \\(48 ÷ 6 = 8\\); subtracting gives \\(42 ÷ 6 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d24-C"
      },
      {
        "text": "\\(n = 15\\)",
        "correct": false,
        "feedback": "Chose \\(n = 15\\). Divided the total by the booking fee instead of the price, so \\(45 ÷ 3 = 15\\); undoing the \\(3\\) and then the \\(6\\) gives \\(n = 7\\).",
        "misconceptionId": "G6-REARRANGE:d24-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, extended here beyond representing it to solving the equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:d24-A",
        "description": "Chose \\(n = 42\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted the \\(3\\) and never divided by the \\(6\\), so \\(45 − 3 = 42\\); dividing gives \\(42 ÷ 6 = 7\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-C",
        "description": "Chose \\(n = 8\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) instead of subtracting it, so \\(45 + 3 = 48\\) and \\(48 ÷ 6 = 8\\); subtracting gives \\(42 ÷ 6 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-REARRANGE:d24-D",
        "description": "Chose \\(n = 15\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided the total by the booking fee instead of the price, so \\(45 ÷ 3 = 15\\); undoing the \\(3\\) and then the \\(6\\) gives \\(n = 7\\).",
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
    "clusterName": "Letters, terms and notation",
    "question": "In \\(9t\\), what does t stand for, and why?",
    "options": [
      {
        "text": "Tables, because t is the first letter of tables.",
        "correct": false,
        "feedback": "Chose tables. Read the letter as the word it begins with, turning t into a thing to be counted; a letter holds a number, not a thing.",
        "misconceptionId": "G6-TESTVALUE:r1-A"
      },
      {
        "text": "A number, because a letter in an expression stands for a number.",
        "correct": true,
        "feedback": "Correct. A letter in an expression holds a number, so t may hold \\(2\\); \\(9\\) or any other number, and \\(9t\\) is \\(9\\) times it."
      },
      {
        "text": "The number \\(20\\), because t is the 20th letter.",
        "correct": false,
        "feedback": "Chose the number \\(20\\). Counted t along the alphabet and used its place as its value; a letter's place in the alphabet has nothing to do with the number it holds.",
        "misconceptionId": "G6-COUNT:r1-C"
      },
      {
        "text": "A number, because t must match the \\(9\\) in front of it.",
        "correct": false,
        "feedback": "Chose A number, because t must match the \\(9\\) in front of it. Copied the \\(9\\) written in front and made the letter equal it; the reading is right but the reason is false, because t is free to hold any number.",
        "misconceptionId": "G6-SOLVEORDER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a reading of a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TESTVALUE:r1-A",
        "description": "Chose Tables, because t is the first letter of tables.",
        "rootCause": "Expressions Called Equal Without Testing a Value — Read the letter as the word it begins with, turning t into a thing to be counted; a letter holds a number, not a thing.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      },
      {
        "misconceptionId": "G6-COUNT:r1-C",
        "description": "Chose The number \\(20\\), because t is the 20th letter.",
        "rootCause": "Counting Off-By-One — Counted t along the alphabet and used its place as its value; a letter's place in the alphabet has nothing to do with the number it holds.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:r1-D",
        "description": "Chose A number, because t must match the \\(9\\) in front of it.",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the \\(9\\) written in front and made the letter equal it; the reading is right but the reason is false, because t is free to hold any number.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "\\(3(4t − 2)\\) is the same as which expression?",
    "options": [
      {
        "text": "\\(4t − 6\\)",
        "correct": false,
        "feedback": "Chose \\(4t − 6\\). Multiplied only the \\(2\\) and left \\(4t\\) as it stood; the \\(3\\) multiplies \\(4t\\) as well, giving \\(12t\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(12t − 2\\)",
        "correct": false,
        "feedback": "Chose \\(12t − 2\\). Multiplied \\(4t\\) by \\(3\\) and copied the \\(2\\) unchanged, so the second term was never multiplied.",
        "misconceptionId": "G6-SOLVEORDER:r2-B"
      },
      {
        "text": "\\(6 − 12t\\)",
        "correct": false,
        "feedback": "Chose \\(6 − 12t\\). Wrote the difference the other way round, taking \\(12t\\) from \\(6\\); the bracket takes \\(2\\) away from \\(4t\\), so the letter term comes first.",
        "misconceptionId": "G6-PERIMEXPR:r2-C"
      },
      {
        "text": "\\(12t − 6\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 4t = 12t\\) and \\(3 × 2 = 6\\), with the \\(2\\) taken away, so the answer is \\(12t − 6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding \\(4(2y − 3)\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r2-A",
        "description": "Chose \\(4t − 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(2\\) and left \\(4t\\) as it stood; the \\(3\\) multiplies \\(4t\\) as well, giving \\(12t\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:r2-B",
        "description": "Chose \\(12t − 2\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied \\(4t\\) by \\(3\\) and copied the \\(2\\) unchanged, so the second term was never multiplied.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:r2-C",
        "description": "Chose \\(6 − 12t\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Wrote the difference the other way round, taking \\(12t\\) from \\(6\\); the bracket takes \\(2\\) away from \\(4t\\), so the letter term comes first.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Is \\(p + 6\\) right for \\(6\\) pencils given to each of \\(p\\) students, and why?",
    "options": [
      {
        "text": "No, because it should be \\(\\frac{6}{p}\\), the pencils shared out",
        "correct": false,
        "feedback": "Chose No, because it should be \\(\\frac{6}{p}\\), the pencils shared out. Divided \\(6\\) by \\(p\\), sharing six pencils among everyone; each student gets \\(6\\), so the total grows with \\(p\\).",
        "misconceptionId": "G6-DIVLINE:r3-A"
      },
      {
        "text": "Yes, because adding joins the \\(6\\) pencils to the \\(p\\) students",
        "correct": false,
        "feedback": "Chose Yes, because adding joins the \\(6\\) pencils to the \\(p\\) students. Added \\(6\\) to \\(p\\), which counts one group of pencils only; at \\(p = 4\\) the teacher gives \\(24\\) pencils, not \\(10\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "No, because 'each' repeats the \\(6\\) \\(p\\) times, so it should be \\(6p\\)",
        "correct": true,
        "feedback": "Correct. Each of \\(p\\) students gets \\(6\\) pencils, so the total is \\(6\\) taken \\(p\\) times, \\(6p\\)."
      },
      {
        "text": "Yes, because \\(p + 6\\) and \\(6p\\) mean the same once \\(p\\) is known",
        "correct": false,
        "feedback": "Chose Yes, because \\(p + 6\\) and \\(6p\\) mean the same once \\(p\\) is known. Claimed the two agree; at \\(p = 4\\) they give \\(10\\) and \\(24\\), so they do not.",
        "misconceptionId": "G6-TESTVALUE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging an expression built from a comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:r3-A",
        "description": "Chose No, because it should be \\(\\frac{6}{p}\\), the pencils shared out",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(6\\) by \\(p\\), sharing six pencils among everyone; each student gets \\(6\\), so the total grows with \\(p\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose Yes, because adding joins the \\(6\\) pencils to the \\(p\\) students",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(6\\) to \\(p\\), which counts one group of pencils only; at \\(p = 4\\) the teacher gives \\(24\\) pencils, not \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-TESTVALUE:r3-D",
        "description": "Chose Yes, because \\(p + 6\\) and \\(6p\\) mean the same once \\(p\\) is known",
        "rootCause": "Expressions Called Equal Without Testing a Value — Claimed the two agree; at \\(p = 4\\) they give \\(10\\) and \\(24\\), so they do not.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(15 + 5x = 5\\).",
    "options": [
      {
        "text": "\\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. \\(5 − 15 = −10\\) and \\(−10 ÷ 5 = −2\\); check \\(15 + 5 × (−2) = 5\\)."
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). Added \\(15\\) to \\(5\\) instead of subtracting it, then divided: \\(20 ÷ 5 = 4\\), and \\(15 + 5 × 4\\) is \\(35\\).",
        "misconceptionId": "G6-OPSWAP:r4-B"
      },
      {
        "text": "\\(x = −15\\)",
        "correct": false,
        "feedback": "Chose \\(x = −15\\). Subtracted the coefficient instead of dividing by it: \\(5 − 15 = −10\\) and \\(−10 − 5 = −15\\), and \\(15 + 5 × (−15)\\) is \\(−60\\).",
        "misconceptionId": "G6-OPSWAP:r4-C"
      },
      {
        "text": "\\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\). Gave the value of the whole side as the value of \\(x\\); \\(15 + 5 × 5\\) is \\(40\\), which is not \\(5\\).",
        "misconceptionId": "G6-TESTVALUE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a two-step equation with a negative root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r4-B",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(15\\) to \\(5\\) instead of subtracting it, then divided: \\(20 ÷ 5 = 4\\), and \\(15 + 5 × 4\\) is \\(35\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-C",
        "description": "Chose \\(x = −15\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the coefficient instead of dividing by it: \\(5 − 15 = −10\\) and \\(−10 − 5 = −15\\), and \\(15 + 5 × (−15)\\) is \\(−60\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-TESTVALUE:r4-D",
        "description": "Chose \\(x = 5\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Gave the value of the whole side as the value of \\(x\\); \\(15 + 5 × 5\\) is \\(40\\), which is not \\(5\\).",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(a = −6\\). What is the value of \\(\\frac{a}{2} − 8\\)?",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Added \\(2\\) to the value instead of dividing it, so \\(−6 + 2 = −4\\), then \\(−4 − 8 = −12\\); a/\\(2\\) means a divided by \\(2\\), so the value is \\(−3 − 8 = −11\\).",
        "misconceptionId": "G6-OPSWAP:r5-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": true,
        "feedback": "Correct. a/\\(2\\) at \\(a = −6\\) is \\(−6 ÷ 2 = −3\\), and \\(−3 − 8 = −11\\)."
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). Multiplied by \\(2\\) instead of dividing, \\(2 × (−6) = −12\\), then \\(−12 − 8 = −20\\); a/\\(2\\) means a divided by \\(2\\), so the value is \\(−3 − 8 = −11\\).",
        "misconceptionId": "G6-OPSWAP:r5-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Added the \\(8\\) instead of subtracting it, \\(−3 + 8 = 5\\); the expression takes \\(8\\) away, so the value is \\(−3 − 8 = −11\\).",
        "misconceptionId": "G6-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value of \\(2a + 8\\) at a negative a.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r5-A",
        "description": "Chose \\(−12\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) to the value instead of dividing it, so \\(−6 + 2 = −4\\), then \\(−4 − 8 = −12\\); a/\\(2\\) means a divided by \\(2\\), so the value is \\(−3 − 8 = −11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-C",
        "description": "Chose \\(−20\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(2\\) instead of dividing, \\(2 × (−6) = −12\\), then \\(−12 − 8 = −20\\); a/\\(2\\) means a divided by \\(2\\), so the value is \\(−3 − 8 = −11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(8\\) instead of subtracting it, \\(−3 + 8 = 5\\); the expression takes \\(8\\) away, so the value is \\(−3 − 8 = −11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Four times a number \\(n\\), then \\(2\\) more, gives \\(38\\). Find \\(n\\).",
    "options": [
      {
        "text": "\\(n = 9\\)",
        "correct": true,
        "feedback": "Correct. The number satisfies \\(4n + 2 = 38\\), so \\(4n = 38 − 2 = 36\\) and \\(n = 36 ÷ 4 = 9\\)."
      },
      {
        "text": "\\(n = 40\\)",
        "correct": false,
        "feedback": "Chose \\(n = 40\\). Added the \\(2\\) to the total instead of taking it off, and never divided, so \\(38 + 2 = 40\\); the right working is \\(38 − 2 = 36\\), then \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G6-SOLVEEND:r6-B"
      },
      {
        "text": "\\(n = 17\\)",
        "correct": false,
        "feedback": "Chose \\(n = 17\\). Swapped the \\(4\\) and the \\(2\\), so \\(38 − 4 = 34\\) and \\(34 ÷ 2 = 17\\); the \\(4\\) multiplies the number and the \\(2\\) is added on.",
        "misconceptionId": "G6-SWAP:r6-C"
      },
      {
        "text": "\\(n = 36\\)",
        "correct": false,
        "feedback": "Chose \\(n = 36\\). Subtracted the \\(2\\) and never divided by the \\(4\\), so \\(38 − 2 = 36\\); dividing gives \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G6-SOLVEEND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a total with a booking fee.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:r6-B",
        "description": "Chose \\(n = 40\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added the \\(2\\) to the total instead of taking it off, and never divided, so \\(38 + 2 = 40\\); the right working is \\(38 − 2 = 36\\), then \\(36 ÷ 4 = 9\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-SWAP:r6-C",
        "description": "Chose \\(n = 17\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(4\\) and the \\(2\\), so \\(38 − 4 = 34\\) and \\(34 ÷ 2 = 17\\); the \\(4\\) multiplies the number and the \\(2\\) is added on.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SOLVEEND:r6-D",
        "description": "Chose \\(n = 36\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted the \\(2\\) and never divided by the \\(4\\), so \\(38 − 2 = 36\\); dividing gives \\(36 ÷ 4 = 9\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which repeated addition means the same as \\(4y\\)?",
    "options": [
      {
        "text": "\\(y + y + y\\)",
        "correct": false,
        "feedback": "Chose \\(y + y + y\\). Wrote only three ys, one short of the four that \\(4y\\) means; \\(4y\\) is \\(4\\) lots of \\(y\\).",
        "misconceptionId": "G6-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(4 + 4 + 4 + 4\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 4 + 4 + 4\\). Replaced the letter with the numeral \\(4\\) and added that number four times; the quantity added four times is \\(y\\).",
        "misconceptionId": "G6-WRONGOP:r7-B"
      },
      {
        "text": "\\(y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y + 4\\). Added the \\(4\\) to the letter instead of taking it as how many ys there are; \\(4y\\) is \\(4\\) lots of \\(y\\).",
        "misconceptionId": "G6-WRONGOP:r7-C"
      },
      {
        "text": "\\(y + y + y + y\\)",
        "correct": true,
        "feedback": "Correct. \\(4y\\) is \\(4\\) lots of \\(y\\), and \\(4\\) lots of \\(y\\) written as an addition is \\(y + y + y + y\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing repeated addition with a coefficient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r7-A",
        "description": "Chose \\(y + y + y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote only three ys, one short of the four that \\(4y\\) means; \\(4y\\) is \\(4\\) lots of \\(y\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-B",
        "description": "Chose \\(4 + 4 + 4 + 4\\)",
        "rootCause": "Wrong Operation Substituted — Replaced the letter with the numeral \\(4\\) and added that number four times; the quantity added four times is \\(y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-C",
        "description": "Chose \\(y + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) to the letter instead of taking it as how many ys there are; \\(4y\\) is \\(4\\) lots of \\(y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "What is the sum of \\(5p − 2\\) and \\(3p + 6\\)?",
    "options": [
      {
        "text": "\\(8p + 8\\)",
        "correct": false,
        "feedback": "Chose \\(8p + 8\\). Added the \\(2\\) instead of taking it away, \\(2 + 6 = 8\\); the first expression ends in − \\(2\\), so the constants give \\(6 − 2 = 4\\).",
        "misconceptionId": "G6-OPSWAP:r8-A"
      },
      {
        "text": "\\(4p + 8\\)",
        "correct": false,
        "feedback": "Chose \\(4p + 8\\). Wrote the count of \\(p\\) and the constant the wrong way round; \\(8\\) counts the \\(p\\) terms and \\(4\\) is the constant.",
        "misconceptionId": "G6-PERIMEXPR:r8-B"
      },
      {
        "text": "\\(8p + 4\\)",
        "correct": true,
        "feedback": "Correct. \\(5p + 3p = 8p\\) and − \\(2 + 6 = 4\\), so the sum is \\(8p + 4\\)."
      },
      {
        "text": "\\(2p + 4\\)",
        "correct": false,
        "feedback": "Chose \\(2p + 4\\). Subtracted the \\(p\\) terms, \\(5 − 3 = 2\\), although the question asks for their sum, which is \\(5 + 3 = 8\\).",
        "misconceptionId": "G6-WRONGQ:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding \\(2x + 3\\) and \\(4x − 1\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r8-A",
        "description": "Chose \\(8p + 8\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) instead of taking it away, \\(2 + 6 = 8\\); the first expression ends in − \\(2\\), so the constants give \\(6 − 2 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:r8-B",
        "description": "Chose \\(4p + 8\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Wrote the count of \\(p\\) and the constant the wrong way round; \\(8\\) counts the \\(p\\) terms and \\(4\\) is the constant.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-WRONGQ:r8-D",
        "description": "Chose \\(2p + 4\\)",
        "rootCause": "Wrong Value Reported — Subtracted the \\(p\\) terms, \\(5 − 3 = 2\\), although the question asks for their sum, which is \\(5 + 3 = 8\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A rectangle is l cm by b cm; which formula gives its area A?",
    "options": [
      {
        "text": "\\(A = l + b\\)",
        "correct": false,
        "feedback": "Chose \\(A = l + b\\). Added the two sides; that total is a length in cm, while an area needs the sides multiplied.",
        "misconceptionId": "G6-OTHER:r9-A"
      },
      {
        "text": "\\(A = 2(l + b)\\)",
        "correct": false,
        "feedback": "Chose \\(A = 2(l + b)\\). Added the sides and doubled, which is the distance round the rectangle; at \\(6\\) cm by \\(5\\) cm that gives \\(22\\) cm, not the area.",
        "misconceptionId": "G6-ROUND:r9-B"
      },
      {
        "text": "\\(A = l\\)/b",
        "correct": false,
        "feedback": "Chose \\(A = l\\)/b. Divided one side by the other; dividing compares the two lengths instead of covering the rectangle.",
        "misconceptionId": "G6-DIVLINE:r9-C"
      },
      {
        "text": "A = lb",
        "correct": true,
        "feedback": "Correct. A rectangle \\(6\\) cm by \\(5\\) cm holds \\(30\\) squares, so in general A = lb, measured in square cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the perimeter of a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r9-A",
        "description": "Chose \\(A = l + b\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two sides; that total is a length in cm, while an area needs the sides multiplied.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ROUND:r9-B",
        "description": "Chose \\(A = 2(l + b)\\)",
        "rootCause": "Rounding or Significant Figures Error — Added the sides and doubled, which is the distance round the rectangle; at \\(6\\) cm by \\(5\\) cm that gives \\(22\\) cm, not the area.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-DIVLINE:r9-C",
        "description": "Chose \\(A = l\\)/b",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided one side by the other; dividing compares the two lengths instead of covering the rectangle.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which value makes \\(y ≤ −6\\) true?",
    "options": [
      {
        "text": "\\(y = −3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3\\). Compared \\(3\\) with \\(6\\) and took \\(−3\\) as the smaller number; among negatives the smaller digits mean the larger number, so \\(−3\\) lies above \\(−6\\).",
        "misconceptionId": "G6-SIGN:r10-A"
      },
      {
        "text": "\\(y = 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6\\). Dropped the minus signs and met the bound itself, \\(6\\); the bound is \\(−6\\), and \\(6\\) lies far above it.",
        "misconceptionId": "G6-SIGN:r10-B"
      },
      {
        "text": "\\(y = −9\\)",
        "correct": true,
        "feedback": "Correct. \\(−9\\) lies below \\(−6\\), and \\(≤\\) asks for a value at or below the bound."
      },
      {
        "text": "\\(y = 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = 12\\). Dropped the minus sign and read \\(≤\\) as \\(≥\\) on the digits, so \\(12 ≥ 6\\); \\(12\\) lies above \\(−6\\), not at or below it.",
        "misconceptionId": "G6-INEQUALITY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a bound with a negative value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r10-A",
        "description": "Chose \\(y = −3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Compared \\(3\\) with \\(6\\) and took \\(−3\\) as the smaller number; among negatives the smaller digits mean the larger number, so \\(−3\\) lies above \\(−6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:r10-B",
        "description": "Chose \\(y = 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus signs and met the bound itself, \\(6\\); the bound is \\(−6\\), and \\(6\\) lies far above it.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INEQUALITY:r10-D",
        "description": "Chose \\(y = 12\\)",
        "rootCause": "Inequality Direction Reversed — Dropped the minus sign and read \\(≤\\) as \\(≥\\) on the digits, so \\(12 ≥ 6\\); \\(12\\) lies above \\(−6\\), not at or below it.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(m = 6\\) and \\(n = −2\\). Find the value of \\(5m − 2n\\).",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Dropped the minus sign on \\(n\\) and worked \\(2 × 2 = 4\\), then \\(30 − 4 = 26\\); \\(2n\\) is \\(−4\\) here, and taking away \\(−4\\) adds \\(4\\), giving \\(34\\).",
        "misconceptionId": "G6-SIGN:r11-A"
      },
      {
        "text": "\\(34\\)",
        "correct": true,
        "feedback": "Correct. 5m is \\(5 × 6 = 30\\) and \\(2n\\) is \\(2 × (−2) = −4\\), so \\(30 − (−4) = 30 + 4 = 34\\)."
      },
      {
        "text": "\\(−22\\)",
        "correct": false,
        "feedback": "Chose \\(−22\\). Swapped the two values, working \\(5 × (−2) = −10\\) and \\(2 × 6 = 12\\) to get \\(−22\\); m is \\(6\\) and \\(n\\) is \\(−2\\), so it is \\(30 − (−4) = 34\\).",
        "misconceptionId": "G6-SWAP:r11-C"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Left the coefficient \\(2\\) out and worked \\(30 − (−2) = 32\\); the term is \\(2n\\), which is \\(−4\\), so the value is \\(30 + 4 = 34\\).",
        "misconceptionId": "G6-CONSTDROP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value of \\(2a + 3b\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r11-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(n\\) and worked \\(2 × 2 = 4\\), then \\(30 − 4 = 26\\); \\(2n\\) is \\(−4\\) here, and taking away \\(−4\\) adds \\(4\\), giving \\(34\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SWAP:r11-C",
        "description": "Chose \\(−22\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two values, working \\(5 × (−2) = −10\\) and \\(2 × 6 = 12\\) to get \\(−22\\); m is \\(6\\) and \\(n\\) is \\(−2\\), so it is \\(30 − (−4) = 34\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r11-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Constant Term Left Out of the Answer — Left the coefficient \\(2\\) out and worked \\(30 − (−2) = 32\\); the term is \\(2n\\), which is \\(−4\\), so the value is \\(30 + 4 = 34\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Does \\(2(x + 4) = 2x + 4\\) hold for every \\(x\\), and why?",
    "options": [
      {
        "text": "No; the sides differ when \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(2x + 8\\), not \\(2x + 4\\), so at \\(x = 3\\) the sides are \\(2 × 7 = 14\\) and \\(6 + 4 = 10\\)."
      },
      {
        "text": "No; the sides agree only when \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(x = 4\\). Took the printed \\(4\\) as the value of \\(x\\); at \\(x = 4\\) the sides are \\(16\\) and \\(12\\), which differ.",
        "misconceptionId": "G6-TESTVALUE:r12-B"
      },
      {
        "text": "Yes; the \\(2\\) multiplies only the \\(x\\)",
        "correct": false,
        "feedback": "Chose Yes; the \\(2\\) multiplies only the \\(x\\). Multiplied the \\(x\\) by \\(2\\) and left the \\(4\\) alone, which is the very slip the right side makes; the bracket gives \\(2x + 8\\), and at \\(x = 3\\) the sides are \\(14\\) and \\(10\\).",
        "misconceptionId": "G6-CONSTDROP:r12-C"
      },
      {
        "text": "No; the sides agree only when \\(x = 2\\)",
        "correct": false,
        "feedback": "Chose No; the sides agree only when \\(x = 2\\). Took the multiplier \\(2\\) as the value of \\(x\\); at \\(x = 2\\) the sides are \\(12\\) and \\(8\\), which differ.",
        "misconceptionId": "G6-TESTVALUE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether a bracket claim holds for every \\(n\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TESTVALUE:r12-B",
        "description": "Chose No; the sides agree only when \\(x = 4\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Took the printed \\(4\\) as the value of \\(x\\); at \\(x = 4\\) the sides are \\(16\\) and \\(12\\), which differ.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r12-C",
        "description": "Chose Yes; the \\(2\\) multiplies only the \\(x\\)",
        "rootCause": "Constant Term Left Out of the Answer — Multiplied the \\(x\\) by \\(2\\) and left the \\(4\\) alone, which is the very slip the right side makes; the bracket gives \\(2x + 8\\), and at \\(x = 3\\) the sides are \\(14\\) and \\(10\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-TESTVALUE:r12-D",
        "description": "Chose No; the sides agree only when \\(x = 2\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Took the multiplier \\(2\\) as the value of \\(x\\); at \\(x = 2\\) the sides are \\(12\\) and \\(8\\), which differ.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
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
  title: "Algebraic Expressions and Equations — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Letters, terms and notation, building expressions and formulae from words, substituting into formulae, collecting like terms and expanding brackets, equations and inequalities, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with bigger numbers and more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
