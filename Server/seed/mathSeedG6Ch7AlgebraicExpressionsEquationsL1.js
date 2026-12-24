// Algebraic Expressions and Equations — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-algebraic-expressions-equations-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch7AlgebraicExpressionsEquationsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-7-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 1;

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
    "question": "In \\(3n\\), the letter \\(n\\) can be what?",
    "options": [
      {
        "text": "only the number \\(1\\)",
        "correct": false,
        "feedback": "Chose only the number \\(1\\). Fixed the letter at \\(1\\) because one letter looks like one thing; a letter is not fixed, it may hold \\(1\\); \\(7\\) or \\(40\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-A"
      },
      {
        "text": "a word or an object",
        "correct": false,
        "feedback": "Chose a word or an object. Read the letter as the name of a thing rather than as a number; letters in expressions always hold numbers.",
        "misconceptionId": "G6-WRONGQ:w1-B"
      },
      {
        "text": "any number",
        "correct": true,
        "feedback": "Correct. A letter in an expression holds a number, and \\(n\\) may hold \\(1\\); \\(7\\); \\(40\\) or any other number."
      },
      {
        "text": "only the number \\(3\\)",
        "correct": false,
        "feedback": "Chose only the number \\(3\\). Copied the numeral written in front and made the letter equal it; the \\(3\\) and the letter are different parts, so \\(n\\) is still free.",
        "misconceptionId": "G6-SOLVEORDER:w1-D"
      }
    ],
    "retryHint": "Ask yourself how many different numbers that letter could hold.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w1-A",
        "description": "Chose only the number \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Fixed the letter at \\(1\\) because one letter looks like one thing; a letter is not fixed, it may hold \\(1\\); \\(7\\) or \\(40\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGQ:w1-B",
        "description": "Chose a word or an object",
        "rootCause": "Wrong Value Reported — Read the letter as the name of a thing rather than as a number; letters in expressions always hold numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:w1-D",
        "description": "Chose only the number \\(3\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the numeral written in front and made the letter equal it; the \\(3\\) and the letter are different parts, so \\(n\\) is still free.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which expression is the same as \\(n + n + n\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted the three lots and then left the letter out; what is counted is lots of \\(n\\), so the letter stays, giving \\(3n\\).",
        "misconceptionId": "G6-CONSTDROP:w2-A"
      },
      {
        "text": "\\(3n\\)",
        "correct": true,
        "feedback": "Correct. Three lots of \\(n\\) is \\(3n\\), so \\(n + n + n = 3n\\); testing \\(n = 2\\) gives \\(2 + 2 + 2 = 6\\) and \\(3n = 6\\)."
      },
      {
        "text": "\\(3 + n\\)",
        "correct": false,
        "feedback": "Chose \\(3 + n\\). Added three to one \\(n\\) instead of counting three lots of it; with \\(n = 2\\) that gives \\(5\\), while \\(n + n + n\\) gives \\(6\\).",
        "misconceptionId": "G6-WRONGOP:w2-C"
      },
      {
        "text": "\\(2n\\)",
        "correct": false,
        "feedback": "Chose \\(2n\\). Counted the two plus signs instead of the three letters; there are three lots of \\(n\\), so the answer is \\(3n\\).",
        "misconceptionId": "G6-SIGN:w2-D"
      }
    ],
    "retryHint": "Count how many times the letter is written, then put that count in front of it.",
    "backward": "6Ps5, a letter standing for a number, from earlier years, extended here beyond stating a rule to counting lots of the same letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:w2-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Constant Term Left Out of the Answer — Counted the three lots and then left the letter out; what is counted is lots of \\(n\\), so the letter stays, giving \\(3n\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-WRONGOP:w2-C",
        "description": "Chose \\(3 + n\\)",
        "rootCause": "Wrong Operation Substituted — Added three to one \\(n\\) instead of counting three lots of it; with \\(n = 2\\) that gives \\(5\\), while \\(n + n + n\\) gives \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:w2-D",
        "description": "Chose \\(2n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Counted the two plus signs instead of the three letters; there are three lots of \\(n\\), so the answer is \\(3n\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "In \\(\\frac{n}{4}\\), what does the line do to \\(n\\)?",
    "options": [
      {
        "text": "Share \\(n\\) between \\(4\\)",
        "correct": true,
        "feedback": "Correct. The line divides, so \\(\\frac{n}{4}\\) shares \\(n\\) into \\(4\\) equal parts."
      },
      {
        "text": "Multiply \\(n\\) by \\(4\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(n\\) by \\(4\\). Multiplied where the line divides; four lots of \\(n\\) is written \\(4n\\), with no line in it.",
        "misconceptionId": "G6-WRONGOP:w3-B"
      },
      {
        "text": "Add \\(4\\) to \\(n\\)",
        "correct": false,
        "feedback": "Chose Add \\(4\\) to \\(n\\). Added where the line divides; adding \\(4\\) to \\(n\\) is written \\(n + 4\\), with a plus sign.",
        "misconceptionId": "G6-SIGN:w3-C"
      },
      {
        "text": "Take \\(4\\) away from \\(n\\)",
        "correct": false,
        "feedback": "Chose Take \\(4\\) away from \\(n\\). Subtracted where the line divides; taking \\(4\\) away is written \\(n − 4\\), with a minus sign.",
        "misconceptionId": "G6-SIGN:w3-D"
      }
    ],
    "retryHint": "Look at what the line between the letter and the number does.",
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a letter standing for a number, extended here beyond stating a rule to reading a term over a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w3-B",
        "description": "Chose Multiply \\(n\\) by \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied where the line divides; four lots of \\(n\\) is written \\(4n\\), with no line in it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:w3-C",
        "description": "Chose Add \\(4\\) to \\(n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added where the line divides; adding \\(4\\) to \\(n\\) is written \\(n + 4\\), with a plus sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:w3-D",
        "description": "Chose Take \\(4\\) away from \\(n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted where the line divides; taking \\(4\\) away is written \\(n − 4\\), with a minus sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which number sentence is true?",
    "options": [
      {
        "text": "\\(12 − 5 = 17\\)",
        "correct": false,
        "feedback": "Chose \\(12 − 5 = 17\\). Added the two numbers where the sign says subtract: \\(12 + 5 = 17\\), but \\(12 − 5 = 7\\).",
        "misconceptionId": "G6-SIGN:w4-A"
      },
      {
        "text": "\\(7 + 5 = 35\\)",
        "correct": false,
        "feedback": "Chose \\(7 + 5 = 35\\). Multiplied the two numbers instead of adding them: \\(7 × 5 = 35\\), but \\(7 + 5 = 12\\).",
        "misconceptionId": "G6-OPSWAP:w4-B"
      },
      {
        "text": "\\(12 − 7 = 6\\)",
        "correct": false,
        "feedback": "Chose \\(12 − 7 = 6\\). Counted the numbers from \\(7\\) to \\(12\\) inclusive, which is \\(6\\) numbers; the difference is \\(12 − 7 = 5\\).",
        "misconceptionId": "G6-COUNT:w4-C"
      },
      {
        "text": "\\(7 + 5 = 12\\)",
        "correct": true,
        "feedback": "Correct. Both sides have the value \\(12\\), because \\(7 + 5 = 12\\)."
      }
    ],
    "retryHint": "Do the calculation in each option before you choose.",
    "backward": "No Stage 6 source — a statement of equality and its two sides are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w4-A",
        "description": "Chose \\(12 − 5 = 17\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the two numbers where the sign says subtract: \\(12 + 5 = 17\\), but \\(12 − 5 = 7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:w4-B",
        "description": "Chose \\(7 + 5 = 35\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two numbers instead of adding them: \\(7 × 5 = 35\\), but \\(7 + 5 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:w4-C",
        "description": "Chose \\(12 − 7 = 6\\)",
        "rootCause": "Counting Off-By-One — Counted the numbers from \\(7\\) to \\(12\\) inclusive, which is \\(6\\) numbers; the difference is \\(12 − 7 = 5\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "P = \\(3n\\) gives perimeter in cm. Find P when \\(n = 9\\).",
    "options": [
      {
        "text": "P = \\(12\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(12\\) cm. Added the \\(3\\) to the value instead of multiplying, \\(3 + 9 = 12\\); \\(3n\\) means \\(3\\) multiplied by \\(n\\), so P = \\(27\\) cm.",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "P = \\(27\\) cm",
        "correct": true,
        "feedback": "Correct. \\(3n\\) means \\(3\\) multiplied by \\(n\\), so with \\(n = 9\\) the perimeter is \\(3 × 9 = 27\\) cm."
      },
      {
        "text": "P = \\(39\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(39\\) cm. Wrote the two numerals side by side instead of multiplying them; \\(3 × 9 = 27\\), so P = \\(27\\) cm.",
        "misconceptionId": "G6-OPSWAP:w5-C"
      },
      {
        "text": "P = \\(9\\) cm",
        "correct": false,
        "feedback": "Chose P = \\(9\\) cm. Handed the value of \\(n\\) back as the perimeter without using the \\(3\\); multiplying first gives \\(3 × 9 = 27\\) cm.",
        "misconceptionId": "G6-PERIMEXPR:w5-D"
      }
    ],
    "retryHint": "Read \\(3n\\) as \"\\(3\\) lots of \\(n\\)\", then work out how many centimetres that many lots make.",
    "backward": "New in this chapter; no Stage 6 source covers putting a number into a formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose P = \\(12\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) to the value instead of multiplying, \\(3 + 9 = 12\\); \\(3n\\) means \\(3\\) multiplied by \\(n\\), so P = \\(27\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w5-C",
        "description": "Chose P = \\(39\\) cm",
        "rootCause": "Wrong Operation Substituted — Wrote the two numerals side by side instead of multiplying them; \\(3 × 9 = 27\\), so P = \\(27\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:w5-D",
        "description": "Chose P = \\(9\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Handed the value of \\(n\\) back as the perimeter without using the \\(3\\); multiplying first gives \\(3 × 9 = 27\\) cm.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find both sides of \\(n + n = 2n\\) when \\(n = 4\\).",
    "options": [
      {
        "text": "\\(16\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(16\\) and \\(8\\). Multiplied the two \\(n\\)'s on the left instead of adding them, so \\(4 × 4 = 16\\); adding gives \\(4 + 4 = 8\\).",
        "misconceptionId": "G6-OPSWAP:w6-A"
      },
      {
        "text": "\\(8\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(6\\). Added the \\(2\\) to the \\(4\\) on the right instead of multiplying, so \\(4 + 2 = 6\\); \\(2n\\) means \\(2 × 4 = 8\\).",
        "misconceptionId": "G6-OPSWAP:w6-B"
      },
      {
        "text": "\\(8\\) and \\(8\\)",
        "correct": true,
        "feedback": "Correct. The left side is \\(4 + 4 = 8\\) and the right side is \\(2 × 4 = 8\\), so both sides give \\(8\\)."
      },
      {
        "text": "\\(4\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(8\\). Counted only one \\(n\\) on the left, so it gave \\(4\\); both \\(n\\)'s count, and \\(4 + 4 = 8\\).",
        "misconceptionId": "G6-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Put \\(4\\) in place of each \\(n\\), then work each side out on its own.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w6-A",
        "description": "Chose \\(16\\) and \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two \\(n\\)'s on the left instead of adding them, so \\(4 × 4 = 16\\); adding gives \\(4 + 4 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-B",
        "description": "Chose \\(8\\) and \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) to the \\(4\\) on the right instead of multiplying, so \\(4 + 2 = 6\\); \\(2n\\) means \\(2 × 4 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARTIAL:w6-D",
        "description": "Chose \\(4\\) and \\(8\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted only one \\(n\\) on the left, so it gave \\(4\\); both \\(n\\)'s count, and \\(4 + 4 = 8\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "In \\(7a + 4 − b\\), which symbols are letters?",
    "options": [
      {
        "text": "\\(7\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(4\\). Picked the numerals instead of the letters; \\(7\\) and \\(4\\) are numbers, while a and b are the letters here.",
        "misconceptionId": "G6-WRONGOP:w7-A"
      },
      {
        "text": "+ and −",
        "correct": false,
        "feedback": "Chose + and −. Picked the operation signs instead of the letters; a sign joins the parts and is neither letter nor number.",
        "misconceptionId": "G6-SIGN:w7-B"
      },
      {
        "text": "a; b and \\(4\\)",
        "correct": false,
        "feedback": "Chose a; b and \\(4\\). Counted the \\(4\\) as a letter because it stands alone with no letter beside it; a numeral is a number, never a letter.",
        "misconceptionId": "G6-COUNT:w7-C"
      },
      {
        "text": "a and b",
        "correct": true,
        "feedback": "Correct. a and b are letters holding numbers; \\(7\\) and \\(4\\) are numbers and + and − are signs."
      }
    ],
    "retryHint": "Take each symbol in turn and say whether it is a letter.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond that to naming the letters in an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w7-A",
        "description": "Chose \\(7\\) and \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Picked the numerals instead of the letters; \\(7\\) and \\(4\\) are numbers, while a and b are the letters here.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:w7-B",
        "description": "Chose + and −",
        "rootCause": "Sign Error (Negative Numbers) — Picked the operation signs instead of the letters; a sign joins the parts and is neither letter nor number.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-COUNT:w7-C",
        "description": "Chose a; b and \\(4\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) as a letter because it stands alone with no letter beside it; a numeral is a number, never a letter.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which term is like 4s?",
    "options": [
      {
        "text": "9s",
        "correct": true,
        "feedback": "Correct. Like terms carry the same letter, and 9s carries s just as 4s does."
      },
      {
        "text": "\\(4t\\)",
        "correct": false,
        "feedback": "Chose \\(4t\\). Matched the number \\(4\\) instead of the letter; t is a different letter from s, so \\(4t\\) is not like 4s.",
        "misconceptionId": "G6-WRONGOP:w8-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took the number on its own as the match, but a term with no letter cannot be like a term carrying s.",
        "misconceptionId": "G6-PARTIAL:w8-C"
      },
      {
        "text": "t",
        "correct": false,
        "feedback": "Chose t. Looked for a letter standing alone, treating any single letter as a match; the letter has to be s, so 9s is the like term.",
        "misconceptionId": "G6-LIKETERMS:w8-D"
      }
    ],
    "retryHint": "Cover the numbers and compare only the letters.",
    "backward": "6Ps5, a letter standing for a number, from earlier years, extended here beyond stating a rule to matching terms by their letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-B",
        "description": "Chose \\(4t\\)",
        "rootCause": "Wrong Operation Substituted — Matched the number \\(4\\) instead of the letter; t is a different letter from s, so \\(4t\\) is not like 4s.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARTIAL:w8-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Took the number on its own as the match, but a term with no letter cannot be like a term carrying s.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-LIKETERMS:w8-D",
        "description": "Chose t",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Looked for a letter standing alone, treating any single letter as a match; the letter has to be s, so 9s is the like term.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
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
    "question": "What does \\(3n\\) mean?",
    "options": [
      {
        "text": "\\(3\\) added to the number \\(n\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) added to the number \\(n\\). Added the \\(3\\) to the letter because the two are written side by side; side by side means multiply, so \\(3n\\) is \\(3\\) times \\(n\\).",
        "misconceptionId": "G6-NOTATION:d1-A"
      },
      {
        "text": "\\(3\\) times the number \\(n\\)",
        "correct": true,
        "feedback": "Correct. A numeral written in front of a letter multiplies it, so \\(3n\\) is \\(3\\) times \\(n\\)."
      },
      {
        "text": "the number \\(n\\) with a \\(3\\) written after it",
        "correct": false,
        "feedback": "Chose the number \\(n\\) with a \\(3\\) written after it. Read \\(3n\\) as two digits pushed together, as in a numeral of two digits; the \\(3\\) multiplies the letter instead.",
        "misconceptionId": "G6-WRONGOP:d1-C"
      },
      {
        "text": "\\(3\\) divided by the number \\(n\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) divided by the number \\(n\\). Divided \\(3\\) by the letter instead of multiplying by it; \\(3n\\) is \\(3\\) times \\(n\\).",
        "misconceptionId": "G6-OPSWAP:d1-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond stating a rule to reading a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NOTATION:d1-A",
        "description": "Chose \\(3\\) added to the number \\(n\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added the \\(3\\) to the letter because the two are written side by side; side by side means multiply, so \\(3n\\) is \\(3\\) times \\(n\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-WRONGOP:d1-C",
        "description": "Chose the number \\(n\\) with a \\(3\\) written after it",
        "rootCause": "Wrong Operation Substituted — Read \\(3n\\) as two digits pushed together, as in a numeral of two digits; the \\(3\\) multiplies the letter instead.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d1-D",
        "description": "Chose \\(3\\) divided by the number \\(n\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(3\\) by the letter instead of multiplying by it; \\(3n\\) is \\(3\\) times \\(n\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(4a + 3a − 2a\\).",
    "options": [
      {
        "text": "\\(9a\\)",
        "correct": false,
        "feedback": "Chose \\(9a\\). Added all three numbers, \\(4 + 3 + 2 = 9\\), reading the minus sign as a plus; the last term is taken away, so it is \\(4 + 3 − 2 = 5\\).",
        "misconceptionId": "G6-SIGN:d2-A"
      },
      {
        "text": "\\(10a\\)",
        "correct": false,
        "feedback": "Chose \\(10a\\). Multiplied the first two numbers, \\(4 × 3 = 12\\), then subtracted \\(2\\); like terms are counted, not multiplied, so \\(4 + 3 − 2 = 5\\).",
        "misconceptionId": "G6-LIKETERMS:d2-B"
      },
      {
        "text": "\\(7a\\)",
        "correct": false,
        "feedback": "Chose \\(7a\\). Stopped after \\(4 + 3 = 7\\) and left the − \\(2a\\) out of the collection; every term must be used, so the answer is \\(5a\\).",
        "misconceptionId": "G6-PARTIAL:d2-C"
      },
      {
        "text": "\\(5a\\)",
        "correct": true,
        "feedback": "Correct. All three terms carry a, so \\(4 + 3 − 2 = 5\\) lots of a, giving \\(5a\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d2-A",
        "description": "Chose \\(9a\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added all three numbers, \\(4 + 3 + 2 = 9\\), reading the minus sign as a plus; the last term is taken away, so it is \\(4 + 3 − 2 = 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-LIKETERMS:d2-B",
        "description": "Chose \\(10a\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Multiplied the first two numbers, \\(4 × 3 = 12\\), then subtracted \\(2\\); like terms are counted, not multiplied, so \\(4 + 3 − 2 = 5\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G6-PARTIAL:d2-C",
        "description": "Chose \\(7a\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Stopped after \\(4 + 3 = 7\\) and left the − \\(2a\\) out of the collection; every term must be used, so the answer is \\(5a\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which expression is five more than \\(x\\)?",
    "options": [
      {
        "text": "\\(5x\\)",
        "correct": false,
        "feedback": "Chose \\(5x\\). Multiplied \\(x\\) by five instead of adding; \\(5x\\) means five lots of \\(x\\), not five more than \\(x\\).",
        "misconceptionId": "G6-OPSWAP:d3-A"
      },
      {
        "text": "\\(x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x − 5\\). Subtracted five from \\(x\\); 'more than' adds to \\(x\\), so the sign must be a plus.",
        "misconceptionId": "G6-SIGN:d3-B"
      },
      {
        "text": "\\(x + 5\\)",
        "correct": true,
        "feedback": "Correct. More than means add, so five more than \\(x\\) is \\(x + 5\\)."
      },
      {
        "text": "\\(\\frac{x}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x}{5}\\). Divided \\(x\\) by five; dividing shares \\(x\\) into five parts, which makes it smaller.",
        "misconceptionId": "G6-DIVLINE:d3-D"
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a letter standing for a number and a simple expression built from it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d3-A",
        "description": "Chose \\(5x\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(x\\) by five instead of adding; \\(5x\\) means five lots of \\(x\\), not five more than \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:d3-B",
        "description": "Chose \\(x − 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted five from \\(x\\); 'more than' adds to \\(x\\), so the sign must be a plus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-DIVLINE:d3-D",
        "description": "Chose \\(\\frac{x}{5}\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(x\\) by five; dividing shares \\(x\\) into five parts, which makes it smaller.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which of these is an equation?",
    "options": [
      {
        "text": "\\(2n = 14\\)",
        "correct": true,
        "feedback": "Correct. \\(2n = 14\\) states that the two sides are equal, which is what an equation does."
      },
      {
        "text": "\\(3x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 4\\). Read the plus sign as something to work out, but nothing here is said to be equal; an equation joins two sides with an equals sign.",
        "misconceptionId": "G6-WORDEXPR:d4-B"
      },
      {
        "text": "\\(x &gt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 7\\). Took the sign between the two sides as an equals sign; \\(&gt;\\) says one side is greater, not that the sides are equal.",
        "misconceptionId": "G6-SIGN:d4-C"
      },
      {
        "text": "\\(5n\\)",
        "correct": false,
        "feedback": "Chose \\(5n\\). Treated any statement holding a letter as an equation; \\(5n\\) is a single term and states nothing.",
        "misconceptionId": "G6-COUNTEREX:d4-D"
      }
    ],
    "backward": "No Stage 6 source — an equation and its two sides are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:d4-B",
        "description": "Chose \\(3x + 4\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the plus sign as something to work out, but nothing here is said to be equal; an equation joins two sides with an equals sign.",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-SIGN:d4-C",
        "description": "Chose \\(x &gt; 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the sign between the two sides as an equals sign; \\(&gt;\\) says one side is greater, not that the sides are equal.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d4-D",
        "description": "Chose \\(5n\\)",
        "rootCause": "Claim Accepted Without Checking It — Treated any statement holding a letter as an equation; \\(5n\\) is a single term and states nothing.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(3n + 2\\) when \\(n = 4\\).",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the coefficient to the value, \\(3 + 4 = 7\\), and then stopped; \\(3n\\) means \\(3 × 4 = 12\\), so the value is \\(12 + 2 = 14\\).",
        "misconceptionId": "G6-NOTATION:d5-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied the constant as well by working \\(3 × (4 + 2) = 18\\); only \\(n\\) is multiplied by \\(3\\), so the value is \\(12 + 2 = 14\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Multiplied all three numbers, \\(3 × 4 × 2 = 24\\); the \\(2\\) is added, not multiplied, so the value is \\(12 + 2 = 14\\).",
        "misconceptionId": "G6-MULTALL:d5-C"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(3n\\) is \\(3 × 4 = 12\\), and adding the constant gives \\(12 + 2 = 14\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NOTATION:d5-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added the coefficient to the value, \\(3 + 4 = 7\\), and then stopped; \\(3n\\) means \\(3 × 4 = 12\\), so the value is \\(12 + 2 = 14\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the constant as well by working \\(3 × (4 + 2) = 18\\); only \\(n\\) is multiplied by \\(3\\), so the value is \\(12 + 2 = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-MULTALL:d5-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Multiplied all three numbers, \\(3 × 4 × 2 = 24\\); the \\(2\\) is added, not multiplied, so the value is \\(12 + 2 = 14\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: \\(5a − 2a = 3\\). Correct it if false.",
    "options": [
      {
        "text": "True; \\(5 − 2\\) is \\(3\\)",
        "correct": false,
        "feedback": "Chose True; \\(5 − 2\\) is \\(3\\). Subtracted the coefficients and dropped the letter, so the a vanished; \\(5a − 2a\\) still has its a, giving \\(3a\\).",
        "misconceptionId": "G6-LIKETERMS:d6-A"
      },
      {
        "text": "False; it should be \\(3a\\)",
        "correct": true,
        "feedback": "Correct. \\(5 − 2 = 3\\) lots of a, so \\(5a − 2a\\) is \\(3a\\) and not \\(3\\)."
      },
      {
        "text": "False; it should be \\(7a\\)",
        "correct": false,
        "feedback": "Chose False; it should be \\(7a\\). Added the coefficients instead of subtracting them, so \\(5 + 2 = 7\\); subtracting gives \\(5 − 2 = 3\\), so \\(3a\\).",
        "misconceptionId": "G6-OPSWAP:d6-C"
      },
      {
        "text": "False; it should be \\(10a\\)",
        "correct": false,
        "feedback": "Chose False; it should be \\(10a\\). Multiplied the coefficients instead of subtracting them, so \\(5 × 2 = 10\\); the correct step is \\(5 − 2 = 3\\), giving \\(3a\\).",
        "misconceptionId": "G6-OPSWAP:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LIKETERMS:d6-A",
        "description": "Chose True; \\(5 − 2\\) is \\(3\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Subtracted the coefficients and dropped the letter, so the a vanished; \\(5a − 2a\\) still has its a, giving \\(3a\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-C",
        "description": "Chose False; it should be \\(7a\\)",
        "rootCause": "Wrong Operation Substituted — Added the coefficients instead of subtracting them, so \\(5 + 2 = 7\\); subtracting gives \\(5 − 2 = 3\\), so \\(3a\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-D",
        "description": "Chose False; it should be \\(10a\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the coefficients instead of subtracting them, so \\(5 × 2 = 10\\); the correct step is \\(5 − 2 = 3\\), giving \\(3a\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which expression is \\(7\\) less than \\(n\\)?",
    "options": [
      {
        "text": "\\(n − 7\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) less than \\(n\\) means \\(7\\) taken away from \\(n\\), so the expression is \\(n − 7\\)."
      },
      {
        "text": "\\(7 − n\\)",
        "correct": false,
        "feedback": "Chose \\(7 − n\\). Subtracted the letter from the \\(7\\) because the \\(7\\) is said first; \\(7\\) less than \\(n\\) takes \\(7\\) away from \\(n\\), giving \\(n − 7\\).",
        "misconceptionId": "G6-WORDEXPR:d7-B"
      },
      {
        "text": "\\(7n\\)",
        "correct": false,
        "feedback": "Chose \\(7n\\). Multiplied by \\(7\\) because the \\(7\\) is written first; less than is a subtraction, so the answer is \\(n − 7\\).",
        "misconceptionId": "G6-WORDEXPR:d7-C"
      },
      {
        "text": "\\(\\frac{n}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{n}{7}\\). Divided \\(n\\) by \\(7\\) instead of taking \\(7\\) away from it; \\(7\\) less than \\(n\\) is \\(n − 7\\).",
        "misconceptionId": "G6-WORDEXPR:d7-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond stating a rule to writing a subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:d7-B",
        "description": "Chose \\(7 − n\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted the letter from the \\(7\\) because the \\(7\\) is said first; \\(7\\) less than \\(n\\) takes \\(7\\) away from \\(n\\), giving \\(n − 7\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-WORDEXPR:d7-C",
        "description": "Chose \\(7n\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Multiplied by \\(7\\) because the \\(7\\) is written first; less than is a subtraction, so the answer is \\(n − 7\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-WORDEXPR:d7-D",
        "description": "Chose \\(\\frac{n}{7}\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Divided \\(n\\) by \\(7\\) instead of taking \\(7\\) away from it; \\(7\\) less than \\(n\\) is \\(n − 7\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which two terms in \\(4x + 4y − x + 7\\) are like?",
    "options": [
      {
        "text": "\\(4x\\) and \\(4y\\)",
        "correct": false,
        "feedback": "Chose \\(4x\\) and \\(4y\\). Matched the two 4s in front, but \\(x\\) and \\(y\\) are different letters, so those terms cannot be collected.",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "\\(4y\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(4y\\) and \\(7\\). Paired a term carrying a letter with the number on its own; \\(7\\) counts nothing, so it is not like \\(4y\\).",
        "misconceptionId": "G6-PARTIAL:d8-B"
      },
      {
        "text": "\\(4x\\) and \\(x\\)",
        "correct": true,
        "feedback": "Correct. Both \\(4x\\) and \\(x\\) count lots of \\(x\\), so they are the like pair and together make \\(3x\\)."
      },
      {
        "text": "\\(x\\) and \\(4y\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) and \\(4y\\). Picked two terms with different letters; only terms carrying the same letter are like, which here are \\(4x\\) and \\(x\\).",
        "misconceptionId": "G6-DEGREE:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers telling like terms from unlike.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose \\(4x\\) and \\(4y\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Matched the two 4s in front, but \\(x\\) and \\(y\\) are different letters, so those terms cannot be collected.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PARTIAL:d8-B",
        "description": "Chose \\(4y\\) and \\(7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Paired a term carrying a letter with the number on its own; \\(7\\) counts nothing, so it is not like \\(4y\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-DEGREE:d8-D",
        "description": "Chose \\(x\\) and \\(4y\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Picked two terms with different letters; only terms carrying the same letter are like, which here are \\(4x\\) and \\(x\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which reading matches \\(n − 2\\)?",
    "options": [
      {
        "text": "\\(n\\) fewer than two",
        "correct": false,
        "feedback": "Chose \\(n\\) fewer than two. Reversed the two amounts, taking \\(n\\) from \\(2\\); that reading is \\(2 − n\\).",
        "misconceptionId": "G6-NEGATIVE:d9-A"
      },
      {
        "text": "Two more than \\(n\\)",
        "correct": false,
        "feedback": "Chose Two more than \\(n\\). Added \\(2\\) to \\(n\\); that reading is \\(n + 2\\), which carries a plus sign.",
        "misconceptionId": "G6-SIGN:d9-B"
      },
      {
        "text": "Two fewer than \\(n\\)",
        "correct": true,
        "feedback": "Correct. The minus sign takes \\(2\\) from \\(n\\), so \\(n − 2\\) is two fewer than \\(n\\)."
      },
      {
        "text": "\\(n\\) shared equally between two",
        "correct": false,
        "feedback": "Chose \\(n\\) shared equally between two. Divided \\(n\\) by \\(2\\), reading the minus as a division line; that reading is \\(\\frac{n}{2}\\).",
        "misconceptionId": "G6-DIVLINE:d9-D"
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a letter standing for a number in a simple expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d9-A",
        "description": "Chose \\(n\\) fewer than two",
        "rootCause": "Negative Number Error (Temperature) — Reversed the two amounts, taking \\(n\\) from \\(2\\); that reading is \\(2 − n\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-SIGN:d9-B",
        "description": "Chose Two more than \\(n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(2\\) to \\(n\\); that reading is \\(n + 2\\), which carries a plus sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-DIVLINE:d9-D",
        "description": "Chose \\(n\\) shared equally between two",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(n\\) by \\(2\\), reading the minus as a division line; that reading is \\(\\frac{n}{2}\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Is \\(x = 5\\) a solution of \\(x + 3 = 9\\), and why?",
    "options": [
      {
        "text": "Yes, because \\(5 + 3\\) is less than \\(9\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(5 + 3\\) is less than \\(9\\). Accepted a value because it does not overshoot the R.H.S; the equals sign asks for exactly \\(9\\), and \\(5 + 3 = 8\\).",
        "misconceptionId": "G6-WRONGQ:d10-A"
      },
      {
        "text": "Yes, because \\(5 + 3 = 8\\).",
        "correct": false,
        "feedback": "Chose Yes, on \\(5 + 3 = 8\\). Worked out the L.H.S and stopped there without comparing it with the R.H.S; a solution needs both sides equal, and \\(8\\) is not \\(9\\).",
        "misconceptionId": "G6-REARRANGE:d10-B"
      },
      {
        "text": "No, because \\(5\\) is not \\(9\\).",
        "correct": false,
        "feedback": "Chose No, on \\(5\\) is not \\(9\\). Compared the candidate straight with the R.H.S and left out the + \\(3\\); the L.H.S to test is \\(5 + 3 = 8\\).",
        "misconceptionId": "G6-CONSTDROP:d10-C"
      },
      {
        "text": "No, because \\(5 + 3 = 8\\) and \\(8\\) is not \\(9\\).",
        "correct": true,
        "feedback": "Correct. Substituting \\(x = 5\\) gives \\(5 + 3 = 8\\), and the R.H.S is \\(9\\), so the two sides differ."
      }
    ],
    "backward": "No Stage 6 source — the word solution is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d10-A",
        "description": "Chose Yes, because \\(5 + 3\\) is less than \\(9\\).",
        "rootCause": "Wrong Value Reported — Accepted a value because it does not overshoot the R.H.S; the equals sign asks for exactly \\(9\\), and \\(5 + 3 = 8\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-REARRANGE:d10-B",
        "description": "Chose Yes, because \\(5 + 3 = 8\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — On \\(5 + 3 = 8\\).",
        "remediation": "Worked out the L.H.S and stopped there without comparing it with the R.H.S; a solution needs both sides equal, and \\(8\\) is not \\(9\\)."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d10-C",
        "description": "Chose No, because \\(5\\) is not \\(9\\).",
        "rootCause": "Constant Term Left Out of the Answer — On \\(5\\) is not \\(9\\).",
        "remediation": "Compared the candidate straight with the R.H.S and left out the + \\(3\\); the L.H.S to test is \\(5 + 3 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "A = lb. Find A in square cm when \\(l = 7\\); \\(b = 3\\).",
    "options": [
      {
        "text": "\\(A = 10\\) square cm",
        "correct": false,
        "feedback": "Chose \\(A = 10\\) square cm. Added the two lengths, \\(7 + 3 = 10\\); lb asks for a product, so \\(A = 7 × 3 = 21\\) square cm.",
        "misconceptionId": "G6-WRONGQ:d11-A"
      },
      {
        "text": "\\(A = 21\\) square cm",
        "correct": true,
        "feedback": "Correct. lb means l multiplied by b, so \\(A = 7 × 3 = 21\\) square cm."
      },
      {
        "text": "\\(A = 20\\) square cm",
        "correct": false,
        "feedback": "Chose \\(A = 20\\) square cm. Used the perimeter formula \\(2(l + b)\\) and worked \\(2 × 10 = 20\\); the area formula is lb, giving \\(21\\) square cm.",
        "misconceptionId": "G6-PERIMEXPR:d11-C"
      },
      {
        "text": "\\(A = 7\\) square cm",
        "correct": false,
        "feedback": "Chose \\(A = 7\\) square cm. Handed one length back as the area, leaving b out; both lengths are needed, so \\(A = 7 × 3 = 21\\) square cm.",
        "misconceptionId": "G6-PERIMEXPR:d11-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into a formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d11-A",
        "description": "Chose \\(A = 10\\) square cm",
        "rootCause": "Wrong Value Reported — Added the two lengths, \\(7 + 3 = 10\\); lb asks for a product, so \\(A = 7 × 3 = 21\\) square cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d11-C",
        "description": "Chose \\(A = 20\\) square cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used the perimeter formula \\(2(l + b)\\) and worked \\(2 × 10 = 20\\); the area formula is lb, giving \\(21\\) square cm.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d11-D",
        "description": "Chose \\(A = 7\\) square cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Handed one length back as the area, leaving b out; both lengths are needed, so \\(A = 7 × 3 = 21\\) square cm.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The root is \\(x = 6\\). Which equation has it?",
    "options": [
      {
        "text": "\\(2x + 3 = 15\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 6\\), \\(2x + 3\\) is \\(12 + 3 = 15\\), so the equation balances."
      },
      {
        "text": "\\(2x − 3 = 15\\)",
        "correct": false,
        "feedback": "Chose \\(2x − 3 = 15\\). Subtracted the \\(3\\) where the equation adds it, so \\(12 − 3 = 9\\) and the sides do not balance; this equation needs \\(x = 9\\).",
        "misconceptionId": "G6-WRONGOP:d12-B"
      },
      {
        "text": "\\(2x + 15 = 3\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 15 = 3\\). Swapped the \\(3\\) and the \\(15\\) between the two sides, so \\(12 + 15 = 27\\) and not \\(3\\); this equation needs \\(x = −6\\).",
        "misconceptionId": "G6-SWAP:d12-C"
      },
      {
        "text": "\\(x + 3 = 15\\)",
        "correct": false,
        "feedback": "Chose \\(x + 3 = 15\\). Dropped the \\(2\\) from \\(2x\\), so \\(6 + 3 = 9\\) and not \\(15\\); this equation needs \\(x = 12\\).",
        "misconceptionId": "G6-OTHER:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d12-B",
        "description": "Chose \\(2x − 3 = 15\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(3\\) where the equation adds it, so \\(12 − 3 = 9\\) and the sides do not balance; this equation needs \\(x = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SWAP:d12-C",
        "description": "Chose \\(2x + 15 = 3\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(3\\) and the \\(15\\) between the two sides, so \\(12 + 15 = 27\\) and not \\(3\\); this equation needs \\(x = −6\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OTHER:d12-D",
        "description": "Chose \\(x + 3 = 15\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the \\(2\\) from \\(2x\\), so \\(6 + 3 = 9\\) and not \\(15\\); this equation needs \\(x = 12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "How many terms has \\(5p + 8 − q\\)?",
    "options": [
      {
        "text": "\\(1\\) term",
        "correct": false,
        "feedback": "Chose \\(1\\) term. Read the whole expression as a single term because it is written on one line; the + and − signs split it into \\(5p\\); \\(8\\) and \\(−q\\).",
        "misconceptionId": "G6-SIGN:d13-A"
      },
      {
        "text": "\\(2\\) terms",
        "correct": false,
        "feedback": "Chose \\(2\\) terms. Counted only the parts holding a letter and left \\(8\\) out; a number on its own is a term too, so there are \\(3\\) terms.",
        "misconceptionId": "G6-PARTIAL:d13-B"
      },
      {
        "text": "\\(4\\) terms",
        "correct": false,
        "feedback": "Chose \\(4\\) terms. Counted the \\(5\\) as a term of its own as well as \\(5p\\); the \\(5\\) belongs inside \\(5p\\), so there are \\(3\\) terms.",
        "misconceptionId": "G6-COUNT:d13-C"
      },
      {
        "text": "\\(3\\) terms",
        "correct": true,
        "feedback": "Correct. The + and − signs split the expression into \\(5p\\); \\(8\\) and \\(−q\\), so it has \\(3\\) terms."
      }
    ],
    "backward": "The word term has no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d13-A",
        "description": "Chose \\(1\\) term",
        "rootCause": "Sign Error (Negative Numbers) — Read the whole expression as a single term because it is written on one line; the + and − signs split it into \\(5p\\); \\(8\\) and \\(−q\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-PARTIAL:d13-B",
        "description": "Chose \\(2\\) terms",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted only the parts holding a letter and left \\(8\\) out; a number on its own is a term too, so there are \\(3\\) terms.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-COUNT:d13-C",
        "description": "Chose \\(4\\) terms",
        "rootCause": "Counting Off-By-One — Counted the \\(5\\) as a term of its own as well as \\(5p\\); the \\(5\\) belongs inside \\(5p\\), so there are \\(3\\) terms.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(6p − 2p + 3\\).",
    "options": [
      {
        "text": "\\(7p\\)",
        "correct": false,
        "feedback": "Chose \\(7p\\). Swept the \\(3\\) in with the \\(p\\) terms, \\(6 − 2 + 3 = 7\\); the \\(3\\) counts no \\(p\\) at all, so it cannot join them.",
        "misconceptionId": "G6-MULTIPLES:d14-A"
      },
      {
        "text": "\\(4p + 3\\)",
        "correct": true,
        "feedback": "Correct. Only \\(6p\\) and \\(2p\\) are like, so \\(6 − 2 = 4\\) lots of \\(p\\), and the \\(3\\) stays as it is: \\(4p + 3\\)."
      },
      {
        "text": "\\(8p + 3\\)",
        "correct": false,
        "feedback": "Chose \\(8p + 3\\). Read the minus as a plus and made it \\(6 + 2 = 8\\) lots of \\(p\\); the \\(2p\\) is taken away, leaving \\(4p + 3\\).",
        "misconceptionId": "G6-WORDEXPR:d14-C"
      },
      {
        "text": "\\(4p\\)",
        "correct": false,
        "feedback": "Chose \\(4p\\). Collected the \\(p\\) terms correctly but then dropped the \\(3\\); a term with no letter still belongs in the answer.",
        "misconceptionId": "G6-CONSTDROP:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d14-A",
        "description": "Chose \\(7p\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Swept the \\(3\\) in with the \\(p\\) terms, \\(6 − 2 + 3 = 7\\); the \\(3\\) counts no \\(p\\) at all, so it cannot join them.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-WORDEXPR:d14-C",
        "description": "Chose \\(8p + 3\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the minus as a plus and made it \\(6 + 2 = 8\\) lots of \\(p\\); the \\(2p\\) is taken away, leaving \\(4p + 3\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d14-D",
        "description": "Chose \\(4p\\)",
        "rootCause": "Constant Term Left Out of the Answer — Collected the \\(p\\) terms correctly but then dropped the \\(3\\); a term with no letter still belongs in the answer.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "What does m/\\(3\\) mean?",
    "options": [
      {
        "text": "m shared equally between \\(3\\)",
        "correct": true,
        "feedback": "Correct. The line divides, so m/\\(3\\) is m shared equally between \\(3\\)."
      },
      {
        "text": "\\(3\\) shared equally between m",
        "correct": false,
        "feedback": "Chose \\(3\\) shared equally between m. Divided \\(3\\) by m, putting the numeral on top; that reading is \\(3\\)/m.",
        "misconceptionId": "G6-DIVLINE:d15-B"
      },
      {
        "text": "m multiplied by \\(3\\)",
        "correct": false,
        "feedback": "Chose m multiplied by \\(3\\). Multiplied where the line divides; m multiplied by \\(3\\) is written 3m.",
        "misconceptionId": "G6-WRONGOP:d15-C"
      },
      {
        "text": "\\(3\\) added to m",
        "correct": false,
        "feedback": "Chose \\(3\\) added to m. Added where the line divides; \\(3\\) added to m is written \\(m + 3\\).",
        "misconceptionId": "G6-WRONGOP:d15-D"
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a letter standing for a number, extended here beyond stating a rule to reading a term over a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:d15-B",
        "description": "Chose \\(3\\) shared equally between m",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(3\\) by m, putting the numeral on top; that reading is \\(3\\)/m.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-C",
        "description": "Chose m multiplied by \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied where the line divides; m multiplied by \\(3\\) is written 3m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-D",
        "description": "Chose \\(3\\) added to m",
        "rootCause": "Wrong Operation Substituted — Added where the line divides; \\(3\\) added to m is written \\(m + 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which value satisfies \\(x &gt; 9\\)?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Read \\(&gt;\\) as \\(&lt;\\) and picked a value below the bound; \\(6\\) is \\(3\\) below \\(9\\).",
        "misconceptionId": "G6-OTHER:d16-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted the bound itself although the sign is strict; \\(x &gt; 9\\) leaves \\(9\\) out, because \\(9\\) is not above itself.",
        "misconceptionId": "G6-SIGN:d16-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\) lies above \\(9\\), and \\(&gt;\\) asks for a value above the bound."
      },
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\). Dropped the minus sign and compared \\(15\\) with \\(9\\); \\(−15\\) lies below zero, far under \\(9\\).",
        "misconceptionId": "G6-SIGN:d16-D"
      }
    ],
    "backward": "No Stage 6 source — an open interval in one term is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d16-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(&gt;\\) as \\(&lt;\\) and picked a value below the bound; \\(6\\) is \\(3\\) below \\(9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SIGN:d16-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Counted the bound itself although the sign is strict; \\(x &gt; 9\\) leaves \\(9\\) out, because \\(9\\) is not above itself.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:d16-D",
        "description": "Chose \\(−15\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign and compared \\(15\\) with \\(9\\); \\(−15\\) lies below zero, far under \\(9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Complete the table for \\(3n − 2\\). \\(n = 3\\): \\(7\\); \\(n = 4\\): ☐",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Added the coefficient to the value, \\(3 + 4 = 7\\), then took off \\(2\\) to get \\(5\\); \\(3n\\) is \\(3 × 4 = 12\\), so the value is \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-MULTALL:d17-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Multiplied \\(3 × 4 = 12\\) and left the − \\(2\\) out; the constant belongs in the value, so it is \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-CONSTDROP:d17-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Subtracted inside first, \\(4 − 2 = 2\\), then multiplied by \\(3\\) to get \\(6\\); the multiplication comes first, so \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-MULTALL:d17-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(3n\\) at \\(n = 4\\) is \\(3 × 4 = 12\\), and \\(12 − 2 = 10\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:d17-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(3 + 4 = 7\\), then took off \\(2\\) to get \\(5\\); \\(3n\\) is \\(3 × 4 = 12\\), so the value is \\(12 − 2 = 10\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d17-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Constant Term Left Out of the Answer — Multiplied \\(3 × 4 = 12\\) and left the − \\(2\\) out; the constant belongs in the value, so it is \\(12 − 2 = 10\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-MULTALL:d17-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Subtracted inside first, \\(4 − 2 = 2\\), then multiplied by \\(3\\) to get \\(6\\); the multiplication comes first, so \\(12 − 2 = 10\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Simplify \\(3n + 5n − 2n\\), then find its value at \\(n = 5\\).",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added the \\(5\\) to the collected \\(6\\) instead of multiplying, so \\(6 + 5 = 11\\); \\(6n\\) at \\(n = 5\\) is \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-OPSWAP:d18-A"
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Multiplied the first two terms by \\(5\\) but left the last as \\(2\\), so \\(15 + 25 − 2 = 38\\); every term takes the \\(5\\), giving \\(15 + 25 − 10 = 30\\).",
        "misconceptionId": "G6-PARTIAL:d18-B"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 5 − 2 = 6\\), so the expression is \\(6n\\), and \\(6 × 5 = 30\\)."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Added the \\(2\\) instead of subtracting it when collecting, so \\(3 + 5 + 2 = 10\\) and \\(10 × 5 = 50\\); the minus gives \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-OPSWAP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d18-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) to the collected \\(6\\) instead of multiplying, so \\(6 + 5 = 11\\); \\(6n\\) at \\(n = 5\\) is \\(6 × 5 = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARTIAL:d18-B",
        "description": "Chose \\(38\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied the first two terms by \\(5\\) but left the last as \\(2\\), so \\(15 + 25 − 2 = 38\\); every term takes the \\(5\\), giving \\(15 + 25 − 10 = 30\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) instead of subtracting it when collecting, so \\(3 + 5 + 2 = 10\\) and \\(10 × 5 = 50\\); the minus gives \\(6 × 5 = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "What does \\(2m + 5\\) mean?",
    "options": [
      {
        "text": "\\(2\\) added to a number, then \\(5\\) added",
        "correct": false,
        "feedback": "Chose \\(2\\) added to a number, then \\(5\\) added. Added the \\(2\\) to the letter instead of multiplying by it; 2m is twice m, so the reading is twice a number, then \\(5\\) added.",
        "misconceptionId": "G6-OPSWAP:d19-A"
      },
      {
        "text": "twice a number, then \\(5\\) added",
        "correct": true,
        "feedback": "Correct. 2m is \\(2\\) times the number m, and \\(5\\) is a separate term added to it."
      },
      {
        "text": "twice the sum of a number and \\(5\\)",
        "correct": false,
        "feedback": "Chose twice the sum of a number and \\(5\\). Multiplied the \\(5\\) by the \\(2\\) as well, as though a bracket held \\(m + 5\\); only m is doubled, and then \\(5\\) is added.",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(5\\) times a number, then \\(2\\) added",
        "correct": false,
        "feedback": "Chose \\(5\\) times a number, then \\(2\\) added. Swapped the coefficient and the constant; the \\(2\\) multiplies the letter and the \\(5\\) is added on.",
        "misconceptionId": "G6-DEGREE:d19-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers an expression such as \\(2n + 5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d19-A",
        "description": "Chose \\(2\\) added to a number, then \\(5\\) added",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) to the letter instead of multiplying by it; 2m is twice m, so the reading is twice a number, then \\(5\\) added.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose twice the sum of a number and \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(5\\) by the \\(2\\) as well, as though a bracket held \\(m + 5\\); only m is doubled, and then \\(5\\) is added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-DEGREE:d19-D",
        "description": "Chose \\(5\\) times a number, then \\(2\\) added",
        "rootCause": "Coefficient, Term or Degree Misread — Swapped the coefficient and the constant; the \\(2\\) multiplies the letter and the \\(5\\) is added on.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(7y − y − 2y\\).",
    "options": [
      {
        "text": "\\(4y\\)",
        "correct": true,
        "feedback": "Correct. A letter on its own is one lot, so \\(7 − 1 − 2 = 4\\) lots of \\(y\\), giving \\(4y\\)."
      },
      {
        "text": "\\(6y\\)",
        "correct": false,
        "feedback": "Chose \\(6y\\). Took away the single \\(y\\) and then stopped, \\(7 − 1 = 6\\), leaving the − \\(2y\\) unused.",
        "misconceptionId": "G6-SOLVEORDER:d20-B"
      },
      {
        "text": "\\(10y\\)",
        "correct": false,
        "feedback": "Chose \\(10y\\). Treated both minus signs as plus signs, \\(7 + 1 + 2 = 10\\); both terms are taken away, so it is \\(7 − 1 − 2 = 4\\).",
        "misconceptionId": "G6-SIGN:d20-C"
      },
      {
        "text": "\\(5y\\)",
        "correct": false,
        "feedback": "Chose \\(5y\\). Counted \\(y\\) as nothing because it carries no number, giving \\(7 − 2 = 5\\); \\(y\\) means one \\(y\\), so it must be taken away too.",
        "misconceptionId": "G6-CARRY:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:d20-B",
        "description": "Chose \\(6y\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Took away the single \\(y\\) and then stopped, \\(7 − 1 = 6\\), leaving the − \\(2y\\) unused.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-SIGN:d20-C",
        "description": "Chose \\(10y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Treated both minus signs as plus signs, \\(7 + 1 + 2 = 10\\); both terms are taken away, so it is \\(7 − 1 − 2 = 4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-CARRY:d20-D",
        "description": "Chose \\(5y\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted \\(y\\) as nothing because it carries no number, giving \\(7 − 2 = 5\\); \\(y\\) means one \\(y\\), so it must be taken away too.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Rekha has \\(n\\) pencils; Suresh has \\(5\\) fewer. Which expression?",
    "options": [
      {
        "text": "\\(5 − n\\)",
        "correct": false,
        "feedback": "Chose \\(5 − n\\). Took \\(n\\) from \\(5\\), reversing the two counts; Suresh has \\(n\\) less \\(5\\), so \\(n − 5\\).",
        "misconceptionId": "G6-MULTIPLES:d21-A"
      },
      {
        "text": "\\(n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(n + 5\\). Added \\(5\\) to \\(n\\); 'fewer' takes away from \\(n\\), so the sign must be a minus.",
        "misconceptionId": "G6-SIGN:d21-B"
      },
      {
        "text": "\\(n − 5\\)",
        "correct": true,
        "feedback": "Correct. Five fewer than \\(n\\) pencils means take \\(5\\) from \\(n\\), giving \\(n − 5\\)."
      },
      {
        "text": "\\(5n\\)",
        "correct": false,
        "feedback": "Chose \\(5n\\). Multiplied \\(n\\) by \\(5\\); \\(5n\\) is five lots of Rekha's pencils, not \\(5\\) fewer.",
        "misconceptionId": "G6-OTHER:d21-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this comparison in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d21-A",
        "description": "Chose \\(5 − n\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(n\\) from \\(5\\), reversing the two counts; Suresh has \\(n\\) less \\(5\\), so \\(n − 5\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-SIGN:d21-B",
        "description": "Chose \\(n + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(5\\) to \\(n\\); 'fewer' takes away from \\(n\\), so the sign must be a minus.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d21-D",
        "description": "Chose \\(5n\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(n\\) by \\(5\\); \\(5n\\) is five lots of Rekha's pencils, not \\(5\\) fewer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "In \\(3n + 5 = 20\\), which part is the L.H.S?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Read off the side after the equals sign, which is the R.H.S; the L.H.S is the side before it.",
        "misconceptionId": "G6-SIGN:d22-A"
      },
      {
        "text": "\\(3n\\)",
        "correct": false,
        "feedback": "Chose \\(3n\\). Stopped at the plus sign and gave the first term only; the L.H.S runs to the equals sign and holds both terms.",
        "misconceptionId": "G6-SOLVEEND:d22-B"
      },
      {
        "text": "\\(3n + 5 = 20\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 5 = 20\\). Gave the whole equation, but a side is one part of it; the L.H.S stops at the equals sign.",
        "misconceptionId": "G6-SIGN:d22-C"
      },
      {
        "text": "\\(3n + 5\\)",
        "correct": true,
        "feedback": "Correct. The L.H.S is everything to the left of the equals sign, so it is \\(3n + 5\\)."
      }
    ],
    "backward": "No Stage 6 source — an equation and its named sides are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d22-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read off the side after the equals sign, which is the R.H.S; the L.H.S is the side before it.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d22-B",
        "description": "Chose \\(3n\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Stopped at the plus sign and gave the first term only; the L.H.S runs to the equals sign and holds both terms.",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-SIGN:d22-C",
        "description": "Chose \\(3n + 5 = 20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave the whole equation, but a side is one part of it; the L.H.S stops at the equals sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(5 + 2n\\) when \\(n = 4\\).",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(2n\\) is \\(2 × 4 = 8\\), and that is added to \\(5\\), giving \\(5 + 8 = 13\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Added \\(5\\) and \\(2\\) first and then multiplied, \\(7 × 4 = 28\\); the multiplication \\(2n\\) comes first, so the value is \\(5 + 8 = 13\\).",
        "misconceptionId": "G6-MULTALL:d23-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added the coefficient to the value, \\(5 + 2 + 4 = 11\\); the \\(2\\) in front of \\(n\\) multiplies it, so the value is \\(5 + 8 = 13\\).",
        "misconceptionId": "G6-MULTALL:d23-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied all three numbers, \\(5 × 2 × 4 = 40\\); the \\(5\\) is added, not multiplied, so the value is \\(5 + 8 = 13\\).",
        "misconceptionId": "G6-MULTALL:d23-D"
      }
    ],
    "backward": "6Nc22, the laws of arithmetic, from Stage 6, for the order of operations, extended here beyond numbers to an expression with a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:d23-B",
        "description": "Chose \\(28\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added \\(5\\) and \\(2\\) first and then multiplied, \\(7 × 4 = 28\\); the multiplication \\(2n\\) comes first, so the value is \\(5 + 8 = 13\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-MULTALL:d23-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(5 + 2 + 4 = 11\\); the \\(2\\) in front of \\(n\\) multiplies it, so the value is \\(5 + 8 = 13\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-MULTALL:d23-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Multiplied all three numbers, \\(5 × 2 × 4 = 40\\); the \\(5\\) is added, not multiplied, so the value is \\(5 + 8 = 13\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "John has \\(n\\) books, Gayathri \\(4\\) more. Find hers at \\(n = 12\\).",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Subtracted the \\(4\\) instead of adding it, so \\(12 − 4 = 8\\); \\(4\\) more means \\(12 + 4 = 16\\).",
        "misconceptionId": "G6-OPSWAP:d24-A"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. Gayathri has \\(n + 4\\) books, so at \\(n = 12\\) she has \\(12 + 4 = 16\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Handed back John's count and never used the \\(4\\) more; Gayathri has \\(12 + 4 = 16\\).",
        "misconceptionId": "G6-OTHER:d24-C"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Multiplied the \\(4\\) by the \\(12\\) instead of adding, so \\(4 × 12 = 48\\); the sum needed is \\(12 + 4 = 16\\).",
        "misconceptionId": "G6-OPSWAP:d24-D"
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, extended here beyond stating the rule to putting a number into it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d24-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(4\\) instead of adding it, so \\(12 − 4 = 8\\); \\(4\\) more means \\(12 + 4 = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:d24-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Handed back John's count and never used the \\(4\\) more; Gayathri has \\(12 + 4 = 16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(4\\) by the \\(12\\) instead of adding, so \\(4 × 12 = 48\\); the sum needed is \\(12 + 4 = 16\\).",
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
    "clusterName": "Letters, terms and notation",
    "question": "Which sentence describes \\(6 + 5y\\)?",
    "options": [
      {
        "text": "\\(6\\) times a number, then \\(5\\) added",
        "correct": false,
        "feedback": "Chose \\(6\\) times a number, then \\(5\\) added. Took the two numerals in printed order as coefficient then constant; here \\(6\\) is the constant and \\(5\\) multiplies \\(y\\).",
        "misconceptionId": "G6-DEGREE:r1-A"
      },
      {
        "text": "\\(6\\) added to a number, then \\(5\\) more",
        "correct": false,
        "feedback": "Chose \\(6\\) added to a number, then \\(5\\) more. Added the \\(5\\) to the letter instead of multiplying by it; \\(5y\\) is \\(5\\) times \\(y\\).",
        "misconceptionId": "G6-OPSWAP:r1-B"
      },
      {
        "text": "a number divided by \\(5\\), then \\(6\\) added",
        "correct": false,
        "feedback": "Chose a number divided by \\(5\\), then \\(6\\) added. Divided \\(y\\) by the \\(5\\) instead of multiplying by it; \\(5y\\) is \\(5\\) times \\(y\\).",
        "misconceptionId": "G6-OPSWAP:r1-C"
      },
      {
        "text": "\\(6\\) added to \\(5\\) times a number",
        "correct": true,
        "feedback": "Correct. \\(5y\\) is \\(5\\) times the number \\(y\\), and \\(6\\) is added to it."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a term and a constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEGREE:r1-A",
        "description": "Chose \\(6\\) times a number, then \\(5\\) added",
        "rootCause": "Coefficient, Term or Degree Misread — Took the two numerals in printed order as coefficient then constant; here \\(6\\) is the constant and \\(5\\) multiplies \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-B",
        "description": "Chose \\(6\\) added to a number, then \\(5\\) more",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) to the letter instead of multiplying by it; \\(5y\\) is \\(5\\) times \\(y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-C",
        "description": "Chose a number divided by \\(5\\), then \\(6\\) added",
        "rootCause": "Wrong Operation Substituted — Divided \\(y\\) by the \\(5\\) instead of multiplying by it; \\(5y\\) is \\(5\\) times \\(y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which expression equals \\(2n + 5n + 4\\)?",
    "options": [
      {
        "text": "\\(11n\\)",
        "correct": false,
        "feedback": "Chose \\(11n\\). Added the \\(4\\) into the count of \\(n\\), \\(2 + 5 + 4 = 11\\), but the \\(4\\) counts no \\(n\\) and stays on its own.",
        "misconceptionId": "G6-PARTIAL:r2-A"
      },
      {
        "text": "\\(7n + 4\\)",
        "correct": true,
        "feedback": "Correct. \\(2n\\) and \\(5n\\) are like, so \\(2 + 5 = 7\\) lots of \\(n\\), and the \\(4\\) is unchanged: \\(7n + 4\\)."
      },
      {
        "text": "\\(10n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(10n + 4\\). Multiplied the two counts, \\(2 × 5 = 10\\), instead of adding them; lots of the same letter are added, giving \\(7n + 4\\).",
        "misconceptionId": "G6-OPSWAP:r2-C"
      },
      {
        "text": "\\(7n\\)",
        "correct": false,
        "feedback": "Chose \\(7n\\). Counted the \\(n\\) terms correctly and then left the \\(4\\) out of the written answer.",
        "misconceptionId": "G6-CONSTDROP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for collecting like terms in \\(7y − y − 2y\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r2-A",
        "description": "Chose \\(11n\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Added the \\(4\\) into the count of \\(n\\), \\(2 + 5 + 4 = 11\\), but the \\(4\\) counts no \\(n\\) and stays on its own.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-OPSWAP:r2-C",
        "description": "Chose \\(10n + 4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two counts, \\(2 × 5 = 10\\), instead of adding them; lots of the same letter are added, giving \\(7n + 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r2-D",
        "description": "Chose \\(7n\\)",
        "rootCause": "Constant Term Left Out of the Answer — Counted the \\(n\\) terms correctly and then left the \\(4\\) out of the written answer.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which expression gives an age \\(4\\) years less than t?",
    "options": [
      {
        "text": "\\(t − 4\\)",
        "correct": true,
        "feedback": "Correct. Four years less than t means take \\(4\\) from t, giving \\(t − 4\\)."
      },
      {
        "text": "\\(4 − t\\)",
        "correct": false,
        "feedback": "Chose \\(4 − t\\). Took t from \\(4\\), reversing the two ages; the younger age is t less \\(4\\), so \\(t − 4\\).",
        "misconceptionId": "G6-OTHER:r3-B"
      },
      {
        "text": "t/\\(4\\)",
        "correct": false,
        "feedback": "Chose t/\\(4\\). Divided t by \\(4\\); '\\(4\\) years less' takes \\(4\\) away, so the sign must be a minus.",
        "misconceptionId": "G6-DIVLINE:r3-C"
      },
      {
        "text": "\\(4\\)/t",
        "correct": false,
        "feedback": "Chose \\(4\\)/t. Divided \\(4\\) by t, putting the numeral on top; that shares \\(4\\) out and does not take \\(4\\) away.",
        "misconceptionId": "G6-DIVLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a count that is fewer than another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r3-B",
        "description": "Chose \\(4 − t\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took t from \\(4\\), reversing the two ages; the younger age is t less \\(4\\), so \\(t − 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DIVLINE:r3-C",
        "description": "Chose t/\\(4\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided t by \\(4\\); '\\(4\\) years less' takes \\(4\\) away, so the sign must be a minus.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-DIVLINE:r3-D",
        "description": "Chose \\(4\\)/t",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(4\\) by t, putting the numeral on top; that shares \\(4\\) out and does not take \\(4\\) away.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Name the R.H.S of the equation \\(12 = 2p − 4\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Took the side before the equals sign, which is the L.H.S here; the R.H.S is the side written after it.",
        "misconceptionId": "G6-SIGN:r4-A"
      },
      {
        "text": "\\(p\\)",
        "correct": false,
        "feedback": "Chose \\(p\\). Named the unknown letter instead of the side it stands in; the R.H.S is the whole of \\(2p − 4\\).",
        "misconceptionId": "G6-PARTIAL:r4-B"
      },
      {
        "text": "\\(2p − 4\\)",
        "correct": true,
        "feedback": "Correct. The R.H.S is everything to the right of the equals sign, so it is \\(2p − 4\\)."
      },
      {
        "text": "\\(2p + 4\\)",
        "correct": false,
        "feedback": "Chose \\(2p + 4\\). Copied the side but read its minus sign as a plus; the equation prints a subtraction.",
        "misconceptionId": "G6-SOLVEORDER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the L.H.S.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r4-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the side before the equals sign, which is the L.H.S here; the R.H.S is the side written after it.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-PARTIAL:r4-B",
        "description": "Chose \\(p\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Named the unknown letter instead of the side it stands in; the R.H.S is the whole of \\(2p − 4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:r4-D",
        "description": "Chose \\(2p + 4\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the side but read its minus sign as a plus; the equation prints a subtraction.",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(n = 2\\). What is the value of \\(2(n + 8)\\)?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Multiplied only the first term inside the bracket, \\(2 × 2 = 4\\), then added \\(8\\) to get \\(12\\); the bracket is worked out first, giving \\(2 × 10 = 20\\).",
        "misconceptionId": "G6-PARTIAL:r5-A"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(2 + 8 = 10\\), and then \\(2 × 10 = 20\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied only the second term inside the bracket, \\(2 × 8 = 16\\), then added \\(n\\) to get \\(18\\); both terms are inside, so it is \\(2 × 10 = 20\\).",
        "misconceptionId": "G6-PARTIAL:r5-C"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Multiplied all three numbers, \\(2 × 2 × 8 = 32\\); the \\(2\\) and the \\(8\\) are added inside the bracket, so it is \\(2 × 10 = 20\\).",
        "misconceptionId": "G6-SCOPE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations in \\(5 + 2n\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r5-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term inside the bracket, \\(2 × 2 = 4\\), then added \\(8\\) to get \\(12\\); the bracket is worked out first, giving \\(2 × 10 = 20\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-PARTIAL:r5-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the second term inside the bracket, \\(2 × 8 = 16\\), then added \\(n\\) to get \\(18\\); both terms are inside, so it is \\(2 × 10 = 20\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-SCOPE:r5-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Multiplied all three numbers, \\(2 × 2 × 8 = 32\\); the \\(2\\) and the \\(8\\) are added inside the bracket, so it is \\(2 × 10 = 20\\).",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A fare is ₹\\(3\\) more than ₹\\(n\\). Find it at \\(n = 24\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Gave back the ₹\\(3\\) alone and never put the \\(24\\) in for \\(n\\); the fare is \\(24 + 3 = 27\\).",
        "misconceptionId": "G6-TESTVALUE:r6-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Subtracted the \\(3\\) instead of adding it, so \\(24 − 3 = 21\\); more than means \\(24 + 3 = 27\\).",
        "misconceptionId": "G6-OPSWAP:r6-B"
      },
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). Wrote the \\(3\\) beside the \\(24\\) as one numeral, but \\(n + 3\\) is a sum, so \\(24 + 3 = 27\\).",
        "misconceptionId": "G6-OTHER:r6-C"
      },
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. The fare is \\(n + 3\\), so at \\(n = 24\\) it is \\(24 + 3 = 27\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building \\(n + 4\\) from words and finding its value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TESTVALUE:r6-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Expressions Called Equal Without Testing a Value — Gave back the ₹\\(3\\) alone and never put the \\(24\\) in for \\(n\\); the fare is \\(24 + 3 = 27\\).",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(3\\) instead of adding it, so \\(24 − 3 = 21\\); more than means \\(24 + 3 = 27\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:r6-C",
        "description": "Chose \\(243\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(3\\) beside the \\(24\\) as one numeral, but \\(n + 3\\) is a sum, so \\(24 + 3 = 27\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which expression means t decreased by \\(9\\)?",
    "options": [
      {
        "text": "\\(9t\\)",
        "correct": false,
        "feedback": "Chose \\(9t\\). Multiplied t by \\(9\\) because the \\(9\\) follows the letter in the words; a decrease is a subtraction, so it is \\(t − 9\\).",
        "misconceptionId": "G6-OTHER:r7-A"
      },
      {
        "text": "\\(9 − t\\)",
        "correct": false,
        "feedback": "Chose \\(9 − t\\). Took t away from \\(9\\) instead of \\(9\\) away from t; t decreased by \\(9\\) is \\(t − 9\\).",
        "misconceptionId": "G6-WRONGOP:r7-B"
      },
      {
        "text": "\\(t − 9\\)",
        "correct": true,
        "feedback": "Correct. Decreased by \\(9\\) takes \\(9\\) away from t, so the expression is \\(t − 9\\)."
      },
      {
        "text": "\\(t + 9\\)",
        "correct": false,
        "feedback": "Chose \\(t + 9\\). Added \\(9\\) to t instead of taking it away; decreased by means subtract, so the expression is \\(t − 9\\).",
        "misconceptionId": "G6-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a subtraction from words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r7-A",
        "description": "Chose \\(9t\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied t by \\(9\\) because the \\(9\\) follows the letter in the words; a decrease is a subtraction, so it is \\(t − 9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-B",
        "description": "Chose \\(9 − t\\)",
        "rootCause": "Wrong Operation Substituted — Took t away from \\(9\\) instead of \\(9\\) away from t; t decreased by \\(9\\) is \\(t − 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r7-D",
        "description": "Chose \\(t + 9\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) to t instead of taking it away; decreased by means subtract, so the expression is \\(t − 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which two terms in \\(6s − 4s + 9 − t\\) can be collected?",
    "options": [
      {
        "text": "6s and 4s",
        "correct": true,
        "feedback": "Correct. 6s and 4s both count lots of s, so they collect to \\(6 − 4 = 2\\) lots, that is 2s."
      },
      {
        "text": "t and \\(9\\)",
        "correct": false,
        "feedback": "Chose t and \\(9\\). Grouped the two parts that carry no number in front, but t carries a letter and \\(9\\) does not, so they stay apart.",
        "misconceptionId": "G6-LIKETERMS:r8-B"
      },
      {
        "text": "4s and t",
        "correct": false,
        "feedback": "Chose 4s and t. Grouped the two terms that are taken away, using the minus sign as the likeness; the letter decides, and s is not t.",
        "misconceptionId": "G6-SIGN:r8-C"
      },
      {
        "text": "6s and \\(9\\)",
        "correct": false,
        "feedback": "Chose 6s and \\(9\\). Joined a term carrying s to the number standing alone; \\(9\\) counts no s, so it cannot be collected with 6s.",
        "misconceptionId": "G6-CARRY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the like pair in \\(4x + 4y − x + 7\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LIKETERMS:r8-B",
        "description": "Chose t and \\(9\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Grouped the two parts that carry no number in front, but t carries a letter and \\(9\\) does not, so they stay apart.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G6-SIGN:r8-C",
        "description": "Chose 4s and t",
        "rootCause": "Sign Error (Negative Numbers) — Grouped the two terms that are taken away, using the minus sign as the likeness; the letter decides, and s is not t.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-CARRY:r8-D",
        "description": "Chose 6s and \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Joined a term carrying s to the number standing alone; \\(9\\) counts no s, so it cannot be collected with 6s.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Read the score \\(s − 6\\) in words.",
    "options": [
      {
        "text": "\\(6\\) marks shared equally between s",
        "correct": false,
        "feedback": "Chose \\(6\\) marks shared equally between s. Divided \\(6\\) by s, reading the minus as a division line; that reading is \\(6\\)/s.",
        "misconceptionId": "G6-DIVLINE:r9-A"
      },
      {
        "text": "s marks fewer than \\(6\\) marks",
        "correct": false,
        "feedback": "Chose s marks fewer than \\(6\\) marks. Took s from \\(6\\), reversing the two scores; that reading is \\(6 − s\\).",
        "misconceptionId": "G6-NEGATIVE:r9-B"
      },
      {
        "text": "\\(6\\) marks fewer than s marks",
        "correct": true,
        "feedback": "Correct. The minus sign takes \\(6\\) from s, so \\(s − 6\\) is \\(6\\) marks fewer than s marks."
      },
      {
        "text": "s marks \\(6\\) times over",
        "correct": false,
        "feedback": "Chose s marks \\(6\\) times over. Multiplied s by \\(6\\), reading the minus as a product; six times s is written 6s.",
        "misconceptionId": "G6-SIGN:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a count in words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:r9-A",
        "description": "Chose \\(6\\) marks shared equally between s",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(6\\) by s, reading the minus as a division line; that reading is \\(6\\)/s.",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r9-B",
        "description": "Chose s marks fewer than \\(6\\) marks",
        "rootCause": "Negative Number Error (Temperature) — Took s from \\(6\\), reversing the two scores; that reading is \\(6 − s\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-SIGN:r9-D",
        "description": "Chose s marks \\(6\\) times over",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied s by \\(6\\), reading the minus as a product; six times s is written 6s.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Does \\(m = 4\\) satisfy \\(5m = 20\\), and why?",
    "options": [
      {
        "text": "No, because \\(5 + 4 = 9\\).",
        "correct": false,
        "feedback": "Chose No, on \\(5 + 4 = 9\\). Added the coefficient to the value instead of multiplying: 5m with \\(m = 4\\) is \\(5 × 4 = 20\\), not \\(9\\).",
        "misconceptionId": "G6-OPSWAP:r10-A"
      },
      {
        "text": "Yes, because \\(5 × 4 = 20\\).",
        "correct": true,
        "feedback": "Correct. Substituting \\(m = 4\\) gives \\(5 × 4 = 20\\), and the R.H.S is \\(20\\), so the sides agree."
      },
      {
        "text": "No, because \\(4\\) is not \\(20\\).",
        "correct": false,
        "feedback": "Chose No, on \\(4\\) is not \\(20\\). Compared the candidate straight with the R.H.S and left the coefficient out; 5m must be worked out first, and \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-CONSTDROP:r10-C"
      },
      {
        "text": "Yes, because \\(5\\) and \\(4\\) both divide \\(20\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(5\\) and \\(4\\) both divide \\(20\\). Looked for numbers that divide the R.H.S instead of substituting; the test is \\(5 × 4 = 20\\), and dividing \\(20\\) is not that test.",
        "misconceptionId": "G6-WRONGOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a candidate in an addition equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r10-A",
        "description": "Chose No, because \\(5 + 4 = 9\\).",
        "rootCause": "Wrong Operation Substituted — On \\(5 + 4 = 9\\).",
        "remediation": "Added the coefficient to the value instead of multiplying: 5m with \\(m = 4\\) is \\(5 × 4 = 20\\), not \\(9\\)."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r10-C",
        "description": "Chose No, because \\(4\\) is not \\(20\\).",
        "rootCause": "Constant Term Left Out of the Answer — On \\(4\\) is not \\(20\\).",
        "remediation": "Compared the candidate straight with the R.H.S and left the coefficient out; 5m must be worked out first, and \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r10-D",
        "description": "Chose Yes, because \\(5\\) and \\(4\\) both divide \\(20\\).",
        "rootCause": "Wrong Operation Substituted — Looked for numbers that divide the R.H.S instead of substituting; the test is \\(5 × 4 = 20\\), and dividing \\(20\\) is not that test.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "C = \\(4n\\) gives cost in ₹. Find C when \\(n = 12\\).",
    "options": [
      {
        "text": "C = ₹\\(16\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(16\\). Added the \\(4\\) to the value instead of multiplying, \\(4 + 12 = 16\\); \\(4n\\) means \\(4\\) multiplied by \\(n\\), so C = ₹\\(48\\).",
        "misconceptionId": "G6-OPSWAP:r11-A"
      },
      {
        "text": "C = ₹\\(412\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(412\\). Wrote the two numerals side by side instead of multiplying them; \\(4 × 12 = 48\\), so C = ₹\\(48\\).",
        "misconceptionId": "G6-OPSWAP:r11-B"
      },
      {
        "text": "C = ₹\\(3\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(3\\). Divided the value by the \\(4\\), \\(12 ÷ 4 = 3\\); \\(4n\\) asks for a product, so C = \\(4 × 12 =\\) ₹\\(48\\).",
        "misconceptionId": "G6-WRONGQ:r11-C"
      },
      {
        "text": "C = ₹\\(48\\)",
        "correct": true,
        "feedback": "Correct. \\(4n\\) means \\(4\\) multiplied by \\(n\\), so C = \\(4 × 12 =\\) ₹\\(48\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an area from A = lb.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r11-A",
        "description": "Chose C = ₹\\(16\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) to the value instead of multiplying, \\(4 + 12 = 16\\); \\(4n\\) means \\(4\\) multiplied by \\(n\\), so C = ₹\\(48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r11-B",
        "description": "Chose C = ₹\\(412\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the two numerals side by side instead of multiplying them; \\(4 × 12 = 48\\), so C = ₹\\(48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGQ:r11-C",
        "description": "Chose C = ₹\\(3\\)",
        "rootCause": "Wrong Value Reported — Divided the value by the \\(4\\), \\(12 ÷ 4 = 3\\); \\(4n\\) asks for a product, so C = \\(4 × 12 =\\) ₹\\(48\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which equation does \\(n = 4\\) make true?",
    "options": [
      {
        "text": "\\(5n − 2 = 18\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 4\\), \\(5n − 2\\) is \\(20 − 2 = 18\\), so the equation balances."
      },
      {
        "text": "\\(5n − 2 = 4\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 2 = 4\\). Put the root \\(4\\) where the total belongs, but \\(20 − 2 = 18\\) and not \\(4\\).",
        "misconceptionId": "G6-OTHER:r12-B"
      },
      {
        "text": "\\(5n + 2 = 18\\)",
        "correct": false,
        "feedback": "Chose \\(5n + 2 = 18\\). Added the \\(2\\) where the equation subtracts it, so \\(20 + 2 = 22\\) and not \\(18\\).",
        "misconceptionId": "G6-WRONGOP:r12-C"
      },
      {
        "text": "\\(5n − 2 = 20\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 2 = 20\\). Left the \\(2\\) out when finding the total, so only \\(5 × 4 = 20\\) was used; taking the \\(2\\) off gives \\(20 − 2 = 18\\).",
        "misconceptionId": "G6-CONSTDROP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an equation from its root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r12-B",
        "description": "Chose \\(5n − 2 = 4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Put the root \\(4\\) where the total belongs, but \\(20 − 2 = 18\\) and not \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r12-C",
        "description": "Chose \\(5n + 2 = 18\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) where the equation subtracts it, so \\(20 + 2 = 22\\) and not \\(18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CONSTDROP:r12-D",
        "description": "Chose \\(5n − 2 = 20\\)",
        "rootCause": "Constant Term Left Out of the Answer — Left the \\(2\\) out when finding the total, so only \\(5 × 4 = 20\\) was used; taking the \\(2\\) off gives \\(20 − 2 = 18\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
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
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Letters, terms and notation, building expressions and formulae from words, substituting into formulae, collecting like terms and expanding brackets, equations and inequalities, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: letters standing for numbers, writing expressions and formulae from words, substituting into expressions and formulae, collecting like terms, solving simple equations, and problems that need several of these at once. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
