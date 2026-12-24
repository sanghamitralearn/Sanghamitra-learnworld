// Identities and Factorisation — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-expressions-identities-factorising-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch17IdentitiesFactorisationL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-17-identities-factorisation";
const CHAPTER_NAME = "Identities and Factorisation";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Terms and monomial products",
  "C2": "Expanding and the three identities",
  "C3": "Identities on numbers",
  "C4": "Factorising I",
  "C5": "Factorising II and division",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Simplify \\(7y − 3y + 2y\\).",
    "options": [
      {
        "text": "\\(12y\\)",
        "correct": false,
        "feedback": "Chose \\(12y\\). Added all three coefficients and so ignored the minus sign in front of \\(3y\\). Working from the left, \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\).",
        "misconceptionId": "G8-SIGN:w1-A"
      },
      {
        "text": "\\(2y\\)",
        "correct": false,
        "feedback": "Chose \\(2y\\). Subtracted both \\(3y\\) and \\(2y\\) from \\(7y\\), but only \\(3y\\) has a minus sign in front of it. Working from the left, \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\).",
        "misconceptionId": "G8-SIGN:w1-B"
      },
      {
        "text": "\\(6y\\)",
        "correct": true,
        "feedback": "Correct. The letters match, so only the coefficients are combined: \\(7y − 3y + 2y = 4y + 2y = 6y\\)."
      },
      {
        "text": "\\(8y\\)",
        "correct": false,
        "feedback": "Chose \\(8y\\). Added \\(3y\\) to \\(7y\\) and then took \\(2y\\) away, which swaps the signs of the last two terms. The signs are \\(7y − 3y + 2y\\), so \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\).",
        "misconceptionId": "G8-SIGN:w1-D"
      }
    ],
    "retryHint": "Work from the left one coefficient at a time, and keep each sign with the number that comes after it.",
    "backward": "Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w1-A",
        "description": "Chose \\(12y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added all three coefficients and so ignored the minus sign in front of \\(3y\\).",
        "remediation": "Working from the left, \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\)."
      },
      {
        "misconceptionId": "G8-SIGN:w1-B",
        "description": "Chose \\(2y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted both \\(3y\\) and \\(2y\\) from \\(7y\\), but only \\(3y\\) has a minus sign in front of it.",
        "remediation": "Working from the left, \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\)."
      },
      {
        "misconceptionId": "G8-SIGN:w1-D",
        "description": "Chose \\(8y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(3y\\) to \\(7y\\) and then took \\(2y\\) away, which swaps the signs of the last two terms.",
        "remediation": "The signs are \\(7y − 3y + 2y\\), so \\(7y − 3y = 4y\\) and then \\(4y + 2y = 6y\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A rectangle has sides \\(x + 1\\) and \\(x + 6\\). Write its area without brackets.",
    "options": [
      {
        "text": "\\(x^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 6\\). Multiplied the first terms and the last terms only, leaving out the two middle products \\(x × 6\\) and \\(1 × x\\). All four products count: \\((x + 1)(x + 6) = x^{2} + 6x + x + 6 = x^{2} + 7x + 6\\).",
        "misconceptionId": "G8-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(x^{2} + 7x + 6\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 1)(x + 6) = x^{2} + 6x + x + 6 = x^{2} + 7x + 6\\)."
      },
      {
        "text": "\\(x^{2} + 7x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 7x + 7\\). Added the constants \\(1\\) and \\(6\\) to make \\(7\\) instead of multiplying them. The constant is \\(1 × 6 = 6\\), so the area is \\(x^{2} + 7x + 6\\).",
        "misconceptionId": "G8-OPSWAP:w2-C"
      },
      {
        "text": "\\(2x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 7\\). Added the two sides \\(x + 1\\) and \\(x + 6\\) instead of multiplying them. An area is a product, so it is \\((x + 1)(x + 6) = x^{2} + 7x + 6\\).",
        "misconceptionId": "G8-OPSWAP:w2-D"
      }
    ],
    "retryHint": "List all four products first, then collect the middle terms.",
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w2-A",
        "description": "Chose \\(x^{2} + 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the first terms and the last terms only, leaving out the two middle products \\(x × 6\\) and \\(1 × x\\).",
        "remediation": "All four products count: \\((x + 1)(x + 6) = x^{2} + 6x + x + 6 = x^{2} + 7x + 6\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w2-C",
        "description": "Chose \\(x^{2} + 7x + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added the constants \\(1\\) and \\(6\\) to make \\(7\\) instead of multiplying them.",
        "remediation": "The constant is \\(1 × 6 = 6\\), so the area is \\(x^{2} + 7x + 6\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w2-D",
        "description": "Chose \\(2x + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added the two sides \\(x + 1\\) and \\(x + 6\\) instead of multiplying them.",
        "remediation": "An area is a product, so it is \\((x + 1)(x + 6) = x^{2} + 7x + 6\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(40 × 40 + 40 × 3 + 3 × 40 + 3 × 3\\).",
    "options": [
      {
        "text": "\\(1\\,849\\)",
        "correct": true,
        "feedback": "Correct. \\(40 × 40 = 1\\,600\\), \\(40 × 3 = 120\\) and \\(3 × 40 = 120\\), \\(3 × 3 = 9\\), so the total is \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\)."
      },
      {
        "text": "\\(1\\,729\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,729\\). Added just one of the two middle products, \\(1\\,600 + 120 + 9 = 1\\,729\\), and missed the second \\(120\\). Both are needed: \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\).",
        "misconceptionId": "G8-OTHER:w3-B"
      },
      {
        "text": "\\(1\\,609\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,609\\). Added only the first and last products, \\(1\\,600 + 9 = 1\\,609\\), and skipped the two products \\(40 × 3\\) and \\(3 × 40\\). All four are added: \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\).",
        "misconceptionId": "G8-PARTIAL:w3-C"
      },
      {
        "text": "\\(1\\,633\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,633\\). Wrote each \\(40 × 3\\) as \\(12\\), ignoring the zero in \\(40\\), so the sum was \\(1\\,600 + 12 + 12 + 9 = 1\\,633\\). Each of those products is \\(120\\): \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Work out each of the four products on its own, then add the four results.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-B",
        "description": "Chose \\(1\\,729\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added just one of the two middle products, \\(1\\,600 + 120 + 9 = 1\\,729\\), and missed the second \\(120\\).",
        "remediation": "Both are needed: \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:w3-C",
        "description": "Chose \\(1\\,609\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Added only the first and last products, \\(1\\,600 + 9 = 1\\,609\\), and skipped the two products \\(40 × 3\\) and \\(3 × 40\\).",
        "remediation": "All four are added: \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-D",
        "description": "Chose \\(1\\,633\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote each \\(40 × 3\\) as \\(12\\), ignoring the zero in \\(40\\), so the sum was \\(1\\,600 + 12 + 12 + 9 = 1\\,633\\).",
        "remediation": "Each of those products is \\(120\\): \\(1\\,600 + 120 + 120 + 9 = 1\\,849\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which of these divides \\(15p\\) exactly, with no remainder?",
    "options": [
      {
        "text": "\\(30p\\)",
        "correct": false,
        "feedback": "Chose \\(30p\\). Doubled \\(15p\\) to reach \\(30p\\), which is a multiple of \\(15p\\), not a divisor of it. A divisor must go into \\(15p\\) with nothing left over, as \\(15p ÷ 5p = 3\\) does.",
        "misconceptionId": "G8-FACTORTHM:w4-A"
      },
      {
        "text": "\\(4p\\)",
        "correct": false,
        "feedback": "Chose \\(4p\\). Kept the letter and tried \\(4\\) as the number part, but \\(4\\) does not divide \\(15\\) exactly, so \\(4p\\) leaves a remainder.",
        "misconceptionId": "G8-FACTORTHM:w4-B"
      },
      {
        "text": "\\(p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2}\\). Squared the letter because \\(p\\) divides \\(15p\\), but \\(15p\\) has only one \\(p\\), so \\(p^{2}\\) cannot go into it. A higher power of the letter is a multiple, not a divisor.",
        "misconceptionId": "G8-PARTIAL:w4-C"
      },
      {
        "text": "\\(5p\\)",
        "correct": true,
        "feedback": "Correct. \\(15p ÷ 5p = 3\\) with nothing left over, so \\(5p\\) divides \\(15p\\) exactly."
      }
    ],
    "retryHint": "Divide \\(15p\\) by each option and look for an answer that is a whole number with no letter left underneath.",
    "backward": "Stage 8 8Ae.03, taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORTHM:w4-A",
        "description": "Chose \\(30p\\)",
        "rootCause": "Factor Theorem Not Verified — Doubled \\(15p\\) to reach \\(30p\\), which is a multiple of \\(15p\\), not a divisor of it.",
        "remediation": "A divisor must go into \\(15p\\) with nothing left over, as \\(15p ÷ 5p = 3\\) does."
      },
      {
        "misconceptionId": "G8-FACTORTHM:w4-B",
        "description": "Chose \\(4p\\)",
        "rootCause": "Factor Theorem Not Verified — Kept the letter and tried \\(4\\) as the number part, but \\(4\\) does not divide \\(15\\) exactly, so \\(4p\\) leaves a remainder.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G8-PARTIAL:w4-C",
        "description": "Chose \\(p^{2}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the letter because \\(p\\) divides \\(15p\\), but \\(15p\\) has only one \\(p\\), so \\(p^{2}\\) cannot go into it.",
        "remediation": "A higher power of the letter is a multiple, not a divisor."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((q + 6)(q − 6)\\).",
    "options": [
      {
        "text": "\\(q^{2} + 36\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} + 36\\). Multiplied the last terms as if \\(6\\) and \\(−6\\) gave a positive product, but \\(6 × (−6) = −36\\). The two \\(q\\) terms cancel, so the result is \\(q^{2} − 36\\).",
        "misconceptionId": "G8-CANCEL:w5-A"
      },
      {
        "text": "\\(q^{2} − 36\\)",
        "correct": true,
        "feedback": "Correct. \\((q + 6)(q − 6) = q^{2} − 6q + 6q − 36 = q^{2} − 36\\)."
      },
      {
        "text": "\\(q^{2} − 12\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} − 12\\). Added the two 6s instead of multiplying them, since \\(6 + 6 = 12\\). The last term needs the product \\(6 × (−6) = −36\\), so the answer is \\(q^{2} − 36\\).",
        "misconceptionId": "G8-OPSWAP:w5-C"
      },
      {
        "text": "\\(q^{2} + 6q − 36\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} + 6q − 36\\). Kept the cross term \\(6q\\) but lost the cross term \\(−6q\\), which cancels it. Both are needed: \\((q + 6)(q − 6) = q^{2} − 6q + 6q − 36 = q^{2} − 36\\).",
        "misconceptionId": "G8-MIDDLE:w5-D"
      }
    ],
    "retryHint": "Multiply each term in the first bracket by each term in the second bracket, then collect the like terms.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CANCEL:w5-A",
        "description": "Chose \\(q^{2} + 36\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplied the last terms as if \\(6\\) and \\(−6\\) gave a positive product, but \\(6 × (−6) = −36\\).",
        "remediation": "The two \\(q\\) terms cancel, so the result is \\(q^{2} − 36\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w5-C",
        "description": "Chose \\(q^{2} − 12\\)",
        "rootCause": "Wrong Operation Substituted — Added the two 6s instead of multiplying them, since \\(6 + 6 = 12\\).",
        "remediation": "The last term needs the product \\(6 × (−6) = −36\\), so the answer is \\(q^{2} − 36\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w5-D",
        "description": "Chose \\(q^{2} + 6q − 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Kept the cross term \\(6q\\) but lost the cross term \\(−6q\\), which cancels it.",
        "remediation": "Both are needed: \\((q + 6)(q − 6) = q^{2} − 6q + 6q − 36 = q^{2} − 36\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((x + 9)(x + 2)\\).",
    "options": [
      {
        "text": "\\(x^{2} + 18\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 18\\). Multiplied the first terms and the last terms only, leaving out the two cross terms \\(2x\\) and \\(9x\\). All four products are needed: \\((x + 9)(x + 2) = x^{2} + 2x + 9x + 18 = x^{2} + 11x + 18\\).",
        "misconceptionId": "G8-MIDDLE:w6-A"
      },
      {
        "text": "\\(x^{2} + 11x + 11\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 11x + 11\\). Added the numbers \\(9\\) and \\(2\\) to make the constant \\(11\\), when the last terms must be multiplied: \\(9 × 2 = 18\\), so the constant is \\(18\\).",
        "misconceptionId": "G8-OTHER:w6-B"
      },
      {
        "text": "\\(x^{2} + 11x + 18\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 9)(x + 2) = x^{2} + 2x + 9x + 18 = x^{2} + 11x + 18\\), since \\(2x + 9x = 11x\\)."
      },
      {
        "text": "\\(x^{2} + 7x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 7x + 18\\). Subtracted \\(9 − 2\\) to make the middle coefficient \\(7\\), when both cross terms are added: \\(2x + 9x = 11x\\).",
        "misconceptionId": "G8-MIDDLE:w6-D"
      }
    ],
    "retryHint": "Multiply every term in the first bracket by every term in the second bracket, then collect the like terms.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:w6-A",
        "description": "Chose \\(x^{2} + 18\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Multiplied the first terms and the last terms only, leaving out the two cross terms \\(2x\\) and \\(9x\\).",
        "remediation": "All four products are needed: \\((x + 9)(x + 2) = x^{2} + 2x + 9x + 18 = x^{2} + 11x + 18\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w6-B",
        "description": "Chose \\(x^{2} + 11x + 11\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the numbers \\(9\\) and \\(2\\) to make the constant \\(11\\), when the last terms must be multiplied: \\(9 × 2 = 18\\), so the constant is \\(18\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-MIDDLE:w6-D",
        "description": "Chose \\(x^{2} + 7x + 18\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Subtracted \\(9 − 2\\) to make the middle coefficient \\(7\\), when both cross terms are added: \\(2x + 9x = 11x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Write \\(3 × 2y × 5\\) as a single term.",
    "options": [
      {
        "text": "\\(10y\\)",
        "correct": false,
        "feedback": "Chose \\(10y\\). Added the numbers \\(3\\), \\(2\\) and \\(5\\) instead of multiplying them. Multiplying gives \\(3 × 2 × 5 = 30\\), so the term is \\(30y\\).",
        "misconceptionId": "G8-OPSWAP:w7-A"
      },
      {
        "text": "\\(15y\\)",
        "correct": false,
        "feedback": "Chose \\(15y\\). Multiplied \\(3\\) by \\(5\\) and left out the \\(2\\) that sits beside \\(y\\). All three numbers multiply: \\(3 × 5 = 15\\) and \\(15 × 2 = 30\\), so the term is \\(30y\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(6y\\)",
        "correct": false,
        "feedback": "Chose \\(6y\\). Multiplied \\(3\\) by \\(2\\) and then left out the \\(5\\). All three numbers multiply: \\(3 × 2 = 6\\) and \\(6 × 5 = 30\\), so the term is \\(30y\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(30y\\)",
        "correct": true,
        "feedback": "Correct. The numbers multiply and the letter stays: \\(3 × 2y × 5 = 3 × 2 × 5 × y = 30y\\)."
      }
    ],
    "retryHint": "Multiply every number in the product together, then write the letter once beside the result.",
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:w7-A",
        "description": "Chose \\(10y\\)",
        "rootCause": "Wrong Operation Substituted — Added the numbers \\(3\\), \\(2\\) and \\(5\\) instead of multiplying them.",
        "remediation": "Multiplying gives \\(3 × 2 × 5 = 30\\), so the term is \\(30y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-B",
        "description": "Chose \\(15y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3\\) by \\(5\\) and left out the \\(2\\) that sits beside \\(y\\).",
        "remediation": "All three numbers multiply: \\(3 × 5 = 15\\) and \\(15 × 2 = 30\\), so the term is \\(30y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-C",
        "description": "Chose \\(6y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3\\) by \\(2\\) and then left out the \\(5\\).",
        "remediation": "All three numbers multiply: \\(3 × 2 = 6\\) and \\(6 × 5 = 30\\), so the term is \\(30y\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\(7(2x + 3)\\).",
    "options": [
      {
        "text": "\\(14x + 21\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 2x = 14x\\) and \\(7 × 3 = 21\\), so \\(7(2x + 3) = 14x + 21\\)."
      },
      {
        "text": "\\(2x + 10\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 10\\). Added \\(7\\) to the \\(3\\) and left \\(2x\\) alone, as though the \\(7\\) were a sum with the bracket. The \\(7\\) is a multiplier: \\(7 × 2x = 14x\\) and \\(7 × 3 = 21\\).",
        "misconceptionId": "G8-MULTIPLIER:w8-B"
      },
      {
        "text": "\\(21x + 14\\)",
        "correct": false,
        "feedback": "Chose \\(21x + 14\\). Swapped the two products, so \\(7 × 3 = 21\\) went with \\(x\\) and \\(7 × 2 = 14\\) went with the number. Each product stays with its own term.",
        "misconceptionId": "G8-SWAP:w8-C"
      },
      {
        "text": "\\(14x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(14x + 3\\). Multiplied only the first term by \\(7\\) and left the \\(3\\) alone, but the \\(7\\) multiplies every term in the bracket, and \\(7 × 3 = 21\\).",
        "misconceptionId": "G8-PARTIAL:w8-D"
      }
    ],
    "retryHint": "Multiply the \\(7\\) by each term inside the bracket in turn, keeping each answer with its own letter or number.",
    "backward": "Stage 8 8Ae.03, the distributive law with a single term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLIER:w8-B",
        "description": "Chose \\(2x + 10\\)",
        "rootCause": "Percentage Multiplier Misapplied — Added \\(7\\) to the \\(3\\) and left \\(2x\\) alone, as though the \\(7\\) were a sum with the bracket.",
        "remediation": "The \\(7\\) is a multiplier: \\(7 × 2x = 14x\\) and \\(7 × 3 = 21\\)."
      },
      {
        "misconceptionId": "G8-SWAP:w8-C",
        "description": "Chose \\(21x + 14\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two products, so \\(7 × 3 = 21\\) went with \\(x\\) and \\(7 × 2 = 14\\) went with the number.",
        "remediation": "Each product stays with its own term."
      },
      {
        "misconceptionId": "G8-PARTIAL:w8-D",
        "description": "Chose \\(14x + 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term by \\(7\\) and left the \\(3\\) alone, but the \\(7\\) multiplies every term in the bracket, and \\(7 × 3 = 21\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "In the list \\(7x\\), \\(12y\\), \\(−x\\), \\(x^{2}\\), \\(8x\\), how many terms are like \\(9x\\)?",
    "options": [
      {
        "text": "\\(2\\) terms",
        "correct": false,
        "feedback": "Chose \\(2\\) terms. Left out \\(−x\\) because of its minus sign, as if a sign made it a different kind of term. A sign does not change the kind: \\(−x\\) is \\(−1\\) times \\(x\\), so \\(7x\\), \\(−x\\) and \\(8x\\) are all like \\(9x\\), which is \\(3\\) terms.",
        "misconceptionId": "G8-SIGN:d1-A"
      },
      {
        "text": "\\(3\\) terms",
        "correct": true,
        "feedback": "Correct. Like terms have the same letter to the same power, whatever the coefficient or sign. So \\(7x\\), \\(−x\\) and \\(8x\\) are like \\(9x\\), while \\(12y\\) has another letter and \\(x^{2}\\) has another power, which gives \\(3\\) terms."
      },
      {
        "text": "\\(4\\) terms",
        "correct": false,
        "feedback": "Chose \\(4\\) terms. Counted \\(x^{2}\\) as well because it contains the letter \\(x\\). But \\(x^{2}\\) is \\(x\\) times \\(x\\), a different power, so it is not like \\(9x\\). Only \\(7x\\), \\(−x\\) and \\(8x\\) are like \\(9x\\), which is \\(3\\) terms.",
        "misconceptionId": "G8-COUNT:d1-C"
      },
      {
        "text": "\\(5\\) terms",
        "correct": false,
        "feedback": "Chose \\(5\\) terms. Counted every term in the list because each one has a letter. Like terms need the same letter to the same power as \\(9x\\), and \\(12y\\) and \\(x^{2}\\) fail that test, so the count is \\(3\\) terms.",
        "misconceptionId": "G8-PARTIAL:d1-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d1-A",
        "description": "Chose \\(2\\) terms",
        "rootCause": "Sign Error (Negative Numbers) — Left out \\(−x\\) because of its minus sign, as if a sign made it a different kind of term.",
        "remediation": "A sign does not change the kind: \\(−x\\) is \\(−1\\) times \\(x\\), so \\(7x\\), \\(−x\\) and \\(8x\\) are all like \\(9x\\), which is \\(3\\) terms."
      },
      {
        "misconceptionId": "G8-COUNT:d1-C",
        "description": "Chose \\(4\\) terms",
        "rootCause": "Counting Off-By-One — Counted \\(x^{2}\\) as well because it contains the letter \\(x\\).",
        "remediation": "But \\(x^{2}\\) is \\(x\\) times \\(x\\), a different power, so it is not like \\(9x\\). Only \\(7x\\), \\(−x\\) and \\(8x\\) are like \\(9x\\), which is \\(3\\) terms."
      },
      {
        "misconceptionId": "G8-PARTIAL:d1-D",
        "description": "Chose \\(5\\) terms",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted every term in the list because each one has a letter.",
        "remediation": "Like terms need the same letter to the same power as \\(9x\\), and \\(12y\\) and \\(x^{2}\\) fail that test, so the count is \\(3\\) terms."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((x + 4)(x − 1)\\).",
    "options": [
      {
        "text": "\\(x^{2} + 3x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 3x + 4\\). Multiplied \\(4\\) by \\(−1\\) and gave the product a plus sign, forgetting that \\(4 × (−1) = −4\\). The constant is \\(−4\\), so \\((x + 4)(x − 1) = x^{2} − x + 4x − 4 = x^{2} + 3x − 4\\).",
        "misconceptionId": "G8-SIGN:d2-A"
      },
      {
        "text": "\\(x^{2} − x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − x + 4\\). Multiplied the second bracket by \\(x\\) only and then added the \\(4\\) unchanged, so the \\(4\\) never met the \\(−1\\). Every term of one bracket multiplies every term of the other: \\((x + 4)(x − 1) = x^{2} − x + 4x − 4\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(x^{2} − 3x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x − 4\\). Combined the middle terms \\(−x\\) and \\(4x\\) with the wrong sign on the \\(4x\\). They give \\(−x + 4x = 3x\\), so the middle term is +\\(3x\\).",
        "misconceptionId": "G8-MIDDLE:d2-C"
      },
      {
        "text": "\\(x^{2} + 3x − 4\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 4)(x − 1) = x^{2} − x + 4x − 4 = x^{2} + 3x − 4\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d2-A",
        "description": "Chose \\(x^{2} + 3x + 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(4\\) by \\(−1\\) and gave the product a plus sign, forgetting that \\(4 × (−1) = −4\\).",
        "remediation": "The constant is \\(−4\\), so \\((x + 4)(x − 1) = x^{2} − x + 4x − 4 = x^{2} + 3x − 4\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-B",
        "description": "Chose \\(x^{2} − x + 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the second bracket by \\(x\\) only and then added the \\(4\\) unchanged, so the \\(4\\) never met the \\(−1\\).",
        "remediation": "Every term of one bracket multiplies every term of the other: \\((x + 4)(x − 1) = x^{2} − x + 4x − 4\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d2-C",
        "description": "Chose \\(x^{2} − 3x − 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Combined the middle terms \\(−x\\) and \\(4x\\) with the wrong sign on the \\(4x\\).",
        "remediation": "They give \\(−x + 4x = 3x\\), so the middle term is +\\(3x\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(52^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(2\\,504\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,504\\). Squared \\(50\\) and \\(2\\) separately and added them, \\(50^{2} + 2^{2} = 2\\,500 + 4 = 2\\,504\\), so the middle term \\(2 × 50 × 2 = 200\\) was left out. The full working is \\(2\\,500 + 200 + 4 = 2\\,704\\).",
        "misconceptionId": "G8-MIDDLE:d3-A"
      },
      {
        "text": "\\(2\\,604\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,604\\). Added the middle term once, \\(50 × 2 = 100\\), so the sum was \\(2\\,500 + 100 + 4 = 2\\,604\\), instead of doubling it. The middle term is \\(2 × 50 × 2 = 200\\), which gives \\(2\\,500 + 200 + 4 = 2\\,704\\).",
        "misconceptionId": "G8-OPSWAP:d3-B"
      },
      {
        "text": "\\(2\\,704\\)",
        "correct": true,
        "feedback": "Correct. \\(52 = 50 + 2\\), so \\(52^{2} = (50 + 2)^{2} = 50^{2} + 2 × 50 × 2 + 2^{2} = 2\\,500 + 200 + 4 = 2\\,704\\)."
      },
      {
        "text": "\\(2\\,696\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,696\\). Subtracted the last square, \\(2\\,500 + 200 − 4 = 2\\,696\\), as if \\(52\\) were \\(50 − 2\\). But \\(52\\) is \\(50 + 2\\), so the last term \\(2^{2}\\) is added: \\(2\\,500 + 200 + 4 = 2\\,704\\).",
        "misconceptionId": "G8-OTHER:d3-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1 covered squares of numbers; using the square of a sum on a number such as \\(52\\) is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d3-A",
        "description": "Chose \\(2\\,504\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared \\(50\\) and \\(2\\) separately and added them, \\(50^{2} + 2^{2} = 2\\,500 + 4 = 2\\,504\\), so the middle term \\(2 × 50 × 2 = 200\\) was left out.",
        "remediation": "The full working is \\(2\\,500 + 200 + 4 = 2\\,704\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d3-B",
        "description": "Chose \\(2\\,604\\)",
        "rootCause": "Wrong Operation Substituted — Added the middle term once, \\(50 × 2 = 100\\), so the sum was \\(2\\,500 + 100 + 4 = 2\\,604\\), instead of doubling it.",
        "remediation": "The middle term is \\(2 × 50 × 2 = 200\\), which gives \\(2\\,500 + 200 + 4 = 2\\,704\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-D",
        "description": "Chose \\(2\\,696\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the last square, \\(2\\,500 + 200 − 4 = 2\\,696\\), as if \\(52\\) were \\(50 − 2\\).",
        "remediation": "But \\(52\\) is \\(50 + 2\\), so the last term \\(2^{2}\\) is added: \\(2\\,500 + 200 + 4 = 2\\,704\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which of these is a factor of \\(6x^{2}y\\)?",
    "options": [
      {
        "text": "\\(3xy\\)",
        "correct": true,
        "feedback": "Correct. \\(6x^{2}y ÷ 3xy = 2x\\) with nothing left over, so \\(3xy\\) is a factor of \\(6x^{2}y\\)."
      },
      {
        "text": "\\(12x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(12x^{2}y\\). Doubled \\(6x^{2}y\\) to reach \\(12x^{2}y\\), which is a multiple of it, and a factor cannot be bigger than the expression. \\(12x^{2}y\\) does not divide \\(6x^{2}y\\) exactly.",
        "misconceptionId": "G8-COMPARE:d4-B"
      },
      {
        "text": "\\(4xy\\)",
        "correct": false,
        "feedback": "Chose \\(4xy\\). Tried \\(4\\) as the number part, keeping the letters \\(x\\) and \\(y\\), but \\(4\\) does not divide \\(6\\) exactly, so \\(4xy\\) does not divide \\(6x^{2}y\\).",
        "misconceptionId": "G8-RATIO:d4-C"
      },
      {
        "text": "\\(x^{3}y\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3}y\\). Raised the power of \\(x\\) from \\(2\\) to \\(3\\), mixing up a factor with a multiple, since \\(x^{3}\\) is a multiple of \\(x^{2}\\). Because \\(6x^{2}y\\) has only two \\(x\\)'s multiplied together, \\(x^{3}y\\) cannot divide it.",
        "misconceptionId": "G8-INDEX:d4-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d4-B",
        "description": "Chose \\(12x^{2}y\\)",
        "rootCause": "Values Not Actually Compared — Doubled \\(6x^{2}y\\) to reach \\(12x^{2}y\\), which is a multiple of it, and a factor cannot be bigger than the expression.",
        "remediation": "\\(12x^{2}y\\) does not divide \\(6x^{2}y\\) exactly."
      },
      {
        "misconceptionId": "G8-RATIO:d4-C",
        "description": "Chose \\(4xy\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Tried \\(4\\) as the number part, keeping the letters \\(x\\) and \\(y\\), but \\(4\\) does not divide \\(6\\) exactly, so \\(4xy\\) does not divide \\(6x^{2}y\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G8-INDEX:d4-D",
        "description": "Chose \\(x^{3}y\\)",
        "rootCause": "Exponent Rule Confused — Raised the power of \\(x\\) from \\(2\\) to \\(3\\), mixing up a factor with a multiple, since \\(x^{3}\\) is a multiple of \\(x^{2}\\).",
        "remediation": "Because \\(6x^{2}y\\) has only two \\(x\\)'s multiplied together, \\(x^{3}y\\) cannot divide it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(x^{2} − 49\\). Write your answer as a product.",
    "options": [
      {
        "text": "\\((x − 7)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 7)^{2}\\). Wrote the answer as a square of one bracket, but \\((x − 7)^{2} = x^{2} − 14x + 49\\) has a middle term. The two brackets need opposite signs, so \\(x^{2} − 49 = (x + 7)(x − 7)\\).",
        "misconceptionId": "G8-MIDDLE:d5-A"
      },
      {
        "text": "\\((x + 49)(x − 49)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 49)(x − 49)\\). Put \\(49\\) itself in the brackets instead of the number that multiplies by itself to give \\(49\\). Since \\(49 × 49 = 2\\,401\\), the brackets give \\((x + 49)(x − 49) = x^{2} − 2\\,401\\). The number needed is \\(7\\).",
        "misconceptionId": "G8-WRONGOP:d5-B"
      },
      {
        "text": "\\(x(x − 49)\\)",
        "correct": false,
        "feedback": "Chose \\(x(x − 49)\\). Took \\(x\\) out of \\(x^{2}\\) and left the \\(49\\) alone, but \\(x(x − 49) = x^{2} − 49x\\). The number \\(49\\) has no factor \\(x\\), so nothing can be taken out; use \\(x^{2} − 49 = (x + 7)(x − 7)\\).",
        "misconceptionId": "G8-OTHER:d5-C"
      },
      {
        "text": "\\((x + 7)(x − 7)\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\), so \\(x^{2} − 49 = x^{2} − 7^{2} = (x + 7)(x − 7)\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d5-A",
        "description": "Chose \\((x − 7)^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Wrote the answer as a square of one bracket, but \\((x − 7)^{2} = x^{2} − 14x + 49\\) has a middle term.",
        "remediation": "The two brackets need opposite signs, so \\(x^{2} − 49 = (x + 7)(x − 7)\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d5-B",
        "description": "Chose \\((x + 49)(x − 49)\\)",
        "rootCause": "Wrong Operation Substituted — Put \\(49\\) itself in the brackets instead of the number that multiplies by itself to give \\(49\\).",
        "remediation": "Since \\(49 × 49 = 2\\,401\\), the brackets give \\((x + 49)(x − 49) = x^{2} − 2\\,401\\). The number needed is \\(7\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d5-C",
        "description": "Chose \\(x(x − 49)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(x\\) out of \\(x^{2}\\) and left the \\(49\\) alone, but \\(x(x − 49) = x^{2} − 49x\\).",
        "remediation": "The number \\(49\\) has no factor \\(x\\), so nothing can be taken out; use \\(x^{2} − 49 = (x + 7)(x − 7)\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Expand \\((x + 4)(x + 2)\\), then find its value when \\(x = 3\\).",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Substituted \\(x = 3\\) into the term \\(6x\\) as just \\(6\\), without multiplying, so \\(9 + 6 + 8 = 23\\). The term \\(6x\\) is worth \\(6 × 3 = 18\\), so the value is \\(9 + 18 + 8 = 35\\).",
        "misconceptionId": "G8-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 4)(x + 2) = x^{2} + 2x + 4x + 8 = x^{2} + 6x + 8\\), and at \\(x = 3\\) this is \\(3^{2} + 6 × 3 + 8 = 9 + 18 + 8 = 35\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Expanded as \\(x^{2} + 8\\), leaving out the middle term \\(6x\\), so the value came to \\(3^{2} + 8 = 9 + 8 = 17\\). The cross terms \\(2x\\) and \\(4x\\) are needed: \\((x + 4)(x + 2) = x^{2} + 6x + 8\\).",
        "misconceptionId": "G8-MIDDLE:d6-C"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Expanded to \\(x^{2} + 6x\\) and left out the constant \\(4 × 2 = 8\\), so the value came to \\(9 + 18 = 27\\). Adding the constant gives \\(9 + 18 + 8 = 35\\).",
        "misconceptionId": "G8-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d6-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Substituted \\(x = 3\\) into the term \\(6x\\) as just \\(6\\), without multiplying, so \\(9 + 6 + 8 = 23\\).",
        "remediation": "The term \\(6x\\) is worth \\(6 × 3 = 18\\), so the value is \\(9 + 18 + 8 = 35\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d6-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Expanded as \\(x^{2} + 8\\), leaving out the middle term \\(6x\\), so the value came to \\(3^{2} + 8 = 9 + 8 = 17\\).",
        "remediation": "The cross terms \\(2x\\) and \\(4x\\) are needed: \\((x + 4)(x + 2) = x^{2} + 6x + 8\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d6-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Expanded to \\(x^{2} + 6x\\) and left out the constant \\(4 × 2 = 8\\), so the value came to \\(9 + 18 = 27\\).",
        "remediation": "Adding the constant gives \\(9 + 18 + 8 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Simplify \\(9x + 4 − 3x − 11\\) by collecting like terms.",
    "options": [
      {
        "text": "\\(6x − 7\\)",
        "correct": true,
        "feedback": "Correct. The \\(x\\) terms give \\(9x − 3x = 6x\\) and the constants give \\(4 − 11 = −7\\), so \\(9x + 4 − 3x − 11 = 6x − 7\\)."
      },
      {
        "text": "\\(12x − 7\\)",
        "correct": false,
        "feedback": "Chose \\(12x − 7\\). Added \\(3x\\) to \\(9x\\) although the sign in front of \\(3x\\) is minus. The \\(x\\) terms are \\(9x − 3x = 6x\\), so the result is \\(6x − 7\\).",
        "misconceptionId": "G8-SIGN:d7-B"
      },
      {
        "text": "\\(6x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 7\\). Subtracted \\(4\\) from \\(11\\) and wrote the answer as positive, but the constants are +\\(4\\) and \\(−11\\). They combine as \\(4 − 11 = −7\\), so the result is \\(6x − 7\\).",
        "misconceptionId": "G8-OTHER:d7-C"
      },
      {
        "text": "\\(6x + 15\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 15\\). Dropped the minus sign in front of \\(11\\) and added \\(4\\) and \\(11\\). The constants are \\(4 − 11 = −7\\), so the result is \\(6x − 7\\).",
        "misconceptionId": "G8-SIGN:d7-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d7-B",
        "description": "Chose \\(12x − 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(3x\\) to \\(9x\\) although the sign in front of \\(3x\\) is minus.",
        "remediation": "The \\(x\\) terms are \\(9x − 3x = 6x\\), so the result is \\(6x − 7\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d7-C",
        "description": "Chose \\(6x + 7\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted \\(4\\) from \\(11\\) and wrote the answer as positive, but the constants are +\\(4\\) and \\(−11\\).",
        "remediation": "They combine as \\(4 − 11 = −7\\), so the result is \\(6x − 7\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d7-D",
        "description": "Chose \\(6x + 15\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign in front of \\(11\\) and added \\(4\\) and \\(11\\).",
        "remediation": "The constants are \\(4 − 11 = −7\\), so the result is \\(6x − 7\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Write \\((x + 7)(x − 3)\\) as \\(x^{2}\\) plus a middle term plus a constant. Which expression is it?",
    "options": [
      {
        "text": "\\(x^{2} + 10x − 21\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 10x − 21\\). Added \\(7\\) and \\(3\\) for the middle term and dropped the minus sign of \\(−3\\). The numbers to add are \\(7\\) and \\(−3\\): \\(7 + (−3) = 4\\), so the middle term is \\(4x\\).",
        "misconceptionId": "G8-MIDDLE:d8-A"
      },
      {
        "text": "\\(x^{2} + 4x + 21\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4x + 21\\). Multiplied \\(7\\) by \\(3\\) and ignored the minus sign on the \\(3\\), giving +\\(21\\). The constant is \\(7 × (−3) = −21\\).",
        "misconceptionId": "G8-SIGN:d8-B"
      },
      {
        "text": "\\(x^{2} + 4x − 21\\)",
        "correct": true,
        "feedback": "Correct. The middle coefficient is \\(7 + (−3) = 4\\) and the constant is \\(7 × (−3) = −21\\), so \\((x + 7)(x − 3) = x^{2} + 4x − 21\\)."
      },
      {
        "text": "\\(x^{2} + 4x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4x + 4\\). Used the sum \\(4\\) for the constant as well as for the middle term. The constant is the product, \\(7 × (−3) = −21\\), not the sum.",
        "misconceptionId": "G8-MIDDLE:d8-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d8-A",
        "description": "Chose \\(x^{2} + 10x − 21\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Added \\(7\\) and \\(3\\) for the middle term and dropped the minus sign of \\(−3\\).",
        "remediation": "The numbers to add are \\(7\\) and \\(−3\\): \\(7 + (−3) = 4\\), so the middle term is \\(4x\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d8-B",
        "description": "Chose \\(x^{2} + 4x + 21\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(7\\) by \\(3\\) and ignored the minus sign on the \\(3\\), giving +\\(21\\).",
        "remediation": "The constant is \\(7 × (−3) = −21\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d8-D",
        "description": "Chose \\(x^{2} + 4x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Used the sum \\(4\\) for the constant as well as for the middle term.",
        "remediation": "The constant is the product, \\(7 × (−3) = −21\\), not the sum."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(48 × 52\\) without a calculator.",
    "options": [
      {
        "text": "\\(2\\,500\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,500\\). Squared the number halfway between, \\(50 × 50 = 2\\,500\\), and stopped, as if \\(48 × 52\\) were \\(50 × 50\\). The gap of \\(2\\) on each side takes \\(2^{2} = 4\\) off: \\(2\\,500 − 4 = 2\\,496\\).",
        "misconceptionId": "G8-SOLVEEND:d9-A"
      },
      {
        "text": "\\(2\\,504\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,504\\). Added the square of the gap, \\(2\\,500 + 4 = 2\\,504\\), where it must be taken away. \\((50 − 2)(50 + 2) = 50^{2} − 2^{2} = 2\\,500 − 4 = 2\\,496\\).",
        "misconceptionId": "G8-OTHER:d9-B"
      },
      {
        "text": "\\(2\\,496\\)",
        "correct": true,
        "feedback": "Correct. \\(48 = 50 − 2\\) and \\(52 = 50 + 2\\), so \\(48 × 52 = (50 − 2)(50 + 2) = 50^{2} − 2^{2} = 2\\,500 − 4 = 2\\,496\\)."
      },
      {
        "text": "\\(2\\,498\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,498\\). Subtracted the gap \\(2\\) itself instead of its square, \\(2\\,500 − 2 = 2\\,498\\). The gap is squared first, \\(2^{2} = 4\\), so \\(2\\,500 − 4 = 2\\,496\\).",
        "misconceptionId": "G8-WRONGOP:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLVEEND:d9-A",
        "description": "Chose \\(2\\,500\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Squared the number halfway between, \\(50 × 50 = 2\\,500\\), and stopped, as if \\(48 × 52\\) were \\(50 × 50\\).",
        "remediation": "The gap of \\(2\\) on each side takes \\(2^{2} = 4\\) off: \\(2\\,500 − 4 = 2\\,496\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d9-B",
        "description": "Chose \\(2\\,504\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the square of the gap, \\(2\\,500 + 4 = 2\\,504\\), where it must be taken away.",
        "remediation": "\\((50 − 2)(50 + 2) = 50^{2} − 2^{2} = 2\\,500 − 4 = 2\\,496\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d9-D",
        "description": "Chose \\(2\\,498\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the gap \\(2\\) itself instead of its square, \\(2\\,500 − 2 = 2\\,498\\).",
        "remediation": "The gap is squared first, \\(2^{2} = 4\\), so \\(2\\,500 − 4 = 2\\,496\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Find the highest common factor of \\(12x\\) and \\(18x^{2}\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Found the highest common factor of \\(12\\) and \\(18\\) only and ignored the letter, but both terms contain \\(x\\). Since \\(12x = 6x × 2\\) and \\(18x^{2} = 6x × 3x\\), the shared factor is \\(6x\\).",
        "misconceptionId": "G8-FACTORISE:d10-A"
      },
      {
        "text": "\\(x\\)",
        "correct": false,
        "feedback": "Chose \\(x\\). Took the letter that both terms share and left out the number, but \\(6\\) divides \\(12\\) and \\(18\\) as well. Since \\(12x = 6x × 2\\), the number \\(6\\) belongs in the answer.",
        "misconceptionId": "G8-RATIO:d10-B"
      },
      {
        "text": "\\(36x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(36x^{2}\\). Worked out the lowest common multiple of \\(12\\) and \\(18\\), which is \\(36\\), and used the higher power \\(x^{2}\\), but a common factor must divide both terms. \\(36x^{2} ÷ 12x = 3x\\) shows it is a multiple of \\(12x\\) instead.",
        "misconceptionId": "G8-INDEX:d10-C"
      },
      {
        "text": "\\(6x\\)",
        "correct": true,
        "feedback": "Correct. The largest number dividing \\(12\\) and \\(18\\) is \\(6\\), and the most \\(x\\) that both terms share is \\(x\\), so the factor is \\(6x\\): \\(12x ÷ 6x = 2\\) and \\(18x^{2} ÷ 6x = 3x\\)."
      }
    ],
    "backward": "Stage 8 8Ae.03, the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORISE:d10-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Factorisation Not Finished — Found the highest common factor of \\(12\\) and \\(18\\) only and ignored the letter, but both terms contain \\(x\\).",
        "remediation": "Since \\(12x = 6x × 2\\) and \\(18x^{2} = 6x × 3x\\), the shared factor is \\(6x\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d10-B",
        "description": "Chose \\(x\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Took the letter that both terms share and left out the number, but \\(6\\) divides \\(12\\) and \\(18\\) as well.",
        "remediation": "Since \\(12x = 6x × 2\\), the number \\(6\\) belongs in the answer."
      },
      {
        "misconceptionId": "G8-INDEX:d10-C",
        "description": "Chose \\(36x^{2}\\)",
        "rootCause": "Exponent Rule Confused — Worked out the lowest common multiple of \\(12\\) and \\(18\\), which is \\(36\\), and used the higher power \\(x^{2}\\), but a common factor must divide both terms.",
        "remediation": "\\(36x^{2} ÷ 12x = 3x\\) shows it is a multiple of \\(12x\\) instead."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(y^{2} + 10y + 25\\).",
    "options": [
      {
        "text": "\\((y − 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((y − 5)^{2}\\). Put a minus sign inside the square although the middle term \\(10y\\) is positive. Since \\((y − 5)^{2} = y^{2} − 10y + 25\\), the sign is wrong; the square needs a plus.",
        "misconceptionId": "G8-MIDDLE:d11-A"
      },
      {
        "text": "\\((y + 5)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 = 25\\) and \\(5 + 5 = 10\\), so \\(y^{2} + 10y + 25 = (y + 5)(y + 5) = (y + 5)^{2}\\)."
      },
      {
        "text": "\\((y + 25)(y + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 25)(y + 1)\\). Picked two numbers that multiply to \\(25\\) but add to \\(26\\), not \\(10\\). Indeed \\((y + 25)(y + 1) = y^{2} + 26y + 25\\), so the middle term does not match.",
        "misconceptionId": "G8-FACTORPAIR:d11-C"
      },
      {
        "text": "\\((y + 10)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((y + 10)^{2}\\). Used the whole middle coefficient \\(10\\) in the bracket instead of half of it. Since \\((y + 10)^{2} = y^{2} + 20y + 100\\), the middle term and the last term are both too big.",
        "misconceptionId": "G8-QUADRATIC:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d11-A",
        "description": "Chose \\((y − 5)^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Put a minus sign inside the square although the middle term \\(10y\\) is positive.",
        "remediation": "Since \\((y − 5)^{2} = y^{2} − 10y + 25\\), the sign is wrong; the square needs a plus."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:d11-C",
        "description": "Chose \\((y + 25)(y + 1)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that multiply to \\(25\\) but add to \\(26\\), not \\(10\\).",
        "remediation": "Indeed \\((y + 25)(y + 1) = y^{2} + 26y + 25\\), so the middle term does not match."
      },
      {
        "misconceptionId": "G8-QUADRATIC:d11-D",
        "description": "Chose \\((y + 10)^{2}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Used the whole middle coefficient \\(10\\) in the bracket instead of half of it.",
        "remediation": "Since \\((y + 10)^{2} = y^{2} + 20y + 100\\), the middle term and the last term are both too big."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Work out \\(52^{2} − 48^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": true,
        "feedback": "Correct. \\(52^{2} − 48^{2} = (52 + 48)(52 − 48) = 100 × 4 = 400\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Found the sum \\(52 + 48 = 100\\) and stopped, leaving out the second factor \\(52 − 48\\). Multiplying both factors gives \\(100 × 4 = 400\\).",
        "misconceptionId": "G8-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Squared the difference \\(52 − 48 = 4\\) to get \\(4^{2} = 16\\), but the difference of two squares is not the square of the difference. The two factors must be multiplied: \\((52 + 48)(52 − 48) = 100 × 4 = 400\\).",
        "misconceptionId": "G8-IDENTITY:d12-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Found the difference \\(52 − 48 = 4\\) and stopped, leaving out the first factor \\(52 + 48\\). Multiplying both factors gives \\(4 × 100 = 400\\).",
        "misconceptionId": "G8-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d12-B",
        "description": "Chose \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the sum \\(52 + 48 = 100\\) and stopped, leaving out the second factor \\(52 − 48\\).",
        "remediation": "Multiplying both factors gives \\(100 × 4 = 400\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d12-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Algebraic Identity Misapplied — Squared the difference \\(52 − 48 = 4\\) to get \\(4^{2} = 16\\), but the difference of two squares is not the square of the difference.",
        "remediation": "The two factors must be multiplied: \\((52 + 48)(52 − 48) = 100 × 4 = 400\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d12-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the difference \\(52 − 48 = 4\\) and stopped, leaving out the first factor \\(52 + 48\\).",
        "remediation": "Multiplying both factors gives \\(4 × 100 = 400\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Multiply \\(7x\\) by \\(3x\\).",
    "options": [
      {
        "text": "\\(10x\\)",
        "correct": false,
        "feedback": "Chose \\(10x\\). Added the coefficients \\(7\\) and \\(3\\) and kept a single \\(x\\). The coefficients multiply, \\(7 × 3 = 21\\), and \\(x × x = x^{2}\\), so the product is \\(21x^{2}\\).",
        "misconceptionId": "G8-DEGREE:d13-A"
      },
      {
        "text": "\\(21x\\)",
        "correct": false,
        "feedback": "Chose \\(21x\\). Multiplied \\(7\\) by \\(3\\) correctly but left the letter as \\(x\\). Since \\(x × x = x^{2}\\), the product is \\(21x^{2}\\).",
        "misconceptionId": "G8-OTHER:d13-B"
      },
      {
        "text": "\\(10x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{2}\\). Added the coefficients \\(7\\) and \\(3\\) and then wrote the letter as \\(x^{2}\\). The coefficients multiply, so \\(7 × 3 = 21\\) and the product is \\(21x^{2}\\).",
        "misconceptionId": "G8-DEGREE:d13-C"
      },
      {
        "text": "\\(21x^{2}\\)",
        "correct": true,
        "feedback": "Correct. The coefficients multiply and equal letters add their powers: \\(7x × 3x = 7 × 3 × x × x = 21x^{2}\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d13-A",
        "description": "Chose \\(10x\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added the coefficients \\(7\\) and \\(3\\) and kept a single \\(x\\).",
        "remediation": "The coefficients multiply, \\(7 × 3 = 21\\), and \\(x × x = x^{2}\\), so the product is \\(21x^{2}\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d13-B",
        "description": "Chose \\(21x\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(7\\) by \\(3\\) correctly but left the letter as \\(x\\).",
        "remediation": "Since \\(x × x = x^{2}\\), the product is \\(21x^{2}\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:d13-C",
        "description": "Chose \\(10x^{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added the coefficients \\(7\\) and \\(3\\) and then wrote the letter as \\(x^{2}\\).",
        "remediation": "The coefficients multiply, so \\(7 × 3 = 21\\) and the product is \\(21x^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((p + 7)^{2}\\).",
    "options": [
      {
        "text": "\\(p^{2} + 49\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} + 49\\). Squared each term separately and left out the middle term. Squaring a bracket multiplies it by itself: \\((p + 7)^{2} = (p + 7)(p + 7) = p^{2} + 7p + 7p + 49 = p^{2} + 14p + 49\\).",
        "misconceptionId": "G8-MIDDLE:d14-A"
      },
      {
        "text": "\\(p^{2} + 14p + 49\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 7)^{2} = (p + 7)(p + 7) = p^{2} + 7p + 7p + 49 = p^{2} + 14p + 49\\)."
      },
      {
        "text": "\\(p^{2} + 14p + 14\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} + 14p + 14\\). Doubled the \\(7\\) to get the constant \\(14\\) instead of squaring it. The constant is \\(7^{2} = 49\\), so the expansion is \\(p^{2} + 14p + 49\\).",
        "misconceptionId": "G8-OPSWAP:d14-C"
      },
      {
        "text": "\\(p^{2} + 7p + 49\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} + 7p + 49\\). Counted the middle product \\(p × 7\\) once, forgetting that it appears twice, as \\(p × 7\\) and \\(7 × p\\). Together they make \\(7p + 7p = 14p\\).",
        "misconceptionId": "G8-COUNT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d14-A",
        "description": "Chose \\(p^{2} + 49\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared each term separately and left out the middle term.",
        "remediation": "Squaring a bracket multiplies it by itself: \\((p + 7)^{2} = (p + 7)(p + 7) = p^{2} + 7p + 7p + 49 = p^{2} + 14p + 49\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d14-C",
        "description": "Chose \\(p^{2} + 14p + 14\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(7\\) to get the constant \\(14\\) instead of squaring it.",
        "remediation": "The constant is \\(7^{2} = 49\\), so the expansion is \\(p^{2} + 14p + 49\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d14-D",
        "description": "Chose \\(p^{2} + 7p + 49\\)",
        "rootCause": "Counting Off-By-One — Counted the middle product \\(p × 7\\) once, forgetting that it appears twice, as \\(p × 7\\) and \\(7 × p\\).",
        "remediation": "Together they make \\(7p + 7p = 14p\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(1\\,002^{2} − 998^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(8\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,002^{2} − 998^{2} = (1\\,002 + 998)(1\\,002 − 998) = 2\\,000 × 4 = 8\\,000\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Found the gap between the numbers, \\(1\\,002 − 998 = 4\\), and squared it, \\(4^{2} = 16\\), as if the difference of the squares were the square of the difference. The value is \\(2\\,000 × 4 = 8\\,000\\).",
        "misconceptionId": "G8-OTHER:d15-B"
      },
      {
        "text": "\\(2\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,000\\). Added the two numbers, \\(1\\,002 + 998 = 2\\,000\\), and forgot to multiply by their difference \\(4\\). The value is \\(2\\,000 × 4 = 8\\,000\\).",
        "misconceptionId": "G8-OTHER:d15-C"
      },
      {
        "text": "\\(4\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,000\\). Used the number halfway between, \\(1\\,000\\), in place of the sum \\(2\\,000\\), so \\(1\\,000 × 4 = 4\\,000\\). The factor is the whole sum \\(1\\,002 + 998 = 2\\,000\\), and \\(2\\,000 × 4 = 8\\,000\\).",
        "misconceptionId": "G8-TURNING:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d15-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the gap between the numbers, \\(1\\,002 − 998 = 4\\), and squared it, \\(4^{2} = 16\\), as if the difference of the squares were the square of the difference.",
        "remediation": "The value is \\(2\\,000 × 4 = 8\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d15-C",
        "description": "Chose \\(2\\,000\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two numbers, \\(1\\,002 + 998 = 2\\,000\\), and forgot to multiply by their difference \\(4\\).",
        "remediation": "The value is \\(2\\,000 × 4 = 8\\,000\\)."
      },
      {
        "misconceptionId": "G8-TURNING:d15-D",
        "description": "Chose \\(4\\,000\\)",
        "rootCause": "Turning Point Misidentified on a Graph — Used the number halfway between, \\(1\\,000\\), in place of the sum \\(2\\,000\\), so \\(1\\,000 × 4 = 4\\,000\\).",
        "remediation": "The factor is the whole sum \\(1\\,002 + 998 = 2\\,000\\), and \\(2\\,000 × 4 = 8\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(10x^{2} + 15x\\). Write your answer as a product.",
    "options": [
      {
        "text": "\\(5x(2x + 15)\\)",
        "correct": false,
        "feedback": "Chose \\(5x(2x + 15)\\). Divided \\(10x^{2}\\) by \\(5x\\) to get \\(2x\\) and left the \\(15\\) as it was, but \\(15x ÷ 5x = 3\\). Expanding this answer gives \\(5x(2x + 15) = 10x^{2} + 75x\\), not \\(10x^{2} + 15x\\).",
        "misconceptionId": "G8-OTHER:d16-A"
      },
      {
        "text": "\\(5x(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(5x(x + 3)\\). Divided \\(10x^{2}\\) by \\(10x\\) instead of by \\(5x\\), so only \\(x\\) was left in the first place. Expanding it gives \\(5x(x + 3) = 5x^{2} + 15x\\), which loses half of the first term.",
        "misconceptionId": "G8-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(5x(2x + 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(10x^{2}\\) and \\(15x\\) is \\(5x\\), with \\(10x^{2} ÷ 5x = 2x\\) and \\(15x ÷ 5x = 3\\), so \\(5x(2x + 3)\\). Check: \\(5x(2x + 3) = 10x^{2} + 15x\\)."
      },
      {
        "text": "\\(10x(x + 15)\\)",
        "correct": false,
        "feedback": "Chose \\(10x(x + 15)\\). Took out \\(10x\\), the number and letter of the first term, and left the \\(15\\) as it was in the second. Expanding it gives \\(10x(x + 15) = 10x^{2} + 150x\\), so it does not match.",
        "misconceptionId": "G8-OTHER:d16-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, factorising by the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d16-A",
        "description": "Chose \\(5x(2x + 15)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(10x^{2}\\) by \\(5x\\) to get \\(2x\\) and left the \\(15\\) as it was, but \\(15x ÷ 5x = 3\\).",
        "remediation": "Expanding this answer gives \\(5x(2x + 15) = 10x^{2} + 75x\\), not \\(10x^{2} + 15x\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-B",
        "description": "Chose \\(5x(x + 3)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(10x^{2}\\) by \\(10x\\) instead of by \\(5x\\), so only \\(x\\) was left in the first place.",
        "remediation": "Expanding it gives \\(5x(x + 3) = 5x^{2} + 15x\\), which loses half of the first term."
      },
      {
        "misconceptionId": "G8-OTHER:d16-D",
        "description": "Chose \\(10x(x + 15)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took out \\(10x\\), the number and letter of the first term, and left the \\(15\\) as it was in the second.",
        "remediation": "Expanding it gives \\(10x(x + 15) = 10x^{2} + 150x\\), so it does not match."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(x^{2} + 9x + 20\\).",
    "options": [
      {
        "text": "\\((x + 2)(x + 10)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(x + 10)\\). Tested \\(2\\) and \\(10\\) because they multiply to \\(20\\), then forgot to check the sum; it is \\(12\\), not \\(9\\). Indeed \\((x + 2)(x + 10) = x^{2} + 12x + 20\\), so the middle term is wrong.",
        "misconceptionId": "G8-MIDDLE:d17-A"
      },
      {
        "text": "\\((x + 3)(x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(x + 6)\\). Picked two numbers that add to \\(9\\) but multiply to \\(18\\), not \\(20\\). Indeed \\((x + 3)(x + 6) = x^{2} + 9x + 18\\), so the last term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:d17-B"
      },
      {
        "text": "\\((x − 4)(x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4)(x − 5)\\). Gave both numbers a minus sign although \\(9x\\) is positive. Indeed \\((x − 4)(x − 5) = x^{2} − 9x + 20\\), so the middle sign is wrong.",
        "misconceptionId": "G8-SIGN:d17-C"
      },
      {
        "text": "\\((x + 4)(x + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 5 = 20\\) and \\(4 + 5 = 9\\), so \\(x^{2} + 9x + 20 = (x + 4)(x + 5)\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d17-A",
        "description": "Chose \\((x + 2)(x + 10)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Tested \\(2\\) and \\(10\\) because they multiply to \\(20\\), then forgot to check the sum; it is \\(12\\), not \\(9\\).",
        "remediation": "Indeed \\((x + 2)(x + 10) = x^{2} + 12x + 20\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:d17-B",
        "description": "Chose \\((x + 3)(x + 6)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that add to \\(9\\) but multiply to \\(18\\), not \\(20\\).",
        "remediation": "Indeed \\((x + 3)(x + 6) = x^{2} + 9x + 18\\), so the last term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:d17-C",
        "description": "Chose \\((x − 4)(x − 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave both numbers a minus sign although \\(9x\\) is positive.",
        "remediation": "Indeed \\((x − 4)(x − 5) = x^{2} − 9x + 20\\), so the middle sign is wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "For which positive value of ☐ is \\(x^{2}\\) + ☐\\(x + 64\\) a perfect square?",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Halved the constant \\(64\\) to get \\(32\\) for the coefficient, but the coefficient comes from the square root of \\(64\\), which is \\(8\\), doubled: \\(2 × 8 = 16\\).",
        "misconceptionId": "G8-DEGREE:d18-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Took the square root of \\(64\\) and used \\(8\\) as the coefficient, leaving out the doubling. The square \\((x + 8)^{2} = x^{2} + 16x + 64\\) has coefficient \\(16\\).",
        "misconceptionId": "G8-DEGREE:d18-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(64 = 8^{2}\\), so the bracket is \\((x + 8)^{2} = x^{2} + 16x + 64\\), and ☐ = \\(16\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Copied the constant \\(64\\) into the place of the coefficient, but the coefficient is twice the square root: \\(2 × 8 = 16\\), and \\((x + 8)^{2} = x^{2} + 16x + 64\\).",
        "misconceptionId": "G8-DEGREE:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d18-A",
        "description": "Chose \\(32\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Halved the constant \\(64\\) to get \\(32\\) for the coefficient, but the coefficient comes from the square root of \\(64\\), which is \\(8\\), doubled: \\(2 × 8 = 16\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G8-DEGREE:d18-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Took the square root of \\(64\\) and used \\(8\\) as the coefficient, leaving out the doubling.",
        "remediation": "The square \\((x + 8)^{2} = x^{2} + 16x + 64\\) has coefficient \\(16\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:d18-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Copied the constant \\(64\\) into the place of the coefficient, but the coefficient is twice the square root: \\(2 × 8 = 16\\), and \\((x + 8)^{2} = x^{2} + 16x + 64\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Simplify \\(28xy ÷ 4x\\).",
    "options": [
      {
        "text": "\\(24y\\)",
        "correct": false,
        "feedback": "Chose \\(24y\\). Subtracted the coefficients, \\(28 − 4\\), instead of dividing them. Division gives \\(28 ÷ 4 = 7\\) and the \\(x\\) cancels, so the answer is \\(7y\\).",
        "misconceptionId": "G8-OPSWAP:d19-A"
      },
      {
        "text": "\\(7y\\)",
        "correct": true,
        "feedback": "Correct. Divide the coefficients and cancel the shared letter: \\(28xy ÷ 4x = (28 ÷ 4) × (x ÷ x) × y = 7y\\), because \\(x ÷ x = 1\\)."
      },
      {
        "text": "\\(7xy\\)",
        "correct": false,
        "feedback": "Chose \\(7xy\\). Divided \\(28\\) by \\(4\\) but left the letters alone, so the \\(x\\) stayed. The \\(x\\) in \\(28xy\\) cancels the \\(x\\) in \\(4x\\), which leaves \\(7y\\).",
        "misconceptionId": "G8-CANCEL:d19-C"
      },
      {
        "text": "\\(7x\\)",
        "correct": false,
        "feedback": "Chose \\(7x\\). Cancelled the \\(y\\) instead of the \\(x\\). The divisor \\(4x\\) contains \\(x\\) and not \\(y\\), so \\(x\\) cancels and \\(y\\) stays, which gives \\(7y\\).",
        "misconceptionId": "G8-CANCEL:d19-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d19-A",
        "description": "Chose \\(24y\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the coefficients, \\(28 − 4\\), instead of dividing them.",
        "remediation": "Division gives \\(28 ÷ 4 = 7\\) and the \\(x\\) cancels, so the answer is \\(7y\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:d19-C",
        "description": "Chose \\(7xy\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Divided \\(28\\) by \\(4\\) but left the letters alone, so the \\(x\\) stayed.",
        "remediation": "The \\(x\\) in \\(28xy\\) cancels the \\(x\\) in \\(4x\\), which leaves \\(7y\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:d19-D",
        "description": "Chose \\(7x\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelled the \\(y\\) instead of the \\(x\\).",
        "remediation": "The divisor \\(4x\\) contains \\(x\\) and not \\(y\\), so \\(x\\) cancels and \\(y\\) stays, which gives \\(7y\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((q − 6)^{2}\\).",
    "options": [
      {
        "text": "\\(q^{2} − 12q + 36\\)",
        "correct": true,
        "feedback": "Correct. \\((q − 6)^{2} = (q − 6)(q − 6) = q^{2} − 6q − 6q + 36 = q^{2} − 12q + 36\\)."
      },
      {
        "text": "\\(q^{2} + 12q + 36\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} + 12q + 36\\). Gave the middle term a plus sign, as if the bracket were \\((q + 6)^{2}\\). With the minus sign, \\(q × (−6)\\) twice gives \\(−6q − 6q = −12q\\).",
        "misconceptionId": "G8-MIDDLE:d20-B"
      },
      {
        "text": "\\(q^{2} − 12q − 36\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} − 12q − 36\\). Gave the constant a minus sign by taking the square of \\(−6\\) as negative. In fact \\((−6) × (−6) = 36\\), so the constant is +\\(36\\).",
        "misconceptionId": "G8-SIGN:d20-C"
      },
      {
        "text": "\\(q^{2} − 36\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} − 36\\). Treated \\((q − 6)^{2}\\) as \\(q^{2} − 6^{2}\\), the difference of two squares, and left out the middle term. The square multiplies out as \\((q − 6)(q − 6) = q^{2} − 6q − 6q + 36 = q^{2} − 12q + 36\\).",
        "misconceptionId": "G8-MIDDLE:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d20-B",
        "description": "Chose \\(q^{2} + 12q + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term a plus sign, as if the bracket were \\((q + 6)^{2}\\).",
        "remediation": "With the minus sign, \\(q × (−6)\\) twice gives \\(−6q − 6q = −12q\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d20-C",
        "description": "Chose \\(q^{2} − 12q − 36\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave the constant a minus sign by taking the square of \\(−6\\) as negative.",
        "remediation": "In fact \\((−6) × (−6) = 36\\), so the constant is +\\(36\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d20-D",
        "description": "Chose \\(q^{2} − 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treated \\((q − 6)^{2}\\) as \\(q^{2} − 6^{2}\\), the difference of two squares, and left out the middle term.",
        "remediation": "The square multiplies out as \\((q − 6)(q − 6) = q^{2} − 6q − 6q + 36 = q^{2} − 12q + 36\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Which calculation gives the same value as \\(73^{2} − 27^{2}\\)?",
    "options": [
      {
        "text": "\\((73 − 27)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((73 − 27)^{2}\\). Subtracted the numbers first and then squared the difference, \\(46^{2} = 2\\,116\\). The value of \\(73^{2} − 27^{2}\\) is \\(5\\,329 − 729 = 4\\,600\\), and \\(2\\,116\\) is not \\(4\\,600\\).",
        "misconceptionId": "G8-OTHER:d21-A"
      },
      {
        "text": "\\((73 + 27)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((73 + 27)^{2}\\). Added the numbers and squared the sum, \\(100^{2} = 10\\,000\\), which has no subtraction in it. Subtracting the squares gives \\(5\\,329 − 729 = 4\\,600\\), not \\(10\\,000\\).",
        "misconceptionId": "G8-OTHER:d21-B"
      },
      {
        "text": "\\((73 + 27) × (73 − 27)\\)",
        "correct": true,
        "feedback": "Correct. \\(73^{2} − 27^{2} = (73 + 27)(73 − 27) = 100 × 46 = 4\\,600\\), so \\((73 + 27) × (73 − 27)\\) has the same value."
      },
      {
        "text": "\\(73^{2} + 27^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(73^{2} + 27^{2}\\). Added the squares where a subtraction is needed, \\(5\\,329 + 729 = 6\\,058\\). The difference of the squares is \\(5\\,329 − 729 = 4\\,600\\), so the plus sign changes the value.",
        "misconceptionId": "G8-SIGN:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d21-A",
        "description": "Chose \\((73 − 27)^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the numbers first and then squared the difference, \\(46^{2} = 2\\,116\\).",
        "remediation": "The value of \\(73^{2} − 27^{2}\\) is \\(5\\,329 − 729 = 4\\,600\\), and \\(2\\,116\\) is not \\(4\\,600\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d21-B",
        "description": "Chose \\((73 + 27)^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the numbers and squared the sum, \\(100^{2} = 10\\,000\\), which has no subtraction in it.",
        "remediation": "Subtracting the squares gives \\(5\\,329 − 729 = 4\\,600\\), not \\(10\\,000\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d21-D",
        "description": "Chose \\(73^{2} + 27^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the squares where a subtraction is needed, \\(5\\,329 + 729 = 6\\,058\\).",
        "remediation": "The difference of the squares is \\(5\\,329 − 729 = 4\\,600\\), so the plus sign changes the value."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(−6x − 15\\) by taking out \\(−3\\).",
    "options": [
      {
        "text": "\\(−3(2x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\(−3(2x − 5)\\). Divided \\(−15\\) by \\(−3\\) and wrote \\(−5\\), forgetting that a negative divided by a negative is positive. Expanding it gives \\(−3(2x − 5) = −6x + 15\\), which has the wrong sign on \\(15\\).",
        "misconceptionId": "G8-SIGN:d22-A"
      },
      {
        "text": "\\(3(2x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\(3(2x + 5)\\). Dropped the negative sign and took out +\\(3\\) instead of \\(−3\\). Expanding it gives \\(3(2x + 5) = 6x + 15\\), the opposite of \\(−6x − 15\\).",
        "misconceptionId": "G8-SIGN:d22-B"
      },
      {
        "text": "\\(−3(2x + 15)\\)",
        "correct": false,
        "feedback": "Chose \\(−3(2x + 15)\\). Divided only \\(−6x\\) by \\(−3\\) and left the \\(15\\) unchanged, but \\(−15 ÷ (−3) = 5\\). Expanding it gives \\(−3(2x + 15) = −6x − 45\\).",
        "misconceptionId": "G8-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(−3(2x + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(−6x ÷ (−3) = 2x\\) and \\(−15 ÷ (−3) = 5\\), so \\(−3(2x + 5)\\). Check: \\(−3(2x + 5) = −6x − 15\\)."
      }
    ],
    "backward": "Stage 8 8Ae.03 covers taking out a common factor; extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers taking out a negative factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d22-A",
        "description": "Chose \\(−3(2x − 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(−15\\) by \\(−3\\) and wrote \\(−5\\), forgetting that a negative divided by a negative is positive.",
        "remediation": "Expanding it gives \\(−3(2x − 5) = −6x + 15\\), which has the wrong sign on \\(15\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d22-B",
        "description": "Chose \\(3(2x + 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the negative sign and took out +\\(3\\) instead of \\(−3\\).",
        "remediation": "Expanding it gives \\(3(2x + 5) = 6x + 15\\), the opposite of \\(−6x − 15\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d22-C",
        "description": "Chose \\(−3(2x + 15)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only \\(−6x\\) by \\(−3\\) and left the \\(15\\) unchanged, but \\(−15 ÷ (−3) = 5\\).",
        "remediation": "Expanding it gives \\(−3(2x + 15) = −6x − 45\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(x^{2} − 2x − 24\\).",
    "options": [
      {
        "text": "\\((x − 6)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. The constant \\(−24\\) needs one plus and one minus, and \\(−6 + 4 = −2\\) and \\(−6 × 4 = −24\\), so \\(x^{2} − 2x − 24 = (x − 6)(x + 4)\\)."
      },
      {
        "text": "\\((x + 6)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)(x − 4)\\). Put the plus and minus signs on the wrong numbers. Indeed \\((x + 6)(x − 4) = x^{2} + 2x − 24\\), so the middle sign is wrong; the larger number takes the minus.",
        "misconceptionId": "G8-SIGN:d23-B"
      },
      {
        "text": "\\((x − 8)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 8)(x + 3)\\). Looked only for a product of \\(−24\\) and stopped at \\(−8\\) and \\(3\\), so the \\(x\\) term comes out as \\(−5x\\) rather than \\(−2x\\). Indeed \\((x − 8)(x + 3) = x^{2} − 5x − 24\\), so the middle term is wrong.",
        "misconceptionId": "G8-WRONGQ:d23-C"
      },
      {
        "text": "\\((x − 6)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x − 4)\\). Ignored the minus sign of the \\(24\\), so both numbers came out negative. Indeed \\((x − 6)(x − 4) = x^{2} − 10x + 24\\), which has the wrong last term.",
        "misconceptionId": "G8-SIGN:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d23-B",
        "description": "Chose \\((x + 6)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Put the plus and minus signs on the wrong numbers.",
        "remediation": "Indeed \\((x + 6)(x − 4) = x^{2} + 2x − 24\\), so the middle sign is wrong; the larger number takes the minus."
      },
      {
        "misconceptionId": "G8-WRONGQ:d23-C",
        "description": "Chose \\((x − 8)(x + 3)\\)",
        "rootCause": "Wrong Value Reported — Looked only for a product of \\(−24\\) and stopped at \\(−8\\) and \\(3\\), so the \\(x\\) term comes out as \\(−5x\\) rather than \\(−2x\\).",
        "remediation": "Indeed \\((x − 8)(x + 3) = x^{2} − 5x − 24\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:d23-D",
        "description": "Chose \\((x − 6)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign of the \\(24\\), so both numbers came out negative.",
        "remediation": "Indeed \\((x − 6)(x − 4) = x^{2} − 10x + 24\\), which has the wrong last term."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(p\\) and \\(q\\) are two numbers with \\(p + q = 10\\) and \\(pq = 21\\). What is the value of \\(p^{2} + q^{2}\\)?",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Squared the sum, \\(10^{2} = 100\\), and used it as \\(p^{2} + q^{2}\\), but \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\) also holds the term \\(2pq\\). Twice \\(pq\\) is \\(2 × 21 = 42\\), so \\(p^{2} + q^{2}\\) is \\(100 − 42 = 58\\).",
        "misconceptionId": "G8-GRAPHSOLVE:d24-A"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. Since \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), we get \\(p^{2} + q^{2} = (p + q)^{2} − 2pq\\). Then \\(10^{2} − 2 × 21 = 100 − 42 = 58\\)."
      },
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). Subtracted \\(pq\\) only once, so \\(100 − 21 = 79\\), but \\((p + q)^{2}\\) holds \\(2pq\\). Twice \\(pq\\) is \\(2 × 21 = 42\\), and \\(100 − 42 = 58\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(142\\)",
        "correct": false,
        "feedback": "Chose \\(142\\). Added \\(2pq\\) to \\(100\\) instead of subtracting it, so \\(100 + 42 = 142\\). Since \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), the \\(2pq\\) has to come off: \\(100 − 42 = 58\\).",
        "misconceptionId": "G8-OPSWAP:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-GRAPHSOLVE:d24-A",
        "description": "Chose \\(100\\)",
        "rootCause": "Missing Solution When Reading a Graph — Squared the sum, \\(10^{2} = 100\\), and used it as \\(p^{2} + q^{2}\\), but \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\) also holds the term \\(2pq\\).",
        "remediation": "Twice \\(pq\\) is \\(2 × 21 = 42\\), so \\(p^{2} + q^{2}\\) is \\(100 − 42 = 58\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-C",
        "description": "Chose \\(79\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(pq\\) only once, so \\(100 − 21 = 79\\), but \\((p + q)^{2}\\) holds \\(2pq\\).",
        "remediation": "Twice \\(pq\\) is \\(2 × 21 = 42\\), and \\(100 − 42 = 58\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d24-D",
        "description": "Chose \\(142\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2pq\\) to \\(100\\) instead of subtracting it, so \\(100 + 42 = 142\\).",
        "remediation": "Since \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), the \\(2pq\\) has to come off: \\(100 − 42 = 58\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Write \\(8x + 3y − 5x − y\\) with as few terms as possible.",
    "options": [
      {
        "text": "\\(5xy\\)",
        "correct": false,
        "feedback": "Chose \\(5xy\\). Combined \\(3x\\) and \\(2y\\) into one term, although \\(x\\) and \\(y\\) are different letters. Unlike terms cannot merge, so the answer stays \\(3x + 2y\\).",
        "misconceptionId": "G8-LIKETERMS:r1-A"
      },
      {
        "text": "\\(13x + 2y\\)",
        "correct": false,
        "feedback": "Chose \\(13x + 2y\\). Added \\(5x\\) to \\(8x\\) although the sign in front of \\(5x\\) is minus. The \\(x\\) terms are \\(8x − 5x = 3x\\), so the answer is \\(3x + 2y\\).",
        "misconceptionId": "G8-SIGN:r1-B"
      },
      {
        "text": "\\(3x + 3y\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 3y\\). Left out the term \\(−y\\) when collecting the \\(y\\) terms, so \\(3y\\) stayed. The term \\(−y\\) has coefficient \\(−1\\), so \\(3y − y = 2y\\) and the answer is \\(3x + 2y\\).",
        "misconceptionId": "G8-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(3x + 2y\\)",
        "correct": true,
        "feedback": "Correct. Collect each letter separately: \\(8x − 5x = 3x\\) and \\(3y − y = 2y\\), so \\(8x + 3y − 5x − y = 3x + 2y\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LIKETERMS:r1-A",
        "description": "Chose \\(5xy\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Combined \\(3x\\) and \\(2y\\) into one term, although \\(x\\) and \\(y\\) are different letters.",
        "remediation": "Unlike terms cannot merge, so the answer stays \\(3x + 2y\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r1-B",
        "description": "Chose \\(13x + 2y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(5x\\) to \\(8x\\) although the sign in front of \\(5x\\) is minus.",
        "remediation": "The \\(x\\) terms are \\(8x − 5x = 3x\\), so the answer is \\(3x + 2y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r1-C",
        "description": "Chose \\(3x + 3y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the term \\(−y\\) when collecting the \\(y\\) terms, so \\(3y\\) stayed.",
        "remediation": "The term \\(−y\\) has coefficient \\(−1\\), so \\(3y − y = 2y\\) and the answer is \\(3x + 2y\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expanding \\((x − 8)(x − 3)\\) gives \\(x^{2}\\) + ☐ + \\(24\\). Which expression is the missing term?",
    "options": [
      {
        "text": "\\(11x\\)",
        "correct": false,
        "feedback": "Chose \\(11x\\). Added \\(8\\) and \\(3\\) as positive numbers, dropping the minus sign of both. The numbers to add are \\(−8\\) and \\(−3\\): \\((−8) + (−3) = −11\\), so the term is \\(−11x\\).",
        "misconceptionId": "G8-SIGN:r2-A"
      },
      {
        "text": "\\(−11x\\)",
        "correct": true,
        "feedback": "Correct. The middle coefficient is \\((−8) + (−3) = −11\\), and the constant \\((−8) × (−3) = 24\\) agrees with the stem, so the missing term is \\(−11x\\)."
      },
      {
        "text": "\\(−5x\\)",
        "correct": false,
        "feedback": "Chose \\(−5x\\). Took the difference of \\(8\\) and \\(3\\) instead of adding \\(−8\\) and \\(−3\\). Both numbers are negative, so they add to \\((−8) + (−3) = −11\\).",
        "misconceptionId": "G8-OPSWAP:r2-C"
      },
      {
        "text": "\\(−3x\\)",
        "correct": false,
        "feedback": "Chose \\(−3x\\). Multiplied \\(x\\) by \\(−3\\) only and left out the product \\(x × (−8)\\), so one middle product went missing. Both count: \\(x × (−8) + x × (−3) = −8x − 3x = −11x\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the middle term and constant of a product of two brackets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r2-A",
        "description": "Chose \\(11x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(8\\) and \\(3\\) as positive numbers, dropping the minus sign of both.",
        "remediation": "The numbers to add are \\(−8\\) and \\(−3\\): \\((−8) + (−3) = −11\\), so the term is \\(−11x\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-C",
        "description": "Chose \\(−5x\\)",
        "rootCause": "Wrong Operation Substituted — Took the difference of \\(8\\) and \\(3\\) instead of adding \\(−8\\) and \\(−3\\).",
        "remediation": "Both numbers are negative, so they add to \\((−8) + (−3) = −11\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-D",
        "description": "Chose \\(−3x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(x\\) by \\(−3\\) only and left out the product \\(x × (−8)\\), so one middle product went missing.",
        "remediation": "Both count: \\(x × (−8) + x × (−3) = −8x − 3x = −11x\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A hall floor has \\(97\\) rows of tiles with \\(103\\) tiles in each row. How many tiles are there altogether?",
    "options": [
      {
        "text": "\\(9\\,991\\)",
        "correct": true,
        "feedback": "Correct. \\(97 = 100 − 3\\) and \\(103 = 100 + 3\\), so \\(97 × 103 = (100 − 3)(100 + 3) = 100^{2} − 3^{2} = 10\\,000 − 9 = 9\\,991\\)."
      },
      {
        "text": "\\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\). Squared the middle number, \\(100^{2} = 10\\,000\\), and stopped, as if \\(97 × 103\\) were \\(100 × 100\\). The gap of \\(3\\) on each side takes \\(3^{2} = 9\\) off: \\(10\\,000 − 9 = 9\\,991\\).",
        "misconceptionId": "G8-DEGREE:r3-B"
      },
      {
        "text": "\\(9\\,994\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,994\\). Doubled the gap instead of squaring it, \\(2 × 3 = 6\\), and took that off, \\(10\\,000 − 6 = 9\\,994\\). The square of \\(3\\) is \\(9\\), so \\(10\\,000 − 9 = 9\\,991\\).",
        "misconceptionId": "G8-OPSWAP:r3-C"
      },
      {
        "text": "\\(9\\,703\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,703\\). Multiplied \\(97 × 100 = 9\\,700\\) and added the gap \\(3\\) instead of \\(3 × 97 = 291\\). The total is \\(9\\,700 + 291 = 9\\,991\\), which the identity gives directly.",
        "misconceptionId": "G8-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a product of two numbers settled by the difference of two squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:r3-B",
        "description": "Chose \\(10\\,000\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Squared the middle number, \\(100^{2} = 10\\,000\\), and stopped, as if \\(97 × 103\\) were \\(100 × 100\\).",
        "remediation": "The gap of \\(3\\) on each side takes \\(3^{2} = 9\\) off: \\(10\\,000 − 9 = 9\\,991\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r3-C",
        "description": "Chose \\(9\\,994\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the gap instead of squaring it, \\(2 × 3 = 6\\), and took that off, \\(10\\,000 − 6 = 9\\,994\\).",
        "remediation": "The square of \\(3\\) is \\(9\\), so \\(10\\,000 − 9 = 9\\,991\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r3-D",
        "description": "Chose \\(9\\,703\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(97 × 100 = 9\\,700\\) and added the gap \\(3\\) instead of \\(3 × 97 = 291\\).",
        "remediation": "The total is \\(9\\,700 + 291 = 9\\,991\\), which the identity gives directly."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which pair of terms has highest common factor \\(4x\\)?",
    "options": [
      {
        "text": "\\(8x\\), \\(16x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(8x\\), \\(16x^{2}\\). Saw that \\(8\\) divides \\(16\\) and took \\(8\\) as the number part, so the shared factor is \\(8x\\), not \\(4x\\). Here \\(16x^{2} ÷ 8x = 2x\\), so \\(8x\\) divides both terms.",
        "misconceptionId": "G8-RATIO:r4-A"
      },
      {
        "text": "\\(12x\\), \\(18x\\)",
        "correct": false,
        "feedback": "Chose \\(12x\\), \\(18x\\). Found the number \\(6\\) shared by \\(12\\) and \\(18\\), so their highest common factor is \\(6x\\), not \\(4x\\). Here \\(12x ÷ 6x = 2\\) and \\(18x ÷ 6x = 3\\).",
        "misconceptionId": "G8-FACTORISE:r4-B"
      },
      {
        "text": "\\(8x\\), \\(12x^{2}\\)",
        "correct": true,
        "feedback": "Correct. The largest number dividing \\(8\\) and \\(12\\) is \\(4\\), and \\(x\\) is in both terms, so the factor is \\(4x\\): \\(8x ÷ 4x = 2\\) and \\(12x^{2} ÷ 4x = 3x\\)."
      },
      {
        "text": "\\(4\\), \\(12x\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(12x\\). Matched the number \\(4\\) and ignored the letters, but \\(4\\) has no \\(x\\), so the shared factor is just \\(4\\) and not \\(4x\\).",
        "misconceptionId": "G8-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the highest common factor of terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:r4-A",
        "description": "Chose \\(8x\\), \\(16x^{2}\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Saw that \\(8\\) divides \\(16\\) and took \\(8\\) as the number part, so the shared factor is \\(8x\\), not \\(4x\\).",
        "remediation": "Here \\(16x^{2} ÷ 8x = 2x\\), so \\(8x\\) divides both terms."
      },
      {
        "misconceptionId": "G8-FACTORISE:r4-B",
        "description": "Chose \\(12x\\), \\(18x\\)",
        "rootCause": "Factorisation Not Finished — Found the number \\(6\\) shared by \\(12\\) and \\(18\\), so their highest common factor is \\(6x\\), not \\(4x\\).",
        "remediation": "Here \\(12x ÷ 6x = 2\\) and \\(18x ÷ 6x = 3\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r4-D",
        "description": "Chose \\(4\\), \\(12x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the number \\(4\\) and ignored the letters, but \\(4\\) has no \\(x\\), so the shared factor is just \\(4\\) and not \\(4x\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A rectangle has area \\(q^{2} + 16q + 64\\). Write the area as a product.",
    "options": [
      {
        "text": "\\((q + 32)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((q + 32)^{2}\\). Halved the \\(64\\) instead of taking its square root, since \\(64 ÷ 2 = 32\\). Indeed \\((q + 32)^{2} = q^{2} + 64q + 1\\,024\\), which is not the area.",
        "misconceptionId": "G8-SURD:r5-A"
      },
      {
        "text": "\\((q + 8)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 = 64\\) and \\(2 × 8 = 16\\), so \\(q^{2} + 16q + 64 = (q + 8)(q + 8) = (q + 8)^{2}\\)."
      },
      {
        "text": "\\((q + 64)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((q + 64)^{2}\\). Copied the constant \\(64\\) into the bracket as the number. Indeed \\((q + 64)^{2} = q^{2} + 128q + 4\\,096\\), which is not the area.",
        "misconceptionId": "G8-SOLVEORDER:r5-C"
      },
      {
        "text": "\\((q − 8)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((q − 8)^{2}\\). Put a minus sign inside the bracket although \\(16q\\) is positive. Indeed \\((q − 8)^{2} = q^{2} − 16q + 64\\), so the middle sign is wrong.",
        "misconceptionId": "G8-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for factorising a perfect square trinomial.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SURD:r5-A",
        "description": "Chose \\((q + 32)^{2}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Halved the \\(64\\) instead of taking its square root, since \\(64 ÷ 2 = 32\\).",
        "remediation": "Indeed \\((q + 32)^{2} = q^{2} + 64q + 1\\,024\\), which is not the area."
      },
      {
        "misconceptionId": "G8-SOLVEORDER:r5-C",
        "description": "Chose \\((q + 64)^{2}\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the constant \\(64\\) into the bracket as the number.",
        "remediation": "Indeed \\((q + 64)^{2} = q^{2} + 128q + 4\\,096\\), which is not the area."
      },
      {
        "misconceptionId": "G8-SIGN:r5-D",
        "description": "Chose \\((q − 8)^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Put a minus sign inside the bracket although \\(16q\\) is positive.",
        "remediation": "Indeed \\((q − 8)^{2} = q^{2} − 16q + 64\\), so the middle sign is wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A square courtyard has side \\(55\\) m, and a square bed of side \\(51\\) m lies inside it. What area of the courtyard is not covered by the bed, in square metres?",
    "options": [
      {
        "text": "\\(106\\)",
        "correct": false,
        "feedback": "Chose \\(106\\). Found the sum \\(55 + 51 = 106\\) and stopped, forgetting to multiply by the difference \\(55 − 51 = 4\\). Both factors are needed: \\(106 × 4 = 424\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(220\\)",
        "correct": false,
        "feedback": "Chose \\(220\\). Multiplied the larger side by the difference, \\(55 × 4 = 220\\), instead of using the sum of the two sides as the other factor. The factors are \\(55 + 51 = 106\\) and \\(55 − 51 = 4\\), and \\(106 × 4 = 424\\).",
        "misconceptionId": "G8-COMPARE:r6-B"
      },
      {
        "text": "\\(5\\,626\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,626\\). Added the two areas, \\(55^{2} + 51^{2} = 3\\,025 + 2\\,601 = 5\\,626\\), instead of taking the bed away from the courtyard. The area left is the difference: \\(3\\,025 − 2\\,601 = 424\\).",
        "misconceptionId": "G8-WRONGOP:r6-C"
      },
      {
        "text": "\\(424\\)",
        "correct": true,
        "feedback": "Correct. The area left is \\(55^{2} − 51^{2} = (55 + 51)(55 − 51) = 106 × 4 = 424\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a difference of two squares of numbers by factorising.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r6-A",
        "description": "Chose \\(106\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the sum \\(55 + 51 = 106\\) and stopped, forgetting to multiply by the difference \\(55 − 51 = 4\\).",
        "remediation": "Both factors are needed: \\(106 × 4 = 424\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r6-B",
        "description": "Chose \\(220\\)",
        "rootCause": "Values Not Actually Compared — Multiplied the larger side by the difference, \\(55 × 4 = 220\\), instead of using the sum of the two sides as the other factor.",
        "remediation": "The factors are \\(55 + 51 = 106\\) and \\(55 − 51 = 4\\), and \\(106 × 4 = 424\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r6-C",
        "description": "Chose \\(5\\,626\\)",
        "rootCause": "Wrong Operation Substituted — Added the two areas, \\(55^{2} + 51^{2} = 3\\,025 + 2\\,601 = 5\\,626\\), instead of taking the bed away from the courtyard.",
        "remediation": "The area left is the difference: \\(3\\,025 − 2\\,601 = 424\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "A rectangle has area \\(72x^{3}y\\) and one side \\(9xy\\). What is the other side?",
    "options": [
      {
        "text": "\\(8x\\)",
        "correct": false,
        "feedback": "Chose \\(8x\\). Took two \\(x\\) away instead of one, as if \\(x^{3} ÷ x\\) gave \\(x\\). Dividing by \\(9xy\\) removes one \\(x\\), since \\(x^{3} ÷ x = x^{2}\\), so the other side is \\(72x^{3}y ÷ 9xy = 8x^{2}\\).",
        "misconceptionId": "G8-WRONGOP:r7-A"
      },
      {
        "text": "\\(8x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(8x^{3}\\). Divided \\(72\\) by \\(9\\) and cancelled \\(y\\), but left \\(x^{3}\\) as it was. Dividing by \\(9xy\\) also removes one \\(x\\), since \\(x^{3} ÷ x = x^{2}\\), so the other side is \\(8x^{2}\\).",
        "misconceptionId": "G8-CANCEL:r7-B"
      },
      {
        "text": "\\(8x^{2}\\)",
        "correct": true,
        "feedback": "Correct. The other side is the area divided by the known side: \\(72x^{3}y ÷ 9xy = (72 ÷ 9) × (x^{3} ÷ x) × (y ÷ y) = 8x^{2}\\). Check: \\(9xy × 8x^{2} = 72x^{3}y\\)."
      },
      {
        "text": "\\(8x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(8x^{2}y\\). Lowered \\(x^{3}\\) to \\(x^{2}\\) but kept the \\(y\\). The \\(y\\) in \\(9xy\\) cancels the \\(y\\) in \\(72x^{3}y\\), because \\(y ÷ y = 1\\), so the other side is \\(8x^{2}\\).",
        "misconceptionId": "G8-CANCEL:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing one monomial by another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r7-A",
        "description": "Chose \\(8x\\)",
        "rootCause": "Wrong Operation Substituted — Took two \\(x\\) away instead of one, as if \\(x^{3} ÷ x\\) gave \\(x\\).",
        "remediation": "Dividing by \\(9xy\\) removes one \\(x\\), since \\(x^{3} ÷ x = x^{2}\\), so the other side is \\(72x^{3}y ÷ 9xy = 8x^{2}\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:r7-B",
        "description": "Chose \\(8x^{3}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Divided \\(72\\) by \\(9\\) and cancelled \\(y\\), but left \\(x^{3}\\) as it was.",
        "remediation": "Dividing by \\(9xy\\) also removes one \\(x\\), since \\(x^{3} ÷ x = x^{2}\\), so the other side is \\(8x^{2}\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:r7-D",
        "description": "Chose \\(8x^{2}y\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Lowered \\(x^{3}\\) to \\(x^{2}\\) but kept the \\(y\\).",
        "remediation": "The \\(y\\) in \\(9xy\\) cancels the \\(y\\) in \\(72x^{3}y\\), because \\(y ÷ y = 1\\), so the other side is \\(8x^{2}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A square has side \\(9 − p\\). Which expression gives its area?",
    "options": [
      {
        "text": "\\(p^{2} − 18p + 81\\)",
        "correct": true,
        "feedback": "Correct. \\((9 − p)^{2} = (9 − p)(9 − p) = 81 − 9p − 9p + p^{2} = p^{2} − 18p + 81\\)."
      },
      {
        "text": "\\(81 − 18p − p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(81 − 18p − p^{2}\\). Took the square of \\(−p\\) to be \\(−p^{2}\\). The square of \\(−p\\) is positive: \\((−p) × (−p) = p^{2}\\).",
        "misconceptionId": "G8-OTHER:r8-B"
      },
      {
        "text": "\\(p^{2} + 18p + 81\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} + 18p + 81\\). Gave the middle term a plus sign, as if the side were \\(9 + p\\). Each middle product is negative, \\(9 × (−p) = −9p\\), so together they give \\(−18p\\).",
        "misconceptionId": "G8-MIDDLE:r8-C"
      },
      {
        "text": "\\(p^{2} − 9p + 81\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} − 9p + 81\\). Found the middle term by counting \\(9 × p\\) once. It appears twice: \\((9 − p)(9 − p) = 81 − 9p − 9p + p^{2} = p^{2} − 18p + 81\\).",
        "misconceptionId": "G8-MIDDLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for squaring a difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r8-B",
        "description": "Chose \\(81 − 18p − p^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the square of \\(−p\\) to be \\(−p^{2}\\).",
        "remediation": "The square of \\(−p\\) is positive: \\((−p) × (−p) = p^{2}\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r8-C",
        "description": "Chose \\(p^{2} + 18p + 81\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term a plus sign, as if the side were \\(9 + p\\).",
        "remediation": "Each middle product is negative, \\(9 × (−p) = −9p\\), so together they give \\(−18p\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r8-D",
        "description": "Chose \\(p^{2} − 9p + 81\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Found the middle term by counting \\(9 × p\\) once.",
        "remediation": "It appears twice: \\((9 − p)(9 − p) = 81 − 9p − 9p + p^{2} = p^{2} − 18p + 81\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Which of these differences of squares is equal to \\(100 × 70\\)?",
    "options": [
      {
        "text": "\\(85^{2} − 15\\)",
        "correct": false,
        "feedback": "Chose \\(85^{2} − 15\\). Squared only the \\(85\\) and took away \\(15\\) without squaring it, \\(7\\,225 − 15 = 7\\,210\\). Both numbers are squared: \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\), which equals \\(100 × 70 = 7\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(100^{2} − 70^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{2} − 70^{2}\\). Squared the two factors \\(100\\) and \\(70\\) instead of multiplying them, \\(10\\,000 − 4\\,900 = 5\\,100\\). The product is \\(100 × 70 = 7\\,000\\), and \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\).",
        "misconceptionId": "G8-OPSWAP:r9-B"
      },
      {
        "text": "\\(85^{2} − 15^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(100 × 70 = 7\\,000\\). The numbers \\(100\\) and \\(70\\) sit \\(15\\) either side of \\(85\\), so \\(100 × 70 = (85 + 15)(85 − 15) = 85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\)."
      },
      {
        "text": "\\(85^{2} − 2 × 15\\)",
        "correct": false,
        "feedback": "Chose \\(85^{2} − 2 × 15\\). Doubled the \\(15\\) instead of squaring it, \\(7\\,225 − 30 = 7\\,195\\). Squaring means \\(15^{2} = 225\\), so \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\), the value of \\(100 × 70\\).",
        "misconceptionId": "G8-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a calculation with a difference of two squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r9-A",
        "description": "Chose \\(85^{2} − 15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared only the \\(85\\) and took away \\(15\\) without squaring it, \\(7\\,225 − 15 = 7\\,210\\).",
        "remediation": "Both numbers are squared: \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\), which equals \\(100 × 70 = 7\\,000\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r9-B",
        "description": "Chose \\(100^{2} − 70^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Squared the two factors \\(100\\) and \\(70\\) instead of multiplying them, \\(10\\,000 − 4\\,900 = 5\\,100\\).",
        "remediation": "The product is \\(100 × 70 = 7\\,000\\), and \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r9-D",
        "description": "Chose \\(85^{2} − 2 × 15\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(15\\) instead of squaring it, \\(7\\,225 − 30 = 7\\,195\\).",
        "remediation": "Squaring means \\(15^{2} = 225\\), so \\(85^{2} − 15^{2} = 7\\,225 − 225 = 7\\,000\\), the value of \\(100 × 70\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "When \\(−6\\) is taken out of \\(−18x − 42\\), what is left in the bracket?",
    "options": [
      {
        "text": "\\(−3x − 7\\)",
        "correct": false,
        "feedback": "Chose \\(−3x − 7\\). Divided each term by +\\(6\\) instead of \\(−6\\), so the signs stayed negative. But \\(−18x ÷ (−6) = 3x\\) and \\(−42 ÷ (−6) = 7\\), both positive.",
        "misconceptionId": "G8-PARTIAL:r10-A"
      },
      {
        "text": "\\(3x + 7\\)",
        "correct": true,
        "feedback": "Correct. \\(−18x ÷ (−6) = 3x\\) and \\(−42 ÷ (−6) = 7\\), so what is left is \\(3x + 7\\). Check: \\(−6(3x + 7) = −18x − 42\\)."
      },
      {
        "text": "\\(3x + 14\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 14\\). Divided \\(−18x\\) by \\(−6\\) correctly but divided \\(−42\\) by \\(−3\\), mixing two different divisors. Since \\(−42 ÷ (−6) = 7\\), the number left is \\(7\\) and not \\(14\\).",
        "misconceptionId": "G8-OTHER:r10-C"
      },
      {
        "text": "\\(6x + 14\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 14\\). Divided each term by \\(−3\\) instead of \\(−6\\), so the bracket came out twice as big as it should be. Here \\(−18x ÷ (−3) = 6x\\), but the factor named is \\(−6\\), and \\(−18x ÷ (−6) = 3x\\).",
        "misconceptionId": "G8-PARTIAL:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a negative common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:r10-A",
        "description": "Chose \\(−3x − 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided each term by +\\(6\\) instead of \\(−6\\), so the signs stayed negative.",
        "remediation": "But \\(−18x ÷ (−6) = 3x\\) and \\(−42 ÷ (−6) = 7\\), both positive."
      },
      {
        "misconceptionId": "G8-OTHER:r10-C",
        "description": "Chose \\(3x + 14\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(−18x\\) by \\(−6\\) correctly but divided \\(−42\\) by \\(−3\\), mixing two different divisors.",
        "remediation": "Since \\(−42 ÷ (−6) = 7\\), the number left is \\(7\\) and not \\(14\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:r10-D",
        "description": "Chose \\(6x + 14\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided each term by \\(−3\\) instead of \\(−6\\), so the bracket came out twice as big as it should be.",
        "remediation": "Here \\(−18x ÷ (−3) = 6x\\), but the factor named is \\(−6\\), and \\(−18x ÷ (−6) = 3x\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A rectangle has area \\(x^{2} + x − 42\\) and length \\(x + 7\\). Which expression is its width?",
    "options": [
      {
        "text": "\\(x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x + 6\\). Swapped the sign of the second number, pairing the \\(7\\) with +\\(6\\). Indeed \\((x + 7)(x + 6) = x^{2} + 13x + 42\\), which is not the area; the \\(6\\) must be negative.",
        "misconceptionId": "G8-SIGN:r11-A"
      },
      {
        "text": "\\(x − 35\\)",
        "correct": false,
        "feedback": "Chose \\(x − 35\\). Added \\(−42\\) and \\(7\\) instead of dividing by \\(7\\), since \\(−42 + 7 = −35\\). Indeed \\((x + 7)(x − 35) = x^{2} − 28x − 245\\), which is not the area.",
        "misconceptionId": "G8-OPSWAP:r11-B"
      },
      {
        "text": "\\(x − 7\\)",
        "correct": false,
        "feedback": "Chose \\(x − 7\\). Copied the \\(7\\) from the length and changed its sign. Indeed \\((x + 7)(x − 7) = x^{2} − 49\\), which is not the area.",
        "misconceptionId": "G8-SIGN:r11-C"
      },
      {
        "text": "\\(x − 6\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × (−6) = −42\\) and \\(7 + (−6) = 1\\), so \\(x^{2} + x − 42 = (x + 7)(x − 6)\\), and the width is \\(x − 6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for factorising with a negative constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r11-A",
        "description": "Chose \\(x + 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the sign of the second number, pairing the \\(7\\) with +\\(6\\).",
        "remediation": "Indeed \\((x + 7)(x + 6) = x^{2} + 13x + 42\\), which is not the area; the \\(6\\) must be negative."
      },
      {
        "misconceptionId": "G8-OPSWAP:r11-B",
        "description": "Chose \\(x − 35\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(−42\\) and \\(7\\) instead of dividing by \\(7\\), since \\(−42 + 7 = −35\\).",
        "remediation": "Indeed \\((x + 7)(x − 35) = x^{2} − 28x − 245\\), which is not the area."
      },
      {
        "misconceptionId": "G8-SIGN:r11-C",
        "description": "Chose \\(x − 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Copied the \\(7\\) from the length and changed its sign.",
        "remediation": "Indeed \\((x + 7)(x − 7) = x^{2} − 49\\), which is not the area."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Two square plots have side lengths \\(p\\) and \\(q\\), with \\(p + q = 9\\) and \\(pq = 20\\). What is their total area?",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. The total area is \\(p^{2} + q^{2}\\), and \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), so \\(p^{2} + q^{2} = (p + q)^{2} − 2pq\\). Then \\(9^{2} − 2 × 20 = 81 − 40 = 41\\)."
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Added the sum \\(9\\) and the product \\(20\\) to get \\(29\\), as if the total area were \\(p + q + pq\\), but the areas are squares: \\(9^{2} − 2 × 20 = 81 − 40 = 41\\).",
        "misconceptionId": "G8-AREA:r12-B"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Gave the area of the rectangle with sides \\(p\\) and \\(q\\), which is \\(pq\\), instead of the areas of the two squares. The squares have total area \\(9^{2} − 2 × 20 = 81 − 40 = 41\\).",
        "misconceptionId": "G8-WRONGOP:r12-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Found twice the product, \\(2 × 20 = 40\\), and stopped, leaving out the square of the sum, \\(9^{2} = 81\\). Taking \\(40\\) from \\(81\\) gives \\(81 − 40 = 41\\).",
        "misconceptionId": "G8-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(p^{2} + q^{2}\\) from a sum and a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREA:r12-B",
        "description": "Chose \\(29\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Added the sum \\(9\\) and the product \\(20\\) to get \\(29\\), as if the total area were \\(p + q + pq\\), but the areas are squares: \\(9^{2} − 2 × 20 = 81 − 40 = 41\\).",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G8-WRONGOP:r12-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Gave the area of the rectangle with sides \\(p\\) and \\(q\\), which is \\(pq\\), instead of the areas of the two squares.",
        "remediation": "The squares have total area \\(9^{2} − 2 × 20 = 81 − 40 = 41\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r12-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found twice the product, \\(2 × 20 = 40\\), and stopped, leaving out the square of the sum, \\(9^{2} = 81\\).",
        "remediation": "Taking \\(40\\) from \\(81\\) gives \\(81 − 40 = 41\\)."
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
  title: "Identities and Factorisation — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Terms and monomial products, expanding and the three identities, identities on numbers, factorising by common factors, factorising with identities and trinomials, division, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: terms and products of terms, expanding and the three identities, using identities on numbers, factorising by common factors, factorising with the identities and with trinomials, and problems that need two of these at once. Write your working on paper before you choose. ≡ means identically equal: true for every value of the letters. Powers are written with ² and ³. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 10,201. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
