// Identities and Factorisation — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-expressions-identities-factorising-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch17IdentitiesFactorisationL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-17-identities-factorisation";
const CHAPTER_NAME = "Identities and Factorisation";
const LEVEL = 2;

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
    "question": "How many of the terms \\(9y\\), \\(12x\\), \\(−y\\), \\(15y^{2}\\), \\(8y\\), \\(11y\\) are like \\(7y\\)?",
    "options": [
      {
        "text": "\\(3\\) terms",
        "correct": false,
        "feedback": "Chose \\(3\\) terms. Left out \\(−y\\) because it has a minus sign. A sign does not make a term unlike, since \\(−y\\) is \\(−1\\) times \\(y\\), so \\(9y\\), \\(−y\\), \\(8y\\) and \\(11y\\) are all like \\(7y\\), which is \\(4\\) terms.",
        "misconceptionId": "G8-SIGN:w1-A"
      },
      {
        "text": "\\(5\\) terms",
        "correct": false,
        "feedback": "Chose \\(5\\) terms. Counted \\(15y^{2}\\) as well because it contains \\(y\\). It is \\(y\\) times \\(y\\), a different power, so only \\(9y\\), \\(−y\\), \\(8y\\) and \\(11y\\) are like \\(7y\\), which is \\(4\\) terms.",
        "misconceptionId": "G8-COUNT:w1-B"
      },
      {
        "text": "\\(4\\) terms",
        "correct": true,
        "feedback": "Correct. Like \\(7y\\) means the letter \\(y\\) to the first power: \\(9y\\), \\(−y\\), \\(8y\\) and \\(11y\\) qualify, while \\(12x\\) has another letter and \\(15y^{2}\\) another power, so \\(4\\) terms."
      },
      {
        "text": "\\(6\\) terms",
        "correct": false,
        "feedback": "Chose \\(6\\) terms. Counted every term in the list because each one has a letter. The terms \\(12x\\) and \\(15y^{2}\\) do not match \\(7y\\), so the count is \\(4\\) terms.",
        "misconceptionId": "G8-PARTIAL:w1-D"
      }
    ],
    "retryHint": "Check the letter and its power in each term, and ignore the number and sign in front.",
    "backward": "Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w1-A",
        "description": "Chose \\(3\\) terms",
        "rootCause": "Sign Error (Negative Numbers) — Left out \\(−y\\) because it has a minus sign.",
        "remediation": "A sign does not make a term unlike, since \\(−y\\) is \\(−1\\) times \\(y\\), so \\(9y\\), \\(−y\\), \\(8y\\) and \\(11y\\) are all like \\(7y\\), which is \\(4\\) terms."
      },
      {
        "misconceptionId": "G8-COUNT:w1-B",
        "description": "Chose \\(5\\) terms",
        "rootCause": "Counting Off-By-One — Counted \\(15y^{2}\\) as well because it contains \\(y\\).",
        "remediation": "It is \\(y\\) times \\(y\\), a different power, so only \\(9y\\), \\(−y\\), \\(8y\\) and \\(11y\\) are like \\(7y\\), which is \\(4\\) terms."
      },
      {
        "misconceptionId": "G8-PARTIAL:w1-D",
        "description": "Chose \\(6\\) terms",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted every term in the list because each one has a letter.",
        "remediation": "The terms \\(12x\\) and \\(15y^{2}\\) do not match \\(7y\\), so the count is \\(4\\) terms."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A rectangle's length is \\(x + 6\\) and its width is \\(x − 3\\). Write its area without brackets.",
    "options": [
      {
        "text": "\\(x^{2} + 3x − 18\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 6)(x − 3) = x^{2} − 3x + 6x − 18 = x^{2} + 3x − 18\\)."
      },
      {
        "text": "\\(x^{2} + 9x − 18\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 9x − 18\\). Added \\(6\\) and \\(3\\) for the middle term and forgot the minus sign of \\(−3\\). The middle term uses \\(6 + (−3) = 3\\).",
        "misconceptionId": "G8-MIDDLE:w2-B"
      },
      {
        "text": "\\(x^{2} + 3x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 3x + 18\\). Multiplied \\(6\\) by \\(−3\\) and dropped the minus sign, so the constant came out +\\(18\\). The product is \\(6 × (−3) = −18\\).",
        "misconceptionId": "G8-SIGN:w2-C"
      },
      {
        "text": "\\(x^{2} − 18\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 18\\). Multiplied the first terms and the last terms only, leaving out the two middle products. All four products count: \\((x + 6)(x − 3) = x^{2} − 3x + 6x − 18 = x^{2} + 3x − 18\\).",
        "misconceptionId": "G8-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Write down all four products first, then collect the middle terms.",
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:w2-B",
        "description": "Chose \\(x^{2} + 9x − 18\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Added \\(6\\) and \\(3\\) for the middle term and forgot the minus sign of \\(−3\\).",
        "remediation": "The middle term uses \\(6 + (−3) = 3\\)."
      },
      {
        "misconceptionId": "G8-SIGN:w2-C",
        "description": "Chose \\(x^{2} + 3x + 18\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(6\\) by \\(−3\\) and dropped the minus sign, so the constant came out +\\(18\\).",
        "remediation": "The product is \\(6 × (−3) = −18\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-D",
        "description": "Chose \\(x^{2} − 18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the first terms and the last terms only, leaving out the two middle products.",
        "remediation": "All four products count: \\((x + 6)(x − 3) = x^{2} − 3x + 6x − 18 = x^{2} + 3x − 18\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square floor has sides of \\(98\\) metres. Work out its area in square metres without a calculator.",
    "options": [
      {
        "text": "\\(10\\,404\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,404\\). Added the middle term, \\(10\\,000 + 400 + 4 = 10\\,404\\), as if \\(98\\) were \\(100 + 2\\). But \\(98\\) is \\(100 − 2\\), so the middle term is subtracted: \\(10\\,000 − 400 + 4 = 9\\,604\\).",
        "misconceptionId": "G8-MIDDLE:w3-A"
      },
      {
        "text": "\\(9\\,996\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,996\\). Squared \\(100\\) and \\(2\\) separately and subtracted, \\(10\\,000 − 4 = 9\\,996\\), which leaves out the middle term \\(2 × 100 × 2 = 400\\). The full working is \\(10\\,000 − 400 + 4 = 9\\,604\\).",
        "misconceptionId": "G8-MIDDLE:w3-B"
      },
      {
        "text": "\\(9\\,804\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,804\\). Took the middle term once, \\(100 × 2 = 200\\), so the sum was \\(10\\,000 − 200 + 4 = 9\\,804\\), instead of doubling it. The middle term is \\(400\\), so \\(10\\,000 − 400 + 4 = 9\\,604\\).",
        "misconceptionId": "G8-OPSWAP:w3-C"
      },
      {
        "text": "\\(9\\,604\\)",
        "correct": true,
        "feedback": "Correct. \\(98 = 100 − 2\\), so \\(98^{2} = (100 − 2)^{2} = 100^{2} − 2 × 100 × 2 + 2^{2} = 10\\,000 − 400 + 4 = 9\\,604\\)."
      }
    ],
    "retryHint": "Write \\(98\\) as \\(100\\) minus a small number, then square that bracket.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:w3-A",
        "description": "Chose \\(10\\,404\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Added the middle term, \\(10\\,000 + 400 + 4 = 10\\,404\\), as if \\(98\\) were \\(100 + 2\\).",
        "remediation": "But \\(98\\) is \\(100 − 2\\), so the middle term is subtracted: \\(10\\,000 − 400 + 4 = 9\\,604\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w3-B",
        "description": "Chose \\(9\\,996\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared \\(100\\) and \\(2\\) separately and subtracted, \\(10\\,000 − 4 = 9\\,996\\), which leaves out the middle term \\(2 × 100 × 2 = 400\\).",
        "remediation": "The full working is \\(10\\,000 − 400 + 4 = 9\\,604\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w3-C",
        "description": "Chose \\(9\\,804\\)",
        "rootCause": "Wrong Operation Substituted — Took the middle term once, \\(100 × 2 = 200\\), so the sum was \\(10\\,000 − 200 + 4 = 9\\,804\\), instead of doubling it.",
        "remediation": "The middle term is \\(400\\), so \\(10\\,000 − 400 + 4 = 9\\,604\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which of these divides \\(18x^{2}y\\) exactly, leaving no remainder?",
    "options": [
      {
        "text": "\\(12xy\\)",
        "correct": false,
        "feedback": "Chose \\(12xy\\). Tried \\(12\\) as the number part with the letters \\(x\\) and \\(y\\), but \\(12\\) does not divide \\(18\\) exactly, so \\(12xy\\) leaves a remainder.",
        "misconceptionId": "G8-FACTORTHM:w4-A"
      },
      {
        "text": "\\(9xy\\)",
        "correct": true,
        "feedback": "Correct. \\(18x^{2}y ÷ 9xy = 2x\\) with nothing left over, so \\(9xy\\) divides \\(18x^{2}y\\) exactly."
      },
      {
        "text": "\\(x^{3}y\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3}y\\). Raised \\(x^{2}\\) to \\(x^{3}\\) because \\(x\\) is part of the expression, but \\(18x^{2}y\\) has only two \\(x\\)'s multiplied together, so \\(x^{3}\\) cannot divide it.",
        "misconceptionId": "G8-RATIO:w4-C"
      },
      {
        "text": "\\(36x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(36x^{2}y\\). Doubled \\(18x^{2}y\\) to reach \\(36x^{2}y\\), which is a multiple of it, and an exact divisor cannot be bigger than \\(18x^{2}y\\) in its number part.",
        "misconceptionId": "G8-FACTORTHM:w4-D"
      }
    ],
    "retryHint": "Divide \\(18x^{2}y\\) by each option and look for an answer with a whole number and no letter left underneath.",
    "backward": "Stage 8 8Ae.03, taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORTHM:w4-A",
        "description": "Chose \\(12xy\\)",
        "rootCause": "Factor Theorem Not Verified — Tried \\(12\\) as the number part with the letters \\(x\\) and \\(y\\), but \\(12\\) does not divide \\(18\\) exactly, so \\(12xy\\) leaves a remainder.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G8-RATIO:w4-C",
        "description": "Chose \\(x^{3}y\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Raised \\(x^{2}\\) to \\(x^{3}\\) because \\(x\\) is part of the expression, but \\(18x^{2}y\\) has only two \\(x\\)'s multiplied together, so \\(x^{3}\\) cannot divide it.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G8-FACTORTHM:w4-D",
        "description": "Chose \\(36x^{2}y\\)",
        "rootCause": "Factor Theorem Not Verified — Doubled \\(18x^{2}y\\) to reach \\(36x^{2}y\\), which is a multiple of it, and an exact divisor cannot be bigger than \\(18x^{2}y\\) in its number part.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Write \\(81 − q^{2}\\) as a product of two brackets.",
    "options": [
      {
        "text": "\\((9 − q)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((9 − q)^{2}\\). Squared a single bracket, but \\((9 − q)^{2} = 81 − 18q + q^{2}\\) has a middle term. The two brackets need opposite signs, so \\(81 − q^{2} = (9 + q)(9 − q)\\).",
        "misconceptionId": "G8-MIDDLE:w5-A"
      },
      {
        "text": "\\((9 + q)(q − 9)\\)",
        "correct": false,
        "feedback": "Chose \\((9 + q)(q − 9)\\). Wrote the second bracket the wrong way round. Indeed \\((9 + q)(q − 9) = q^{2} − 81\\), which has the opposite sign to \\(81 − q^{2}\\).",
        "misconceptionId": "G8-ROUND:w5-B"
      },
      {
        "text": "\\((81 + q)(81 − q)\\)",
        "correct": false,
        "feedback": "Chose \\((81 + q)(81 − q)\\). Put \\(81\\) itself in the brackets instead of the number that multiplies by itself to give \\(81\\). Since \\(81 × 81 = 6\\,561\\), the brackets give \\((81 + q)(81 − q) = 6\\,561 − q^{2}\\).",
        "misconceptionId": "G8-WRONGOP:w5-C"
      },
      {
        "text": "\\((9 + q)(9 − q)\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 9 = 81\\), so \\(81 − q^{2} = 9^{2} − q^{2} = (9 + q)(9 − q)\\)."
      }
    ],
    "retryHint": "Write \\(81\\) as a number multiplied by itself, then decide which signs the two brackets need.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:w5-A",
        "description": "Chose \\((9 − q)^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared a single bracket, but \\((9 − q)^{2} = 81 − 18q + q^{2}\\) has a middle term.",
        "remediation": "The two brackets need opposite signs, so \\(81 − q^{2} = (9 + q)(9 − q)\\)."
      },
      {
        "misconceptionId": "G8-ROUND:w5-B",
        "description": "Chose \\((9 + q)(q − 9)\\)",
        "rootCause": "Rounding or Significant Figures Error — Wrote the second bracket the wrong way round.",
        "remediation": "Indeed \\((9 + q)(q − 9) = q^{2} − 81\\), which has the opposite sign to \\(81 − q^{2}\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w5-C",
        "description": "Chose \\((81 + q)(81 − q)\\)",
        "rootCause": "Wrong Operation Substituted — Put \\(81\\) itself in the brackets instead of the number that multiplies by itself to give \\(81\\).",
        "remediation": "Since \\(81 × 81 = 6\\,561\\), the brackets give \\((81 + q)(81 − q) = 6\\,561 − q^{2}\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A rectangle has length \\(x + 3\\) and width \\(x − 1\\). Expand to write its area, then find the area when \\(x = 8\\).",
    "options": [
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Expanded to \\(x^{2} − 3\\), leaving out the middle term, so \\(8^{2} − 3 = 64 − 3 = 61\\). The full expansion is \\((x + 3)(x − 1) = x^{2} − x + 3x − 3 = x^{2} + 2x − 3\\), which gives \\(64 + 16 − 3 = 77\\).",
        "misconceptionId": "G8-MIDDLE:w6-A"
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). Multiplied \\(3\\) and \\(−1\\) to get +\\(3\\) for the constant, so \\(64 + 16 + 3 = 83\\). But \\(3 × (−1) = −3\\), so the area is \\(64 + 16 − 3 = 77\\).",
        "misconceptionId": "G8-AREA:w6-B"
      },
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)(x − 1) = x^{2} − x + 3x − 3 = x^{2} + 2x − 3\\), and at \\(x = 8\\) this is \\(8^{2} + 2 × 8 − 3 = 64 + 16 − 3 = 77\\)."
      },
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). Added the cross terms as \\(3x + x = 4x\\) instead of \\(3x − x = 2x\\), so \\(64 + 32 − 3 = 93\\). The correct cross terms give \\(64 + 16 − 3 = 77\\).",
        "misconceptionId": "G8-MIDDLE:w6-D"
      }
    ],
    "retryHint": "Multiply each term of one bracket by each term of the other, collect the \\(x\\) terms, then put in the value of \\(x\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:w6-A",
        "description": "Chose \\(61\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Expanded to \\(x^{2} − 3\\), leaving out the middle term, so \\(8^{2} − 3 = 64 − 3 = 61\\).",
        "remediation": "The full expansion is \\((x + 3)(x − 1) = x^{2} − x + 3x − 3 = x^{2} + 2x − 3\\), which gives \\(64 + 16 − 3 = 77\\)."
      },
      {
        "misconceptionId": "G8-AREA:w6-B",
        "description": "Chose \\(83\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Multiplied \\(3\\) and \\(−1\\) to get +\\(3\\) for the constant, so \\(64 + 16 + 3 = 83\\).",
        "remediation": "But \\(3 × (−1) = −3\\), so the area is \\(64 + 16 − 3 = 77\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w6-D",
        "description": "Chose \\(93\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Added the cross terms as \\(3x + x = 4x\\) instead of \\(3x − x = 2x\\), so \\(64 + 32 − 3 = 93\\).",
        "remediation": "The correct cross terms give \\(64 + 16 − 3 = 77\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A square has side \\(y + 4\\). Write its area in expanded form.",
    "options": [
      {
        "text": "\\(y^{2} + 8y + 16\\)",
        "correct": true,
        "feedback": "Correct. \\((y + 4)^{2} = (y + 4)(y + 4) = y^{2} + 4y + 4y + 16 = y^{2} + 8y + 16\\)."
      },
      {
        "text": "\\(y^{2} + 4y + 16\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} + 4y + 16\\). Counted the middle product \\(y × 4\\) once, though it appears twice. Together \\(y × 4 + 4 × y = 8y\\).",
        "misconceptionId": "G8-COUNT:w7-B"
      },
      {
        "text": "\\(y^{2} + 8y + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} + 8y + 8\\). Doubled the \\(4\\) to get the constant \\(8\\) instead of squaring it. The constant is \\(4^{2} = 16\\).",
        "misconceptionId": "G8-OPSWAP:w7-C"
      },
      {
        "text": "\\(y^{2} + 16\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} + 16\\). Squared each term separately and left out the middle term. The area is \\((y + 4)(y + 4) = y^{2} + 4y + 4y + 16 = y^{2} + 8y + 16\\).",
        "misconceptionId": "G8-MIDDLE:w7-D"
      }
    ],
    "retryHint": "Write the side twice as two brackets side by side and multiply them out.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w7-B",
        "description": "Chose \\(y^{2} + 4y + 16\\)",
        "rootCause": "Counting Off-By-One — Counted the middle product \\(y × 4\\) once, though it appears twice.",
        "remediation": "Together \\(y × 4 + 4 × y = 8y\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w7-C",
        "description": "Chose \\(y^{2} + 8y + 8\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(4\\) to get the constant \\(8\\) instead of squaring it.",
        "remediation": "The constant is \\(4^{2} = 16\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w7-D",
        "description": "Chose \\(y^{2} + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared each term separately and left out the middle term.",
        "remediation": "The area is \\((y + 4)(y + 4) = y^{2} + 4y + 4y + 16 = y^{2} + 8y + 16\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A rectangle has area \\(y^{2} + 8y + 15\\). Write the area as a product of its two sides.",
    "options": [
      {
        "text": "\\((y + 1)(y + 15)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 1)(y + 15)\\). Picked two numbers that multiply to \\(15\\) but add to \\(16\\), not \\(8\\). Indeed \\((y + 1)(y + 15) = y^{2} + 16y + 15\\), so the middle term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:w8-A"
      },
      {
        "text": "\\((y + 3)(y + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 5 = 15\\) and \\(3 + 5 = 8\\), so \\(y^{2} + 8y + 15 = (y + 3)(y + 5)\\)."
      },
      {
        "text": "\\((y − 3)(y − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((y − 3)(y − 5)\\). Gave both numbers a minus sign although \\(8y\\) is positive. Indeed \\((y − 3)(y − 5) = y^{2} − 8y + 15\\), so the middle sign is wrong.",
        "misconceptionId": "G8-SIGN:w8-C"
      },
      {
        "text": "\\((y + 2)(y + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 2)(y + 6)\\). Picked two numbers that add to \\(8\\) but multiply to \\(12\\), not \\(15\\). Indeed \\((y + 2)(y + 6) = y^{2} + 8y + 12\\), so the last term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:w8-D"
      }
    ],
    "retryHint": "Try pairs of whole numbers in the two brackets and multiply each pair out until the middle term matches.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORPAIR:w8-A",
        "description": "Chose \\((y + 1)(y + 15)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that multiply to \\(15\\) but add to \\(16\\), not \\(8\\).",
        "remediation": "Indeed \\((y + 1)(y + 15) = y^{2} + 16y + 15\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:w8-C",
        "description": "Chose \\((y − 3)(y − 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave both numbers a minus sign although \\(8y\\) is positive.",
        "remediation": "Indeed \\((y − 3)(y − 5) = y^{2} − 8y + 15\\), so the middle sign is wrong."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:w8-D",
        "description": "Chose \\((y + 2)(y + 6)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that add to \\(8\\) but multiply to \\(12\\), not \\(15\\).",
        "remediation": "Indeed \\((y + 2)(y + 6) = y^{2} + 8y + 12\\), so the last term is wrong."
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
    "question": "Find the product \\((−3x)(−4xy)\\).",
    "options": [
      {
        "text": "\\(−12x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(−12x^{2}y\\). Kept the minus sign, although a negative times a negative is positive. The coefficients give \\((−3) × (−4) = 12\\), so the product is \\(12x^{2}y\\).",
        "misconceptionId": "G8-SIGN:d1-A"
      },
      {
        "text": "\\(−7x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(−7x^{2}y\\). Added the coefficients \\(−3\\) and \\(−4\\) instead of multiplying them. The coefficients multiply, \\((−3) × (−4) = 12\\), so the product is \\(12x^{2}y\\).",
        "misconceptionId": "G8-OPSWAP:d1-B"
      },
      {
        "text": "\\(12x^{2}y\\)",
        "correct": true,
        "feedback": "Correct. Multiply the coefficients with their signs, then the letters: \\((−3x)(−4xy) = (−3) × (−4) × x × x × y = 12x^{2}y\\)."
      },
      {
        "text": "\\(12xy\\)",
        "correct": false,
        "feedback": "Chose \\(12xy\\). Multiplied the coefficients but wrote \\(x × x\\) as \\(x\\). Equal letters add their powers, so \\(x × x = x^{2}\\) and the product is \\(12x^{2}y\\).",
        "misconceptionId": "G8-DEGREE:d1-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d1-A",
        "description": "Chose \\(−12x^{2}y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Kept the minus sign, although a negative times a negative is positive.",
        "remediation": "The coefficients give \\((−3) × (−4) = 12\\), so the product is \\(12x^{2}y\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d1-B",
        "description": "Chose \\(−7x^{2}y\\)",
        "rootCause": "Wrong Operation Substituted — Added the coefficients \\(−3\\) and \\(−4\\) instead of multiplying them.",
        "remediation": "The coefficients multiply, \\((−3) × (−4) = 12\\), so the product is \\(12x^{2}y\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:d1-D",
        "description": "Chose \\(12xy\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Multiplied the coefficients but wrote \\(x × x\\) as \\(x\\).",
        "remediation": "Equal letters add their powers, so \\(x × x = x^{2}\\) and the product is \\(12x^{2}y\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((3p + 5)^{2}\\).",
    "options": [
      {
        "text": "\\(3p^{2} + 30p + 25\\)",
        "correct": false,
        "feedback": "Chose \\(3p^{2} + 30p + 25\\). Squared the \\(p\\) but not the \\(3\\), so the first term came out as \\(3p^{2}\\). The whole term is squared: \\((3p)^{2} = 3p × 3p = 9p^{2}\\).",
        "misconceptionId": "G8-PARTIAL:d2-A"
      },
      {
        "text": "\\(9p^{2} + 30p + 25\\)",
        "correct": true,
        "feedback": "Correct. \\((3p + 5)^{2} = (3p)^{2} + 2 × 3p × 5 + 5^{2} = 9p^{2} + 30p + 25\\)."
      },
      {
        "text": "\\(9p^{2} + 15p + 25\\)",
        "correct": false,
        "feedback": "Chose \\(9p^{2} + 15p + 25\\). Took the middle term as \\(3p × 5\\) once instead of twice. Twice makes \\(2 × 3p × 5 = 30p\\).",
        "misconceptionId": "G8-MIDDLE:d2-C"
      },
      {
        "text": "\\(9p^{2} + 25\\)",
        "correct": false,
        "feedback": "Chose \\(9p^{2} + 25\\). Squared each term separately and left out the middle term. The middle term is \\(2 × 3p × 5 = 30p\\).",
        "misconceptionId": "G8-MIDDLE:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:d2-A",
        "description": "Chose \\(3p^{2} + 30p + 25\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(p\\) but not the \\(3\\), so the first term came out as \\(3p^{2}\\).",
        "remediation": "The whole term is squared: \\((3p)^{2} = 3p × 3p = 9p^{2}\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d2-C",
        "description": "Chose \\(9p^{2} + 15p + 25\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Took the middle term as \\(3p × 5\\) once instead of twice.",
        "remediation": "Twice makes \\(2 × 3p × 5 = 30p\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d2-D",
        "description": "Chose \\(9p^{2} + 25\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared each term separately and left out the middle term.",
        "remediation": "The middle term is \\(2 × 3p × 5 = 30p\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "By how much is \\(1\\,507^{2}\\) greater than \\(1\\,493^{2}\\), without a calculator?",
    "options": [
      {
        "text": "\\(21\\,098\\)",
        "correct": false,
        "feedback": "Chose \\(21\\,098\\). Multiplied the difference \\(14\\) by \\(1\\,507\\) alone, \\(14 × 1\\,507 = 21\\,098\\), instead of by the sum of both numbers. The sum is \\(1\\,507 + 1\\,493 = 3\\,000\\), so \\(3\\,000 × 14 = 42\\,000\\).",
        "misconceptionId": "G8-WRONGOP:d3-A"
      },
      {
        "text": "\\(3\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\). Added the two numbers, \\(1\\,507 + 1\\,493 = 3\\,000\\), and stopped without multiplying by the difference \\(14\\). Multiplying gives \\(3\\,000 × 14 = 42\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(196\\)",
        "correct": false,
        "feedback": "Chose \\(196\\). Squared the difference of the numbers, \\(14^{2} = 196\\), and gave that as the difference of the squares. The sum \\(3\\,000\\) is a factor too: \\(1\\,507^{2} − 1\\,493^{2} = 3\\,000 × 14 = 42\\,000\\).",
        "misconceptionId": "G8-OTHER:d3-C"
      },
      {
        "text": "\\(42\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,507^{2} − 1\\,493^{2} = (1\\,507 + 1\\,493)(1\\,507 − 1\\,493) = 3\\,000 × 14 = 42\\,000\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d3-A",
        "description": "Chose \\(21\\,098\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the difference \\(14\\) by \\(1\\,507\\) alone, \\(14 × 1\\,507 = 21\\,098\\), instead of by the sum of both numbers.",
        "remediation": "The sum is \\(1\\,507 + 1\\,493 = 3\\,000\\), so \\(3\\,000 × 14 = 42\\,000\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-B",
        "description": "Chose \\(3\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two numbers, \\(1\\,507 + 1\\,493 = 3\\,000\\), and stopped without multiplying by the difference \\(14\\).",
        "remediation": "Multiplying gives \\(3\\,000 × 14 = 42\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-C",
        "description": "Chose \\(196\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Squared the difference of the numbers, \\(14^{2} = 196\\), and gave that as the difference of the squares.",
        "remediation": "The sum \\(3\\,000\\) is a factor too: \\(1\\,507^{2} − 1\\,493^{2} = 3\\,000 × 14 = 42\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(12xy − 18x\\) completely. Write your answer as a product.",
    "options": [
      {
        "text": "\\(6x(2y − 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(12xy\\) and \\(18x\\) is \\(6x\\), with \\(12xy ÷ 6x = 2y\\) and \\(18x ÷ 6x = 3\\), so \\(6x(2y − 3)\\). Check: \\(6x(2y − 3) = 12xy − 18x\\)."
      },
      {
        "text": "\\(12x(y − 18)\\)",
        "correct": false,
        "feedback": "Chose \\(12x(y − 18)\\). Took out \\(12x\\), the number and letters of the first term, and left the \\(18\\) unchanged inside. Expanding it gives \\(12x(y − 18) = 12xy − 216x\\).",
        "misconceptionId": "G8-OTHER:d4-B"
      },
      {
        "text": "\\(6x(2y − 3x)\\)",
        "correct": false,
        "feedback": "Chose \\(6x(2y − 3x)\\). Divided \\(18\\) by \\(6\\) but kept the \\(x\\) in \\(18x\\) after \\(x\\) had already been taken out. Expanding it gives \\(6x(2y − 3x) = 12xy − 18x^{2}\\).",
        "misconceptionId": "G8-OTHER:d4-C"
      },
      {
        "text": "\\(6(2y − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(6(2y − 3)\\). Took out only the number \\(6\\) and dropped the letter \\(x\\) from both terms instead of keeping \\(x\\) in the factor. Expanding it gives \\(6(2y − 3) = 12y − 18\\), which lost an \\(x\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, factorising by the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d4-B",
        "description": "Chose \\(12x(y − 18)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took out \\(12x\\), the number and letters of the first term, and left the \\(18\\) unchanged inside.",
        "remediation": "Expanding it gives \\(12x(y − 18) = 12xy − 216x\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d4-C",
        "description": "Chose \\(6x(2y − 3x)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(18\\) by \\(6\\) but kept the \\(x\\) in \\(18x\\) after \\(x\\) had already been taken out.",
        "remediation": "Expanding it gives \\(6x(2y − 3x) = 12xy − 18x^{2}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d4-D",
        "description": "Chose \\(6(2y − 3)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took out only the number \\(6\\) and dropped the letter \\(x\\) from both terms instead of keeping \\(x\\) in the factor.",
        "remediation": "Expanding it gives \\(6(2y − 3) = 12y − 18\\), which lost an \\(x\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(x^{2} + 14xy + 40y^{2}\\).",
    "options": [
      {
        "text": "\\((x + 5y)(x + 8y)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5y)(x + 8y)\\). Settled for \\(5\\) and \\(8\\) since \\(5 × 8 = 40\\), yet the middle coefficient would then be \\(13\\) and not the \\(14\\) asked for. Indeed \\((x + 5y)(x + 8y) = x^{2} + 13xy + 40y^{2}\\), so the middle term is wrong.",
        "misconceptionId": "G8-DEGREE:d5-A"
      },
      {
        "text": "\\((x + 4)(x + 10)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x + 10)\\). Dropped the letter \\(y\\) from both brackets. Indeed \\((x + 4)(x + 10) = x^{2} + 14x + 40\\), which has no \\(y\\) at all.",
        "misconceptionId": "G8-LIKETERMS:d5-B"
      },
      {
        "text": "\\((x + 4y)(x + 10y)\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 10 = 40\\) and \\(4 + 10 = 14\\), so \\(x^{2} + 14xy + 40y^{2} = (x + 4y)(x + 10y)\\)."
      },
      {
        "text": "\\((x + 7y)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 7y)^{2}\\). Halved \\(14\\) and squared the bracket, so the numbers add to \\(14\\) but multiply to \\(49\\), not \\(40\\). Indeed \\((x + 7y)^{2} = x^{2} + 14xy + 49y^{2}\\), so the last term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d5-A",
        "description": "Chose \\((x + 5y)(x + 8y)\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Settled for \\(5\\) and \\(8\\) since \\(5 × 8 = 40\\), yet the middle coefficient would then be \\(13\\) and not the \\(14\\) asked for.",
        "remediation": "Indeed \\((x + 5y)(x + 8y) = x^{2} + 13xy + 40y^{2}\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-LIKETERMS:d5-B",
        "description": "Chose \\((x + 4)(x + 10)\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Dropped the letter \\(y\\) from both brackets.",
        "remediation": "Indeed \\((x + 4)(x + 10) = x^{2} + 14x + 40\\), which has no \\(y\\) at all."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:d5-D",
        "description": "Chose \\((x + 7y)^{2}\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Halved \\(14\\) and squared the bracket, so the numbers add to \\(14\\) but multiply to \\(49\\), not \\(40\\).",
        "remediation": "Indeed \\((x + 7y)^{2} = x^{2} + 14xy + 49y^{2}\\), so the last term is wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The expression \\(p^{2}\\) − ☐\\(pq + 25q^{2}\\) is a perfect square, and ☐ is positive. What is ☐?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Took the square root of \\(25q^{2}\\) to get \\(5q\\) and used \\(5\\) as the coefficient, leaving out the doubling. The square \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\) has coefficient \\(10\\).",
        "misconceptionId": "G8-DEGREE:d6-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Copied the coefficient \\(25\\) from the last term into the middle term, but the middle coefficient is twice the root: \\(2 × 5 = 10\\), and \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\).",
        "misconceptionId": "G8-MIDDLE:d6-B"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Doubled \\(25\\) to get \\(50\\) instead of doubling the square root, where \\(2 × 5 = 10\\). The square \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\) has coefficient \\(10\\).",
        "misconceptionId": "G8-OPSWAP:d6-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(25q^{2} = (5q)^{2}\\), so the square is \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\), and ☐ = \\(10\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d6-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Took the square root of \\(25q^{2}\\) to get \\(5q\\) and used \\(5\\) as the coefficient, leaving out the doubling.",
        "remediation": "The square \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\) has coefficient \\(10\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d6-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Copied the coefficient \\(25\\) from the last term into the middle term, but the middle coefficient is twice the root: \\(2 × 5 = 10\\), and \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G8-OPSWAP:d6-C",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(25\\) to get \\(50\\) instead of doubling the square root, where \\(2 × 5 = 10\\).",
        "remediation": "The square \\((p − 5q)^{2} = p^{2} − 10pq + 25q^{2}\\) has coefficient \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Simplify \\(−24x^{3} ÷ 8x\\).",
    "options": [
      {
        "text": "\\(−3x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Divide the coefficients with their signs and take one \\(x\\) away from \\(x^{3}\\): \\(−24x^{3} ÷ 8x = (−24 ÷ 8) × (x^{3} ÷ x) = −3x^{2}\\)."
      },
      {
        "text": "\\(−3x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−3x^{3}\\). Divided the coefficients but did not reduce the power, as if the \\(x\\) in \\(8x\\) had not cancelled. Since \\(x^{3} ÷ x = x^{2}\\), the answer is \\(−3x^{2}\\).",
        "misconceptionId": "G8-INDEX:d7-B"
      },
      {
        "text": "\\(3x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2}\\). Divided \\(24\\) by \\(8\\) and dropped the minus sign. A negative divided by a positive is negative, so \\(−24 ÷ 8 = −3\\) and the answer is \\(−3x^{2}\\).",
        "misconceptionId": "G8-SIGN:d7-C"
      },
      {
        "text": "\\(−16x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−16x^{2}\\). Subtracted the coefficients, \\(8 − 24\\), instead of dividing them. Division gives \\(−24 ÷ 8 = −3\\), so the answer is \\(−3x^{2}\\).",
        "misconceptionId": "G8-OPSWAP:d7-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:d7-B",
        "description": "Chose \\(−3x^{3}\\)",
        "rootCause": "Exponent Rule Confused — Divided the coefficients but did not reduce the power, as if the \\(x\\) in \\(8x\\) had not cancelled.",
        "remediation": "Since \\(x^{3} ÷ x = x^{2}\\), the answer is \\(−3x^{2}\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d7-C",
        "description": "Chose \\(3x^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(24\\) by \\(8\\) and dropped the minus sign.",
        "remediation": "A negative divided by a positive is negative, so \\(−24 ÷ 8 = −3\\) and the answer is \\(−3x^{2}\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d7-D",
        "description": "Chose \\(−16x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the coefficients, \\(8 − 24\\), instead of dividing them.",
        "remediation": "Division gives \\(−24 ÷ 8 = −3\\), so the answer is \\(−3x^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((5q − 4)^{2}\\).",
    "options": [
      {
        "text": "\\(5q^{2} − 40q + 16\\)",
        "correct": false,
        "feedback": "Chose \\(5q^{2} − 40q + 16\\). Squared the \\(q\\) but not the \\(5\\), so the first term came out as \\(5q^{2}\\). The whole term is squared: \\((5q)^{2} = 25q^{2}\\).",
        "misconceptionId": "G8-PARTIAL:d8-A"
      },
      {
        "text": "\\(25q^{2} − 40q + 16\\)",
        "correct": true,
        "feedback": "Correct. \\((5q − 4)^{2} = (5q)^{2} − 2 × 5q × 4 + 4^{2} = 25q^{2} − 40q + 16\\)."
      },
      {
        "text": "\\(25q^{2} − 16\\)",
        "correct": false,
        "feedback": "Chose \\(25q^{2} − 16\\). Treated \\((5q − 4)^{2}\\) as the difference of two squares and left out the middle term. The square is \\((5q − 4)(5q − 4) = 25q^{2} − 20q − 20q + 16 = 25q^{2} − 40q + 16\\).",
        "misconceptionId": "G8-MIDDLE:d8-C"
      },
      {
        "text": "\\(25q^{2} + 40q + 16\\)",
        "correct": false,
        "feedback": "Chose \\(25q^{2} + 40q + 16\\). Gave the middle term a plus sign, as if the bracket were \\((5q + 4)^{2}\\). With a minus sign the middle term is \\(2 × 5q × (−4) = −40q\\).",
        "misconceptionId": "G8-MIDDLE:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:d8-A",
        "description": "Chose \\(5q^{2} − 40q + 16\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(q\\) but not the \\(5\\), so the first term came out as \\(5q^{2}\\).",
        "remediation": "The whole term is squared: \\((5q)^{2} = 25q^{2}\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d8-C",
        "description": "Chose \\(25q^{2} − 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treated \\((5q − 4)^{2}\\) as the difference of two squares and left out the middle term.",
        "remediation": "The square is \\((5q − 4)(5q − 4) = 25q^{2} − 20q − 20q + 16 = 25q^{2} − 40q + 16\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d8-D",
        "description": "Chose \\(25q^{2} + 40q + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term a plus sign, as if the bracket were \\((5q + 4)^{2}\\).",
        "remediation": "With a minus sign the middle term is \\(2 × 5q × (−4) = −40q\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Which calculation has the same value as \\(205^{2} − 195^{2}\\)?",
    "options": [
      {
        "text": "\\(4 × 1\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(205^{2} − 195^{2} = (205 + 195)(205 − 195) = 400 × 10 = 4\\,000\\), and \\(4 × 1\\,000 = 4\\,000\\)."
      },
      {
        "text": "\\(400 + 10\\)",
        "correct": false,
        "feedback": "Chose \\(400 + 10\\). Found the sum \\(400\\) and the difference \\(10\\) correctly but added them, \\(400 + 10 = 410\\). They must be multiplied: \\(400 × 10 = 4\\,000\\).",
        "misconceptionId": "G8-OTHER:d9-B"
      },
      {
        "text": "\\(205 + 195\\)",
        "correct": false,
        "feedback": "Chose \\(205 + 195\\). Added the two numbers, \\(205 + 195 = 400\\), and never multiplied by the difference \\(10\\). Multiplying gives \\(400 × 10 = 4\\,000\\).",
        "misconceptionId": "G8-OTHER:d9-C"
      },
      {
        "text": "\\(10 × 205\\)",
        "correct": false,
        "feedback": "Chose \\(10 × 205\\). Took the difference \\(205 − 195 = 10\\) and multiplied it by \\(205\\) alone, \\(10 × 205 = 2\\,050\\). The other factor is the sum of both numbers, \\(205 + 195 = 400\\), so the value is \\(400 × 10 = 4\\,000\\).",
        "misconceptionId": "G8-OTHER:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d9-B",
        "description": "Chose \\(400 + 10\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the sum \\(400\\) and the difference \\(10\\) correctly but added them, \\(400 + 10 = 410\\).",
        "remediation": "They must be multiplied: \\(400 × 10 = 4\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d9-C",
        "description": "Chose \\(205 + 195\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two numbers, \\(205 + 195 = 400\\), and never multiplied by the difference \\(10\\).",
        "remediation": "Multiplying gives \\(400 × 10 = 4\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d9-D",
        "description": "Chose \\(10 × 205\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the difference \\(205 − 195 = 10\\) and multiplied it by \\(205\\) alone, \\(10 × 205 = 2\\,050\\).",
        "remediation": "The other factor is the sum of both numbers, \\(205 + 195 = 400\\), so the value is \\(400 × 10 = 4\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(−8x^{2} + 12x\\) by taking out \\(−4x\\).",
    "options": [
      {
        "text": "\\(−4x(2x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(−4x(2x + 3)\\). Divided \\(12x\\) by \\(−4x\\) and wrote +\\(3\\), forgetting that a positive divided by a negative is negative. Expanding it gives \\(−4x(2x + 3) = −8x^{2} − 12x\\), so the sign of the second term is wrong.",
        "misconceptionId": "G8-SIGN:d10-A"
      },
      {
        "text": "\\(−4x(2x − 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(−8x^{2} ÷ (−4x) = 2x\\) and \\(12x ÷ (−4x) = −3\\), so \\(−4x(2x − 3)\\). Check: \\(−4x(2x − 3) = −8x^{2} + 12x\\)."
      },
      {
        "text": "\\(4x(2x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(4x(2x − 3)\\). Dropped the negative sign and took out +\\(4x\\) instead of \\(−4x\\). Expanding it gives \\(4x(2x − 3) = 8x^{2} − 12x\\), the opposite of \\(−8x^{2} + 12x\\).",
        "misconceptionId": "G8-SIGN:d10-C"
      },
      {
        "text": "\\(−4x(2x − 3x)\\)",
        "correct": false,
        "feedback": "Chose \\(−4x(2x − 3x)\\). Divided \\(12\\) by \\(−4\\) to get \\(−3\\) but kept the \\(x\\) after \\(x\\) had already been taken out. Expanding it gives \\(−4x(2x − 3x) = 4x^{2}\\), which is not \\(−8x^{2} + 12x\\).",
        "misconceptionId": "G8-OTHER:d10-D"
      }
    ],
    "backward": "Stage 8 8Ae.03 covers taking out a common factor; extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers taking out a negative factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d10-A",
        "description": "Chose \\(−4x(2x + 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(12x\\) by \\(−4x\\) and wrote +\\(3\\), forgetting that a positive divided by a negative is negative.",
        "remediation": "Expanding it gives \\(−4x(2x + 3) = −8x^{2} − 12x\\), so the sign of the second term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:d10-C",
        "description": "Chose \\(4x(2x − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the negative sign and took out +\\(4x\\) instead of \\(−4x\\).",
        "remediation": "Expanding it gives \\(4x(2x − 3) = 8x^{2} − 12x\\), the opposite of \\(−8x^{2} + 12x\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d10-D",
        "description": "Chose \\(−4x(2x − 3x)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(12\\) by \\(−4\\) to get \\(−3\\) but kept the \\(x\\) after \\(x\\) had already been taken out.",
        "remediation": "Expanding it gives \\(−4x(2x − 3x) = 4x^{2}\\), which is not \\(−8x^{2} + 12x\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(x^{2} + 4x − 45\\).",
    "options": [
      {
        "text": "\\((x − 9)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 9)(x + 5)\\). Swapped the signs of the two numbers. Indeed \\((x − 9)(x + 5) = x^{2} − 4x − 45\\), so the middle sign is wrong; the larger number takes the plus.",
        "misconceptionId": "G8-SIGN:d11-A"
      },
      {
        "text": "\\((x + 15)(x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 15)(x − 3)\\). Matched the \\(−45\\) with \\(15\\) and \\(−3\\), but adding them gives \\(12\\), which would make the middle term \\(12x\\) instead of \\(4x\\). Indeed \\((x + 15)(x − 3) = x^{2} + 12x − 45\\), so the middle term is wrong.",
        "misconceptionId": "G8-MIDDLE:d11-B"
      },
      {
        "text": "\\((x + 9)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 9)(x + 5)\\). Ignored the minus sign of the \\(45\\), so both numbers came out positive. Indeed \\((x + 9)(x + 5) = x^{2} + 14x + 45\\), which has the wrong last term.",
        "misconceptionId": "G8-SIGN:d11-C"
      },
      {
        "text": "\\((x + 9)(x − 5)\\)",
        "correct": true,
        "feedback": "Correct. The constant \\(−45\\) needs one plus and one minus, and \\(9 × (−5) = −45\\) and \\(9 + (−5) = 4\\), so \\(x^{2} + 4x − 45 = (x + 9)(x − 5)\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d11-A",
        "description": "Chose \\((x − 9)(x + 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the signs of the two numbers.",
        "remediation": "Indeed \\((x − 9)(x + 5) = x^{2} − 4x − 45\\), so the middle sign is wrong; the larger number takes the plus."
      },
      {
        "misconceptionId": "G8-MIDDLE:d11-B",
        "description": "Chose \\((x + 15)(x − 3)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Matched the \\(−45\\) with \\(15\\) and \\(−3\\), but adding them gives \\(12\\), which would make the middle term \\(12x\\) instead of \\(4x\\).",
        "remediation": "Indeed \\((x + 15)(x − 3) = x^{2} + 12x − 45\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:d11-C",
        "description": "Chose \\((x + 9)(x + 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign of the \\(45\\), so both numbers came out positive.",
        "remediation": "Indeed \\((x + 9)(x + 5) = x^{2} + 14x + 45\\), which has the wrong last term."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(p\\) and \\(q\\) are whole numbers with \\(p + q = 11\\) and \\(p^{2} + q^{2} = 65\\). What is the value of \\(pq\\)?",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Found \\(121 − 65 = 56\\), which is twice \\(pq\\), but did not halve it. Halving \\(56\\) gives \\(pq\\), and \\(56 ÷ 2 = 28\\).",
        "misconceptionId": "G8-GRAPHSOLVE:d12-A"
      },
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). Added instead of subtracting, so \\((121 + 65) ÷ 2 = 186 ÷ 2 = 93\\). Since \\((p + q)^{2} = p^{2} + q^{2} + 2pq\\), the \\(65\\) must be taken away: \\(121 − 65 = 56\\), and \\(56 ÷ 2 = 28\\).",
        "misconceptionId": "G8-OPSWAP:d12-B"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(11^{2} = 121\\), and \\((p + q)^{2} = p^{2} + q^{2} + 2pq\\), so twice \\(pq\\) is \\(121 − 65 = 56\\), and \\(pq\\) is \\(56 ÷ 2 = 28\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Subtracted the sum \\(11\\) from \\(65\\) instead of subtracting \\(65\\) from \\(11^{2}\\), so \\(65 − 11 = 54\\). The square of the sum is \\(11^{2} = 121\\), and \\(121 − 65 = 56\\), which is \\(2pq\\), so \\(pq\\) is \\(56 ÷ 2 = 28\\).",
        "misconceptionId": "G8-OPSWAP:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-GRAPHSOLVE:d12-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Missing Solution When Reading a Graph — Found \\(121 − 65 = 56\\), which is twice \\(pq\\), but did not halve it.",
        "remediation": "Halving \\(56\\) gives \\(pq\\), and \\(56 ÷ 2 = 28\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d12-B",
        "description": "Chose \\(93\\)",
        "rootCause": "Wrong Operation Substituted — Added instead of subtracting, so \\((121 + 65) ÷ 2 = 186 ÷ 2 = 93\\).",
        "remediation": "Since \\((p + q)^{2} = p^{2} + q^{2} + 2pq\\), the \\(65\\) must be taken away: \\(121 − 65 = 56\\), and \\(56 ÷ 2 = 28\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d12-D",
        "description": "Chose \\(54\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the sum \\(11\\) from \\(65\\) instead of subtracting \\(65\\) from \\(11^{2}\\), so \\(65 − 11 = 54\\).",
        "remediation": "The square of the sum is \\(11^{2} = 121\\), and \\(121 − 65 = 56\\), which is \\(2pq\\), so \\(pq\\) is \\(56 ÷ 2 = 28\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Expand \\(4x(2x − 7)\\).",
    "options": [
      {
        "text": "\\(8x^{2} − 7\\)",
        "correct": false,
        "feedback": "Chose \\(8x^{2} − 7\\). Multiplied \\(4x\\) into the first term only and copied \\(−7\\) unchanged. Every term in the bracket is multiplied: \\(4x × (−7) = −28x\\), so the result is \\(8x^{2} − 28x\\).",
        "misconceptionId": "G8-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(8x − 28x\\)",
        "correct": false,
        "feedback": "Chose \\(8x − 28x\\). Wrote \\(4x × 2x\\) as \\(8x\\), forgetting that \\(x × x = x^{2}\\). So \\(4x × 2x = 8x^{2}\\) and the result is \\(8x^{2} − 28x\\).",
        "misconceptionId": "G8-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(8x^{2} + 28x\\)",
        "correct": false,
        "feedback": "Chose \\(8x^{2} + 28x\\). Lost the minus sign, so \\(4x × (−7)\\) was taken as +\\(28x\\). A positive times a negative is negative, so the term is \\(−28x\\) and the result is \\(8x^{2} − 28x\\).",
        "misconceptionId": "G8-SIGN:d13-C"
      },
      {
        "text": "\\(8x^{2} − 28x\\)",
        "correct": true,
        "feedback": "Correct. The monomial multiplies each term of the bracket: \\(4x(2x − 7) = 4x × 2x + 4x × (−7) = 8x^{2} − 28x\\)."
      }
    ],
    "backward": "Stage 8 8Ae.03, expanding with a single term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d13-A",
        "description": "Chose \\(8x^{2} − 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4x\\) into the first term only and copied \\(−7\\) unchanged.",
        "remediation": "Every term in the bracket is multiplied: \\(4x × (−7) = −28x\\), so the result is \\(8x^{2} − 28x\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d13-B",
        "description": "Chose \\(8x − 28x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote \\(4x × 2x\\) as \\(8x\\), forgetting that \\(x × x = x^{2}\\).",
        "remediation": "So \\(4x × 2x = 8x^{2}\\) and the result is \\(8x^{2} − 28x\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d13-C",
        "description": "Chose \\(8x^{2} + 28x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign, so \\(4x × (−7)\\) was taken as +\\(28x\\).",
        "remediation": "A positive times a negative is negative, so the term is \\(−28x\\) and the result is \\(8x^{2} − 28x\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((4p + 7)(4p − 7)\\).",
    "options": [
      {
        "text": "\\(4p^{2} − 49\\)",
        "correct": false,
        "feedback": "Chose \\(4p^{2} − 49\\). Squared the \\(7\\) but not the \\(4\\), so the first term came out as \\(4p^{2}\\). The whole term is squared: \\((4p)^{2} = 16p^{2}\\).",
        "misconceptionId": "G8-PARTIAL:d14-A"
      },
      {
        "text": "\\(49 − 16p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(49 − 16p^{2}\\). Wrote the difference the wrong way round, as \\(7^{2} − (4p)^{2}\\). The first bracket starts with \\(4p\\), so \\((4p)^{2}\\) comes first and the answer is \\(16p^{2} − 49\\).",
        "misconceptionId": "G8-ROUND:d14-B"
      },
      {
        "text": "\\(16p^{2} − 49\\)",
        "correct": true,
        "feedback": "Correct. \\((4p + 7)(4p − 7) = 16p^{2} − 28p + 28p − 49 = 16p^{2} − 49\\)."
      },
      {
        "text": "\\(16p^{2} + 56p − 49\\)",
        "correct": false,
        "feedback": "Chose \\(16p^{2} + 56p − 49\\). Added the two middle products as \\(28p + 28p\\), forgetting that \\(4p × (−7) = −28p\\). They cancel: \\(−28p + 28p = 0\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:d14-A",
        "description": "Chose \\(4p^{2} − 49\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(7\\) but not the \\(4\\), so the first term came out as \\(4p^{2}\\).",
        "remediation": "The whole term is squared: \\((4p)^{2} = 16p^{2}\\)."
      },
      {
        "misconceptionId": "G8-ROUND:d14-B",
        "description": "Chose \\(49 − 16p^{2}\\)",
        "rootCause": "Rounding or Significant Figures Error — Wrote the difference the wrong way round, as \\(7^{2} − (4p)^{2}\\).",
        "remediation": "The first bracket starts with \\(4p\\), so \\((4p)^{2}\\) comes first and the answer is \\(16p^{2} − 49\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose \\(16p^{2} + 56p − 49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two middle products as \\(28p + 28p\\), forgetting that \\(4p × (−7) = −28p\\).",
        "remediation": "They cancel: \\(−28p + 28p = 0\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(63^{2} − 61^{2} + 55^{2} − 53^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(464\\)",
        "correct": true,
        "feedback": "Correct. \\(63^{2} − 61^{2} = (63 + 61)(63 − 61) = 124 × 2 = 248\\) and \\(55^{2} − 53^{2} = 108 × 2 = 216\\), so the total is \\(248 + 216 = 464\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Subtracted the second pair instead of adding it, \\(248 − 216 = 32\\). The sign in front of \\(55^{2}\\) is plus, so the second pair is added: \\(248 + 216 = 464\\).",
        "misconceptionId": "G8-OPSWAP:d15-B"
      },
      {
        "text": "\\(248\\)",
        "correct": false,
        "feedback": "Chose \\(248\\). Worked out only the first pair, \\(124 × 2 = 248\\), and left the second pair \\(55^{2} − 53^{2}\\) out. That pair is \\(108 × 2 = 216\\), and \\(248 + 216 = 464\\).",
        "misconceptionId": "G8-SIMULT:d15-C"
      },
      {
        "text": "\\(232\\)",
        "correct": false,
        "feedback": "Chose \\(232\\). Added the two sums, \\(124 + 108 = 232\\), and left out the gap of \\(2\\) that multiplies each. The total is \\(2 × 232 = 464\\).",
        "misconceptionId": "G8-INCOMPLETE:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d15-B",
        "description": "Chose \\(32\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the second pair instead of adding it, \\(248 − 216 = 32\\).",
        "remediation": "The sign in front of \\(55^{2}\\) is plus, so the second pair is added: \\(248 + 216 = 464\\)."
      },
      {
        "misconceptionId": "G8-SIMULT:d15-C",
        "description": "Chose \\(248\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Worked out only the first pair, \\(124 × 2 = 248\\), and left the second pair \\(55^{2} − 53^{2}\\) out.",
        "remediation": "That pair is \\(108 × 2 = 216\\), and \\(248 + 216 = 464\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d15-D",
        "description": "Chose \\(232\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two sums, \\(124 + 108 = 232\\), and left out the gap of \\(2\\) that multiplies each.",
        "remediation": "The total is \\(2 × 232 = 464\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(5p + 5q + px + qx\\) by grouping. Write your answer as a product.",
    "options": [
      {
        "text": "\\((p − q)(5 + x)\\)",
        "correct": false,
        "feedback": "Chose \\((p − q)(5 + x)\\). Copied the common bracket with its sign changed to \\(p − q\\), though both pairs contain \\(p + q\\). Expanding it gives \\((p − q)(5 + x) = 5p − 5q + px − qx\\).",
        "misconceptionId": "G8-SIGN:d16-A"
      },
      {
        "text": "\\((p + q)(5 + x)\\)",
        "correct": true,
        "feedback": "Correct. \\(5p + 5q = 5(p + q)\\) and \\(px + qx = x(p + q)\\), so \\(5(p + q) + x(p + q) = (p + q)(5 + x)\\)."
      },
      {
        "text": "\\((p + x)(5 + q)\\)",
        "correct": false,
        "feedback": "Chose \\((p + x)(5 + q)\\). Paired \\(p\\) with \\(x\\) and \\(5\\) with \\(q\\) instead of grouping the terms that share one bracket. Expanding it gives \\((p + x)(5 + q) = 5p + pq + 5x + qx\\).",
        "misconceptionId": "G8-RATIO:d16-C"
      },
      {
        "text": "\\(5x(p + q)\\)",
        "correct": false,
        "feedback": "Chose \\(5x(p + q)\\). Multiplied the outside parts \\(5\\) and \\(x\\) instead of adding them. Expanding it gives \\(5x(p + q) = 5px + 5qx\\), which is not the given expression.",
        "misconceptionId": "G8-OPSWAP:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers grouping.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d16-A",
        "description": "Chose \\((p − q)(5 + x)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Copied the common bracket with its sign changed to \\(p − q\\), though both pairs contain \\(p + q\\).",
        "remediation": "Expanding it gives \\((p − q)(5 + x) = 5p − 5q + px − qx\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d16-C",
        "description": "Chose \\((p + x)(5 + q)\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Paired \\(p\\) with \\(x\\) and \\(5\\) with \\(q\\) instead of grouping the terms that share one bracket.",
        "remediation": "Expanding it gives \\((p + x)(5 + q) = 5p + pq + 5x + qx\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d16-D",
        "description": "Chose \\(5x(p + q)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the outside parts \\(5\\) and \\(x\\) instead of adding them.",
        "remediation": "Expanding it gives \\(5x(p + q) = 5px + 5qx\\), which is not the given expression."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Simplify \\((4x^{2} + 28x) ÷ (x + 7)\\). Write the quotient in its simplest form.",
    "options": [
      {
        "text": "\\(4x^{2} + 4x\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} + 4x\\). Divided only the \\(28x\\) by \\(7\\) and left the \\(4x^{2}\\) alone, since \\(28x ÷ 7 = 4x\\). A bracket divides the whole expression, so both terms need the factor \\(x + 7\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(x + 7\\). Cancelled the \\(4x\\) and gave the bracket as the answer. Since \\(4x^{2} + 28x = 4x(x + 7)\\), cancelling the bracket \\(x + 7\\) leaves \\(4x\\) instead.",
        "misconceptionId": "G8-CANCEL:d17-B"
      },
      {
        "text": "\\(4x + 28\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 28\\). Divided both terms by \\(x\\) alone and ignored the \\(7\\) in the bracket. Indeed \\((4x^{2} + 28x) ÷ x = 4x + 28\\), which is the quotient by \\(x\\), not by \\(x + 7\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(4x\\)",
        "correct": true,
        "feedback": "Correct. \\(4x^{2} + 28x = 4x(x + 7)\\), so cancelling the bracket \\(x + 7\\) from \\(4x(x + 7)\\) leaves \\(4x\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2 covers cancelling a common factor, and Stage 8 8Ae.03 covers taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d17-A",
        "description": "Chose \\(4x^{2} + 4x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(28x\\) by \\(7\\) and left the \\(4x^{2}\\) alone, since \\(28x ÷ 7 = 4x\\).",
        "remediation": "A bracket divides the whole expression, so both terms need the factor \\(x + 7\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:d17-B",
        "description": "Chose \\(x + 7\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelled the \\(4x\\) and gave the bracket as the answer.",
        "remediation": "Since \\(4x^{2} + 28x = 4x(x + 7)\\), cancelling the bracket \\(x + 7\\) leaves \\(4x\\) instead."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-C",
        "description": "Chose \\(4x + 28\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided both terms by \\(x\\) alone and ignored the \\(7\\) in the bracket.",
        "remediation": "Indeed \\((4x^{2} + 28x) ÷ x = 4x + 28\\), which is the quotient by \\(x\\), not by \\(x + 7\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner expands \\((x + 5)(x − 3)\\) and then adds \\(2x\\). Which line contains the first mistake? Line \\(1\\): \\((x + 5)(x − 3) = x^{2} − 3x + 5x − 15\\) Line \\(2\\): = \\(x^{2} + 2x − 15\\) Line \\(3\\): \\((x + 5)(x − 3) + 2x = x^{2} + 2x + 15 + 2x\\) Line \\(4\\): = \\(x^{2} + 4x + 15\\)",
    "options": [
      {
        "text": "Line \\(1\\) \\(((x + 5)(x − 3) = x^{2} − 3x + 5x − 15)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\(((x + 5)(x − 3) = x^{2} − 3x + 5x − 15)\\). Doubted the order of the four terms because \\(−3x\\) comes before \\(5x\\), but the order does not matter, and \\((x + 5)(x − 3) = x^{2} − 3x + 5x − 15\\) is correct.",
        "misconceptionId": "G8-OTHER:d18-A"
      },
      {
        "text": "Line \\(3\\) \\(((x + 5)(x − 3) + 2x = x^{2} + 2x + 15 + 2x)\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) gives \\((x + 5)(x − 3) = x^{2} + 2x − 15\\), so adding \\(2x\\) must give \\(x^{2} + 2x − 15 + 2x\\). Line \\(3\\) writes +\\(15\\), changing the sign of the constant, and that is the first false line."
      },
      {
        "text": "Line \\(2\\) (= \\(x^{2} + 2x − 15\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (= \\(x^{2} + 2x − 15\\)). Doubted that the cross terms combine, but \\(−3x + 5x = 2x\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-MIDDLE:d18-C"
      },
      {
        "text": "Line \\(4\\) (= \\(x^{2} + 4x + 15\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(x^{2} + 4x + 15\\)). Checked the last line and saw the wrong constant, so blamed it, but \\(x^{2} + 2x + 15 + 2x = x^{2} + 4x + 15\\) is right arithmetic for Line \\(3\\). The wrong sign was already written in Line \\(3\\).",
        "misconceptionId": "G8-ARITH:d18-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding the product of two linear expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d18-A",
        "description": "Chose Line \\(1\\) \\(((x + 5)(x − 3) = x^{2} − 3x + 5x − 15)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the order of the four terms because \\(−3x\\) comes before \\(5x\\), but the order does not matter, and \\((x + 5)(x − 3) = x^{2} − 3x + 5x − 15\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-MIDDLE:d18-C",
        "description": "Chose Line \\(2\\) (= \\(x^{2} + 2x − 15\\))",
        "rootCause": "Cross Term Lost When Expanding Brackets — Doubted that the cross terms combine, but \\(−3x + 5x = 2x\\), so Line \\(2\\) is correct.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G8-ARITH:d18-D",
        "description": "Chose Line \\(4\\) (= \\(x^{2} + 4x + 15\\))",
        "rootCause": "Computation Error — Checked the last line and saw the wrong constant, so blamed it, but \\(x^{2} + 2x + 15 + 2x = x^{2} + 4x + 15\\) is right arithmetic for Line \\(3\\).",
        "remediation": "The wrong sign was already written in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Find the value of \\(2x(x − 5)\\) when \\(x = −3\\).",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. With \\(x = −3\\), \\(2x = 2 × (−3) = −6\\) and the bracket \\(x − 5\\) becomes \\(−3 − 5 = −8\\), so the value is \\((−6) × (−8) = 48\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Read \\(−3 − 5\\) as \\(−2\\) instead of \\(−8\\). The bracket is \\(−3 − 5 = −8\\), so with \\(2x = −6\\) the value is \\((−6) × (−8) = 48\\).",
        "misconceptionId": "G8-WRONGOP:d19-B"
      },
      {
        "text": "\\(−48\\)",
        "correct": false,
        "feedback": "Chose \\(−48\\). Multiplied \\(−6\\) by \\(−8\\) and kept the minus sign. A negative times a negative is positive, so \\((−6) × (−8) = 48\\).",
        "misconceptionId": "G8-SIGN:d19-C"
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Replaced \\(x\\) by \\(3\\) and dropped its minus sign, which gives \\(2 × 3 × (3 − 5) = −12\\). But \\(x = −3\\), so \\(2x\\) is \\(−6\\) and the bracket is \\(−8\\), and the value is \\(48\\).",
        "misconceptionId": "G8-SIGN:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers substituting negative numbers into expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d19-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(−3 − 5\\) as \\(−2\\) instead of \\(−8\\).",
        "remediation": "The bracket is \\(−3 − 5 = −8\\), so with \\(2x = −6\\) the value is \\((−6) × (−8) = 48\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d19-C",
        "description": "Chose \\(−48\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(−6\\) by \\(−8\\) and kept the minus sign.",
        "remediation": "A negative times a negative is positive, so \\((−6) × (−8) = 48\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d19-D",
        "description": "Chose \\(−12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Replaced \\(x\\) by \\(3\\) and dropped its minus sign, which gives \\(2 × 3 × (3 − 5) = −12\\).",
        "remediation": "But \\(x = −3\\), so \\(2x\\) is \\(−6\\) and the bracket is \\(−8\\), and the value is \\(48\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Which expression equals \\((q − 3)^{2} + 6q\\) for every value of \\(q\\)?",
    "options": [
      {
        "text": "\\(q^{2} + 12q + 9\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} + 12q + 9\\). Gave the square a plus sign in the middle, as \\(q^{2} + 6q + 9\\), and then added \\(6q\\) again. With the correct \\(−6q\\), the \\(6q\\) cancels it: \\((q − 3)^{2} + 6q = q^{2} − 6q + 9 + 6q = q^{2} + 9\\).",
        "misconceptionId": "G8-SIGN:d20-A"
      },
      {
        "text": "\\(q^{2} − 9\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} − 9\\). Took the constant of the square as \\(−9\\) by treating \\((−3)^{2}\\) as negative. In fact \\((−3)^{2} = 9\\), so the constant is +\\(9\\).",
        "misconceptionId": "G8-SIGN:d20-B"
      },
      {
        "text": "\\(q^{2} + 9\\)",
        "correct": true,
        "feedback": "Correct. \\((q − 3)^{2} + 6q = q^{2} − 6q + 9 + 6q = q^{2} + 9\\)."
      },
      {
        "text": "\\(q^{2} + 6q + 9\\)",
        "correct": false,
        "feedback": "Chose \\(q^{2} + 6q + 9\\). Left the middle term out of the square, writing \\(q^{2} + 9\\), and then added \\(6q\\). The square has a middle term of \\(−6q\\), and the added \\(6q\\) cancels it.",
        "misconceptionId": "G8-MIDDLE:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d20-A",
        "description": "Chose \\(q^{2} + 12q + 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave the square a plus sign in the middle, as \\(q^{2} + 6q + 9\\), and then added \\(6q\\) again.",
        "remediation": "With the correct \\(−6q\\), the \\(6q\\) cancels it: \\((q − 3)^{2} + 6q = q^{2} − 6q + 9 + 6q = q^{2} + 9\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d20-B",
        "description": "Chose \\(q^{2} − 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the constant of the square as \\(−9\\) by treating \\((−3)^{2}\\) as negative.",
        "remediation": "In fact \\((−3)^{2} = 9\\), so the constant is +\\(9\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d20-D",
        "description": "Chose \\(q^{2} + 6q + 9\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Left the middle term out of the square, writing \\(q^{2} + 9\\), and then added \\(6q\\).",
        "remediation": "The square has a middle term of \\(−6q\\), and the added \\(6q\\) cancels it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Given that \\(p + q = 12\\) and \\(p^{2} + q^{2} = 104\\), find the value of \\(pq\\).",
    "options": [
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Halved the sum of the squares, \\(104 ÷ 2 = 52\\), and gave that as the product. The cross term comes from the square of the sum: \\((144 − 104) ÷ 2 = 20\\).",
        "misconceptionId": "G8-MIDDLE:d21-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Found \\(2pq\\) correctly, \\(144 − 104 = 40\\), but gave that without halving it. Since \\(2pq\\) is \\(40\\), the product \\(pq\\) is \\(40 ÷ 2 = 20\\).",
        "misconceptionId": "G8-INCOMPLETE:d21-B"
      },
      {
        "text": "\\(124\\)",
        "correct": false,
        "feedback": "Chose \\(124\\). Added the sum of the squares to the square of the sum and halved, \\((144 + 104) ÷ 2 = 124\\). The sum of the squares must be taken away: \\((144 − 104) ÷ 2 = 20\\).",
        "misconceptionId": "G8-OTHER:d21-C"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), so \\(2pq = (p + q)^{2} − (p^{2} + q^{2})\\). Here \\((p + q)^{2}\\) is \\(12^{2} = 144\\), so \\(2pq\\) is \\(144 − 104 = 40\\), and \\(pq\\) is \\(40 ÷ 2 = 20\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d21-A",
        "description": "Chose \\(52\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Halved the sum of the squares, \\(104 ÷ 2 = 52\\), and gave that as the product.",
        "remediation": "The cross term comes from the square of the sum: \\((144 − 104) ÷ 2 = 20\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d21-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(2pq\\) correctly, \\(144 − 104 = 40\\), but gave that without halving it.",
        "remediation": "Since \\(2pq\\) is \\(40\\), the product \\(pq\\) is \\(40 ÷ 2 = 20\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d21-C",
        "description": "Chose \\(124\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the sum of the squares to the square of the sum and halved, \\((144 + 104) ÷ 2 = 124\\).",
        "remediation": "The sum of the squares must be taken away: \\((144 − 104) ÷ 2 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(3x(x − 4) + 7(x − 4)\\) by taking out the common bracket.",
    "options": [
      {
        "text": "\\(3x + 7(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 7(x − 4)\\). Took the bracket out of the second part only, so the \\(3x\\) stayed outside as a sum. Expanding it gives \\(3x + 7(x − 4) = 10x − 28\\), while the given expression is \\(3x^{2} − 5x − 28\\).",
        "misconceptionId": "G8-RATIO:d22-A"
      },
      {
        "text": "\\(21x(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(21x(x − 4)\\). Multiplied the outside parts \\(3x\\) and \\(7\\) instead of adding them. Expanding it gives \\(21x(x − 4) = 21x^{2} − 84x\\), which is a different expression.",
        "misconceptionId": "G8-OPSWAP:d22-B"
      },
      {
        "text": "\\((x − 4)(3x + 7)\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((x − 4)\\) is in both parts, and what is left is \\(3x + 7\\), so \\((x − 4)(3x + 7)\\). Check: \\((x − 4)(3x + 7) = 3x^{2} + 7x − 12x − 28 = 3x^{2} − 5x − 28\\)."
      },
      {
        "text": "\\((x + 4)(3x + 7)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(3x + 7)\\). Copied the common bracket with its sign changed to \\(x + 4\\), though the brackets read \\(x − 4\\). Expanding it gives \\((x + 4)(3x + 7) = 3x^{2} + 19x + 28\\).",
        "misconceptionId": "G8-SIGN:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a common bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:d22-A",
        "description": "Chose \\(3x + 7(x − 4)\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Took the bracket out of the second part only, so the \\(3x\\) stayed outside as a sum.",
        "remediation": "Expanding it gives \\(3x + 7(x − 4) = 10x − 28\\), while the given expression is \\(3x^{2} − 5x − 28\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d22-B",
        "description": "Chose \\(21x(x − 4)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the outside parts \\(3x\\) and \\(7\\) instead of adding them.",
        "remediation": "Expanding it gives \\(21x(x − 4) = 21x^{2} − 84x\\), which is a different expression."
      },
      {
        "misconceptionId": "G8-SIGN:d22-D",
        "description": "Chose \\((x + 4)(3x + 7)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Copied the common bracket with its sign changed to \\(x + 4\\), though the brackets read \\(x − 4\\).",
        "remediation": "Expanding it gives \\((x + 4)(3x + 7) = 3x^{2} + 19x + 28\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(5y^{2} − 80\\) completely.",
    "options": [
      {
        "text": "\\(5(y + 4)(y − 4)\\)",
        "correct": true,
        "feedback": "Correct. \\(5y^{2} − 80 = 5(y^{2} − 16) = 5(y + 4)(y − 4)\\)."
      },
      {
        "text": "\\(5(y − 4)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5(y − 4)^{2}\\). Treated the difference of two squares as a perfect square. Indeed \\(5(y − 4)^{2} = 5y^{2} − 40y + 80\\), which has a middle term.",
        "misconceptionId": "G8-IDENTITY:d23-B"
      },
      {
        "text": "\\((y + 4)(y − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 4)(y − 4)\\). Applied the identity but lost the common factor \\(5\\). Indeed \\((y + 4)(y − 4) = y^{2} − 16\\), which is only one fifth of \\(5y^{2} − 80\\).",
        "misconceptionId": "G8-IDENTITY:d23-C"
      },
      {
        "text": "\\(5(y + 16)(y − 16)\\)",
        "correct": false,
        "feedback": "Chose \\(5(y + 16)(y − 16)\\). Used \\(16\\) itself in the brackets instead of its square root \\(4\\). Since \\(16 × 16 = 256\\), the brackets give \\(5(y + 16)(y − 16) = 5y^{2} − 1\\,280\\).",
        "misconceptionId": "G8-WRONGOP:d23-D"
      }
    ],
    "backward": "Stage 8 8Ae.03 covers taking out a common factor; extended here beyond Stage 9 for the difference of two squares, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-IDENTITY:d23-B",
        "description": "Chose \\(5(y − 4)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treated the difference of two squares as a perfect square.",
        "remediation": "Indeed \\(5(y − 4)^{2} = 5y^{2} − 40y + 80\\), which has a middle term."
      },
      {
        "misconceptionId": "G8-IDENTITY:d23-C",
        "description": "Chose \\((y + 4)(y − 4)\\)",
        "rootCause": "Algebraic Identity Misapplied — Applied the identity but lost the common factor \\(5\\).",
        "remediation": "Indeed \\((y + 4)(y − 4) = y^{2} − 16\\), which is only one fifth of \\(5y^{2} − 80\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d23-D",
        "description": "Chose \\(5(y + 16)(y − 16)\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(16\\) itself in the brackets instead of its square root \\(4\\).",
        "remediation": "Since \\(16 × 16 = 256\\), the brackets give \\(5(y + 16)(y − 16) = 5y^{2} − 1\\,280\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(p\\) is any whole number from \\(1\\) upwards. Which ONE statement about \\((p + 2)^{2} − p^{2}\\) must be true for every such \\(p\\)?",
    "options": [
      {
        "text": "It is a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(8\\). Tested only \\(p = 1\\), where \\(3^{2} − 1^{2} = 9 − 1 = 8\\), but \\(p = 2\\) gives \\(4^{2} − 2^{2} = 16 − 4 = 12\\), which is not a multiple of \\(8\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-A"
      },
      {
        "text": "It is a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 2)^{2} − p^{2} = p^{2} + 4p + 4 − p^{2} = 4p + 4 = 4(p + 1)\\), a multiple of \\(4\\) for every \\(p\\)."
      },
      {
        "text": "It is an odd number",
        "correct": false,
        "feedback": "Chose It is an odd number. Carried over the fact that consecutive squares differ by an odd number, but these numbers are \\(2\\) apart, and \\(4p + 4 = 4(p + 1)\\) is always even.",
        "misconceptionId": "G8-OTHER:d24-C"
      },
      {
        "text": "It equals \\(4p\\)",
        "correct": false,
        "feedback": "Chose It equals \\(4p\\). Expanded \\((p + 2)^{2}\\) as \\(p^{2} + 4p\\), leaving out the \\(4\\), so the difference came to \\(4p\\). The \\(4\\) stays: \\((p + 2)^{2} = p^{2} + 4p + 4\\), so the difference is \\(4p + 4\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d24-A",
        "description": "Chose It is a multiple of \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only \\(p = 1\\), where \\(3^{2} − 1^{2} = 9 − 1 = 8\\), but \\(p = 2\\) gives \\(4^{2} − 2^{2} = 16 − 4 = 12\\), which is not a multiple of \\(8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OTHER:d24-C",
        "description": "Chose It is an odd number",
        "rootCause": "Not Yet Grouped (Grade 8) — Carried over the fact that consecutive squares differ by an odd number, but these numbers are \\(2\\) apart, and \\(4p + 4 = 4(p + 1)\\) is always even.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-D",
        "description": "Chose It equals \\(4p\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Expanded \\((p + 2)^{2}\\) as \\(p^{2} + 4p\\), leaving out the \\(4\\), so the difference came to \\(4p\\).",
        "remediation": "The \\(4\\) stays: \\((p + 2)^{2} = p^{2} + 4p + 4\\), so the difference is \\(4p + 4\\)."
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
    "question": "Which monomial multiplied by \\(−6x\\) gives \\(42x^{2}\\)?",
    "options": [
      {
        "text": "\\(7x\\)",
        "correct": false,
        "feedback": "Chose \\(7x\\). Divided \\(42\\) by \\(6\\) and ignored the minus sign on \\(−6x\\). Since \\((−6) × 7 = −42\\), the sign must be negative, so \\(42 ÷ (−6) = −7\\) and the monomial is \\(−7x\\).",
        "misconceptionId": "G8-SIGN:r1-A"
      },
      {
        "text": "\\(−7x\\)",
        "correct": true,
        "feedback": "Correct. The missing monomial is \\(42x^{2} ÷ (−6x) = −7x\\). Check: \\((−6x)(−7x) = 42x^{2}\\)."
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). Cancelled \\(x^{2}\\) against \\(x\\) completely, as if \\(x^{2} ÷ x\\) gave \\(1\\). In fact \\(x^{2} ÷ x = x\\), so one \\(x\\) stays and the monomial is \\(−7x\\).",
        "misconceptionId": "G8-CANCEL:r1-C"
      },
      {
        "text": "\\(−7x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−7x^{3}\\). Multiplied \\(x^{2}\\) by \\(x\\), adding the powers, instead of dividing. The missing monomial comes from \\(42x^{2} ÷ (−6x)\\), and \\(x^{2} ÷ x = x\\), so it is \\(−7x\\).",
        "misconceptionId": "G8-OPSWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing one monomial by another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r1-A",
        "description": "Chose \\(7x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(42\\) by \\(6\\) and ignored the minus sign on \\(−6x\\).",
        "remediation": "Since \\((−6) × 7 = −42\\), the sign must be negative, so \\(42 ÷ (−6) = −7\\) and the monomial is \\(−7x\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:r1-C",
        "description": "Chose \\(−7\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelled \\(x^{2}\\) against \\(x\\) completely, as if \\(x^{2} ÷ x\\) gave \\(1\\).",
        "remediation": "In fact \\(x^{2} ÷ x = x\\), so one \\(x\\) stays and the monomial is \\(−7x\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r1-D",
        "description": "Chose \\(−7x^{3}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(x^{2}\\) by \\(x\\), adding the powers, instead of dividing.",
        "remediation": "The missing monomial comes from \\(42x^{2} ÷ (−6x)\\), and \\(x^{2} ÷ x = x\\), so it is \\(−7x\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Take a number \\(q\\), double it, subtract \\(7\\), then square the result. Which expression gives the answer?",
    "options": [
      {
        "text": "\\(4q^{2} − 28q − 49\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} − 28q − 49\\). Kept the sign of the \\(−7\\) when squaring it, so the constant came out negative. A negative times a negative is positive: \\((−7) × (−7) = 49\\).",
        "misconceptionId": "G8-SIGN:r2-A"
      },
      {
        "text": "\\(4q^{2} − 14q + 49\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} − 14q + 49\\). Took the middle term as \\(2q × 7\\) once instead of twice. Twice makes \\(2 × 2q × 7 = 28q\\), with a minus sign.",
        "misconceptionId": "G8-MIDDLE:r2-B"
      },
      {
        "text": "\\(4q^{2} − 28q + 14\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} − 28q + 14\\). Doubled the \\(7\\) to get \\(14\\) instead of squaring it. The constant is \\(7^{2} = 49\\).",
        "misconceptionId": "G8-OPSWAP:r2-C"
      },
      {
        "text": "\\(4q^{2} − 28q + 49\\)",
        "correct": true,
        "feedback": "Correct. Doubling gives \\(2q\\) and subtracting \\(7\\) gives \\(2q − 7\\), so \\((2q − 7)^{2} = (2q)^{2} − 2 × 2q × 7 + 7^{2} = 4q^{2} − 28q + 49\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for squaring a bracket with a minus sign.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r2-A",
        "description": "Chose \\(4q^{2} − 28q − 49\\)",
        "rootCause": "Sign Error (Negative Numbers) — Kept the sign of the \\(−7\\) when squaring it, so the constant came out negative.",
        "remediation": "A negative times a negative is positive: \\((−7) × (−7) = 49\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r2-B",
        "description": "Chose \\(4q^{2} − 14q + 49\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Took the middle term as \\(2q × 7\\) once instead of twice.",
        "remediation": "Twice makes \\(2 × 2q × 7 = 28q\\), with a minus sign."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-C",
        "description": "Chose \\(4q^{2} − 28q + 14\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(7\\) to get \\(14\\) instead of squaring it.",
        "remediation": "The constant is \\(7^{2} = 49\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A rectangle is \\(312\\) centimetres long and \\(288\\) centimetres wide. Which calculation gives its area without multiplying \\(312\\) by \\(288\\)?",
    "options": [
      {
        "text": "\\(300^{2} − 12\\)",
        "correct": false,
        "feedback": "Chose \\(300^{2} − 12\\). Subtracted the gap \\(12\\) without squaring it, \\(90\\,000 − 12 = 89\\,988\\). The gap is squared first, \\(12^{2} = 144\\), giving \\(90\\,000 − 144 = 89\\,856\\).",
        "misconceptionId": "G8-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(300^{2} + 12^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(300^{2} + 12^{2}\\). Added the square of the gap where it must be taken away, \\(90\\,000 + 144 = 90\\,144\\). The area is \\((300 + 12)(300 − 12) = 300^{2} − 12^{2} = 90\\,000 − 144 = 89\\,856\\).",
        "misconceptionId": "G8-AREA:r3-B"
      },
      {
        "text": "\\(300^{2} − 12^{2}\\)",
        "correct": true,
        "feedback": "Correct. The sides are \\(300 + 12\\) and \\(300 − 12\\), so the area is \\((300 + 12)(300 − 12) = 300^{2} − 12^{2} = 90\\,000 − 144 = 89\\,856\\)."
      },
      {
        "text": "\\(300^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(300^{2}\\). Took the square of the middle length, \\(300^{2} = 90\\,000\\), and ignored the gap of \\(12\\) on each side. The gap takes \\(12^{2} = 144\\) off: \\(90\\,000 − 144 = 89\\,856\\).",
        "misconceptionId": "G8-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a calculation with a difference of two squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r3-A",
        "description": "Chose \\(300^{2} − 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the gap \\(12\\) without squaring it, \\(90\\,000 − 12 = 89\\,988\\).",
        "remediation": "The gap is squared first, \\(12^{2} = 144\\), giving \\(90\\,000 − 144 = 89\\,856\\)."
      },
      {
        "misconceptionId": "G8-AREA:r3-B",
        "description": "Chose \\(300^{2} + 12^{2}\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Added the square of the gap where it must be taken away, \\(90\\,000 + 144 = 90\\,144\\).",
        "remediation": "The area is \\((300 + 12)(300 − 12) = 300^{2} − 12^{2} = 90\\,000 − 144 = 89\\,856\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r3-D",
        "description": "Chose \\(300^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the square of the middle length, \\(300^{2} = 90\\,000\\), and ignored the gap of \\(12\\) on each side.",
        "remediation": "The gap takes \\(12^{2} = 144\\) off: \\(90\\,000 − 144 = 89\\,856\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which expression, multiplied by \\(2x − 3\\), gives \\(−10xy + 15y\\)?",
    "options": [
      {
        "text": "\\(−5y\\)",
        "correct": true,
        "feedback": "Correct. \\(−10xy ÷ 2x = −5y\\) and \\(15y ÷ (−3) = −5y\\), so the factor is \\(−5y\\). Check: \\(−5y(2x − 3) = −10xy + 15y\\)."
      },
      {
        "text": "\\(−10y\\)",
        "correct": false,
        "feedback": "Chose \\(−10y\\). Divided \\(−10xy\\) by \\(x\\) and kept the whole coefficient, instead of dividing it by \\(2\\). Here \\(−10y(2x − 3) = −20xy + 30y\\), which is too big.",
        "misconceptionId": "G8-OPSWAP:r4-B"
      },
      {
        "text": "\\(−5x\\)",
        "correct": false,
        "feedback": "Chose \\(−5x\\). Took the letter \\(x\\) as the common letter, though only the first term has an \\(x\\) and \\(y\\) is in both terms. Here \\(−5x(2x − 3) = −10x^{2} + 15x\\), which is not \\(−10xy + 15y\\).",
        "misconceptionId": "G8-PARTIAL:r4-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Divided the numbers only and left out the letter \\(y\\), but \\(−5(2x − 3) = −10x + 15\\), which has no \\(y\\).",
        "misconceptionId": "G8-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a negative common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r4-B",
        "description": "Chose \\(−10y\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(−10xy\\) by \\(x\\) and kept the whole coefficient, instead of dividing it by \\(2\\).",
        "remediation": "Here \\(−10y(2x − 3) = −20xy + 30y\\), which is too big."
      },
      {
        "misconceptionId": "G8-PARTIAL:r4-C",
        "description": "Chose \\(−5x\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Took the letter \\(x\\) as the common letter, though only the first term has an \\(x\\) and \\(y\\) is in both terms.",
        "remediation": "Here \\(−5x(2x − 3) = −10x^{2} + 15x\\), which is not \\(−10xy + 15y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r4-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the numbers only and left out the letter \\(y\\), but \\(−5(2x − 3) = −10x + 15\\), which has no \\(y\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A rectangle has area \\(p^{2} − 3pq − 54q^{2}\\). Which pair of side lengths multiplies to give that area?",
    "options": [
      {
        "text": "\\((p − 12q)(p + 9q)\\)",
        "correct": false,
        "feedback": "Chose \\((p − 12q)(p + 9q)\\). Picked two numbers that differ by \\(3\\) but multiply to \\(108\\), not \\(54\\). Indeed \\((p − 12q)(p + 9q) = p^{2} − 3pq − 108q^{2}\\), so the last term is wrong.",
        "misconceptionId": "G8-OTHER:r5-A"
      },
      {
        "text": "\\((p − 9q)(p + 6q)\\)",
        "correct": true,
        "feedback": "Correct. The numbers multiply to \\(−54\\) and add to \\(−3\\): \\(−9 × 6 = −54\\) and \\(−9 + 6 = −3\\), so \\(p^{2} − 3pq − 54q^{2} = (p − 9q)(p + 6q)\\)."
      },
      {
        "text": "\\((p − 9q)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((p − 9q)^{2}\\). Used the larger number \\(9\\) in both brackets and wrote it as a square. Indeed \\((p − 9q)^{2} = p^{2} − 18pq + 81q^{2}\\), so neither the middle term nor the last term fits.",
        "misconceptionId": "G8-COMPARE:r5-C"
      },
      {
        "text": "\\((p − 3q)(p − 54q)\\)",
        "correct": false,
        "feedback": "Chose \\((p − 3q)(p − 54q)\\). Copied the coefficient \\(3\\) and the constant \\(54\\) into the brackets as the two numbers. Indeed \\((p − 3q)(p − 54q) = p^{2} − 57pq + 162q^{2}\\), since \\(3 + 54 = 57\\) and \\(3 × 54 = 162\\).",
        "misconceptionId": "G8-DEGREE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for factorising with a negative constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r5-A",
        "description": "Chose \\((p − 12q)(p + 9q)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Picked two numbers that differ by \\(3\\) but multiply to \\(108\\), not \\(54\\).",
        "remediation": "Indeed \\((p − 12q)(p + 9q) = p^{2} − 3pq − 108q^{2}\\), so the last term is wrong."
      },
      {
        "misconceptionId": "G8-COMPARE:r5-C",
        "description": "Chose \\((p − 9q)^{2}\\)",
        "rootCause": "Values Not Actually Compared — Used the larger number \\(9\\) in both brackets and wrote it as a square.",
        "remediation": "Indeed \\((p − 9q)^{2} = p^{2} − 18pq + 81q^{2}\\), so neither the middle term nor the last term fits."
      },
      {
        "misconceptionId": "G8-DEGREE:r5-D",
        "description": "Chose \\((p − 3q)(p − 54q)\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Copied the coefficient \\(3\\) and the constant \\(54\\) into the brackets as the two numbers.",
        "remediation": "Indeed \\((p − 3q)(p − 54q) = p^{2} − 57pq + 162q^{2}\\), since \\(3 + 54 = 57\\) and \\(3 × 54 = 162\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner factorises \\(3x^{2} − 27\\) completely. Which line contains the first mistake? Line \\(1\\): \\(3x^{2} − 27 = 3(x^{2} − 9)\\) Line \\(2\\): = \\(3(x − 3)^{2}\\) Line \\(3\\): = \\(3(x − 3)(x − 3)\\) Line \\(4\\): = \\(3(x^{2} − 6x + 9)\\)",
    "options": [
      {
        "text": "Line \\(2\\) (= \\(3(x − 3)^{2}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right, and \\(x^{2} − 9\\) is a difference of two squares, so \\(3(x^{2} − 9) = 3(x + 3)(x − 3)\\). Line \\(2\\) wrote the square \\((x − 3)^{2}\\), whose expansion \\(x^{2} − 6x + 9\\) is not \\(x^{2} − 9\\)."
      },
      {
        "text": "Line \\(1\\) \\((3x^{2} − 27 = 3(x^{2} − 9))\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((3x^{2} − 27 = 3(x^{2} − 9))\\). Doubted taking \\(3\\) out of both terms, but \\(3 × x^{2} = 3x^{2}\\) and \\(3 × 9 = 27\\), so \\(3(x^{2} − 9) = 3x^{2} − 27\\) and Line \\(1\\) is correct.",
        "misconceptionId": "G8-OTHER:r6-B"
      },
      {
        "text": "Line \\(3\\) (= \\(3(x − 3)(x − 3)\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(3(x − 3)(x − 3)\\)). Took the repeated bracket for an error because it looks odd, but it is just the square written out in full: \\((x − 3)^{2} = (x − 3)(x − 3)\\).",
        "misconceptionId": "G8-OTHER:r6-C"
      },
      {
        "text": "Line \\(4\\) (= \\(3(x^{2} − 6x + 9)\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(3(x^{2} − 6x + 9)\\)). Doubted the \\(−6x\\) in the expansion, but \\((x − 3)(x − 3) = x^{2} − 3x − 3x + 9 = x^{2} − 6x + 9\\), so Line \\(4\\) follows from Line \\(3\\).",
        "misconceptionId": "G8-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in an expansion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r6-B",
        "description": "Chose Line \\(1\\) \\((3x^{2} − 27 = 3(x^{2} − 9))\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted taking \\(3\\) out of both terms, but \\(3 × x^{2} = 3x^{2}\\) and \\(3 × 9 = 27\\), so \\(3(x^{2} − 9) = 3x^{2} − 27\\) and Line \\(1\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r6-C",
        "description": "Chose Line \\(3\\) (= \\(3(x − 3)(x − 3)\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the repeated bracket for an error because it looks odd, but it is just the square written out in full: \\((x − 3)^{2} = (x − 3)(x − 3)\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r6-D",
        "description": "Chose Line \\(4\\) (= \\(3(x^{2} − 6x + 9)\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the \\(−6x\\) in the expansion, but \\((x − 3)(x − 3) = x^{2} − 3x − 3x + 9 = x^{2} − 6x + 9\\), so Line \\(4\\) follows from Line \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Find the value of \\(xy(x − y)\\) when \\(x = −3\\) and \\(y = 2\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Treated \\(−y\\) as +\\(y\\), so the bracket became \\(−3 + 2 = −1\\) and \\((−6) × (−1) = 6\\). But the bracket is \\(−3 − 2 = −5\\), so the value is \\((−6) × (−5) = 30\\).",
        "misconceptionId": "G8-OTHER:r7-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Read \\(xy\\) as \\(x + y\\), which gives \\(−3 + 2 = −1\\), and then \\((−1) × (−5) = 5\\). But \\(xy\\) means \\(x × y\\), which is \\((−3) × 2 = −6\\), so the value is \\((−6) × (−5) = 30\\).",
        "misconceptionId": "G8-NOTATION:r7-B"
      },
      {
        "text": "\\(−30\\)",
        "correct": false,
        "feedback": "Chose \\(−30\\). Worked the bracket out with \\(y\\) first, \\(2 − (−3) = 5\\), which reverses the subtraction, so \\((−6) × 5 = −30\\). The bracket is \\(x − y\\), which becomes \\(−3 − 2 = −5\\), so the value is \\((−6) × (−5) = 30\\).",
        "misconceptionId": "G8-REVERSE:r7-C"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. With \\(x = −3\\) and \\(y = 2\\), \\(xy\\) becomes \\((−3) × 2 = −6\\) and the bracket \\(x − y\\) becomes \\(−3 − 2 = −5\\), so the value is \\((−6) × (−5) = 30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value of a product expression at a negative number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r7-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Treated \\(−y\\) as +\\(y\\), so the bracket became \\(−3 + 2 = −1\\) and \\((−6) × (−1) = 6\\).",
        "remediation": "But the bracket is \\(−3 − 2 = −5\\), so the value is \\((−6) × (−5) = 30\\)."
      },
      {
        "misconceptionId": "G8-NOTATION:r7-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(xy\\) as \\(x + y\\), which gives \\(−3 + 2 = −1\\), and then \\((−1) × (−5) = 5\\).",
        "remediation": "But \\(xy\\) means \\(x × y\\), which is \\((−3) × 2 = −6\\), so the value is \\((−6) × (−5) = 30\\)."
      },
      {
        "misconceptionId": "G8-REVERSE:r7-C",
        "description": "Chose \\(−30\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Worked the bracket out with \\(y\\) first, \\(2 − (−3) = 5\\), which reverses the subtraction, so \\((−6) × 5 = −30\\).",
        "remediation": "The bracket is \\(x − y\\), which becomes \\(−3 − 2 = −5\\), so the value is \\((−6) × (−5) = 30\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expanded and simplified, which expression is \\((p + 2)^{2} − (p − 2)(p + 2)\\)?",
    "options": [
      {
        "text": "\\(4p\\)",
        "correct": false,
        "feedback": "Chose \\(4p\\). Subtracted the second product but did not change the sign of its \\(−4\\), so the 4s cancelled. A minus in front of a bracket changes every sign inside: \\(−(p^{2} − 4) = −p^{2} + 4\\).",
        "misconceptionId": "G8-CANCEL:r8-A"
      },
      {
        "text": "\\(2p^{2} + 4p\\)",
        "correct": false,
        "feedback": "Chose \\(2p^{2} + 4p\\). Added the second product instead of subtracting it, so the \\(p^{2}\\) terms doubled. Subtracting makes the \\(p^{2}\\) terms cancel: \\((p^{2} + 4p + 4) − (p^{2} − 4) = 4p + 8\\).",
        "misconceptionId": "G8-OPSWAP:r8-B"
      },
      {
        "text": "\\(4p + 8\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 2)^{2} − (p − 2)(p + 2) = p^{2} + 4p + 4 − (p^{2} − 4) = p^{2} + 4p + 4 − p^{2} + 4 = 4p + 8\\)."
      },
      {
        "text": "\\(2p + 8\\)",
        "correct": false,
        "feedback": "Chose \\(2p + 8\\). Took the middle term of \\((p + 2)^{2}\\) as \\(2p\\) by counting \\(p × 2\\) once. It appears twice: \\(p × 2 + 2 × p = 4p\\).",
        "misconceptionId": "G8-MIDDLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a square and a bracket product and collecting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CANCEL:r8-A",
        "description": "Chose \\(4p\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Subtracted the second product but did not change the sign of its \\(−4\\), so the 4s cancelled.",
        "remediation": "A minus in front of a bracket changes every sign inside: \\(−(p^{2} − 4) = −p^{2} + 4\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r8-B",
        "description": "Chose \\(2p^{2} + 4p\\)",
        "rootCause": "Wrong Operation Substituted — Added the second product instead of subtracting it, so the \\(p^{2}\\) terms doubled.",
        "remediation": "Subtracting makes the \\(p^{2}\\) terms cancel: \\((p^{2} + 4p + 4) − (p^{2} − 4) = 4p + 8\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r8-D",
        "description": "Chose \\(2p + 8\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Took the middle term of \\((p + 2)^{2}\\) as \\(2p\\) by counting \\(p × 2\\) once.",
        "remediation": "It appears twice: \\(p × 2 + 2 × p = 4p\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Two whole numbers add up to \\(9\\) and the sum of their squares is \\(53\\). What is their product?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Found twice the product, \\(81 − 53 = 28\\), and stopped without halving it. The product is \\(28 ÷ 2 = 14\\).",
        "misconceptionId": "G8-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Took the sum \\(9\\) away from the sum of the squares, \\(53 − 9 = 44\\), instead of using the square of the sum. The square of the sum is \\(81\\), so twice the product is \\(81 − 53 = 28\\) and the product is \\(14\\).",
        "misconceptionId": "G8-WRONGOP:r9-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Divided \\(81 − 53 = 28\\) by \\(4\\) instead of by \\(2\\), \\(28 ÷ 4 = 7\\), as if the cross term were \\(4pq\\). The cross term is \\(2pq\\), so the product is \\(28 ÷ 2 = 14\\).",
        "misconceptionId": "G8-MIDDLE:r9-C"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. The square of the sum is \\(9^{2} = 81\\), and it holds the sum of the squares plus twice the product, so twice the product is \\(81 − 53 = 28\\) and the product is \\(28 ÷ 2 = 14\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(pq\\) from \\(p + q\\) and \\(p^{2} + q^{2}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r9-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found twice the product, \\(81 − 53 = 28\\), and stopped without halving it.",
        "remediation": "The product is \\(28 ÷ 2 = 14\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r9-B",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — Took the sum \\(9\\) away from the sum of the squares, \\(53 − 9 = 44\\), instead of using the square of the sum.",
        "remediation": "The square of the sum is \\(81\\), so twice the product is \\(81 − 53 = 28\\) and the product is \\(14\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r9-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Divided \\(81 − 53 = 28\\) by \\(4\\) instead of by \\(2\\), \\(28 ÷ 4 = 7\\), as if the cross term were \\(4pq\\).",
        "remediation": "The cross term is \\(2pq\\), so the product is \\(28 ÷ 2 = 14\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "A rectangle has width \\(x + 2\\) and area \\(8(x + 2) + 5x(x + 2)\\). What is its length?",
    "options": [
      {
        "text": "\\(13x\\)",
        "correct": false,
        "feedback": "Chose \\(13x\\). Added \\(8\\) and \\(5x\\) as if they were like terms, writing \\(13x\\). But \\(8\\) and \\(5x\\) cannot be combined, so the length is \\(5x + 8\\).",
        "misconceptionId": "G8-LIKETERMS:r10-A"
      },
      {
        "text": "\\(8x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(8x + 5\\). Swapped the two outside parts, putting the \\(8\\) with \\(x\\) and the \\(5\\) as the number. Each outside part stays with its own term: \\(5x\\) and \\(8\\).",
        "misconceptionId": "G8-RATIO:r10-B"
      },
      {
        "text": "\\(5x + 8\\)",
        "correct": true,
        "feedback": "Correct. The width \\(x + 2\\) is in both parts, so \\(8(x + 2) + 5x(x + 2) = (x + 2)(5x + 8)\\), and the length is \\(5x + 8\\). Check: \\((x + 2)(5x + 8) = 5x^{2} + 18x + 16\\)."
      },
      {
        "text": "\\(40x\\)",
        "correct": false,
        "feedback": "Chose \\(40x\\). Multiplied the outside parts \\(8\\) and \\(5x\\) instead of adding them. Here \\(8 × 5x = 40x\\), which is not what is left beside the bracket.",
        "misconceptionId": "G8-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a common bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LIKETERMS:r10-A",
        "description": "Chose \\(13x\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added \\(8\\) and \\(5x\\) as if they were like terms, writing \\(13x\\).",
        "remediation": "But \\(8\\) and \\(5x\\) cannot be combined, so the length is \\(5x + 8\\)."
      },
      {
        "misconceptionId": "G8-RATIO:r10-B",
        "description": "Chose \\(8x + 5\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Swapped the two outside parts, putting the \\(8\\) with \\(x\\) and the \\(5\\) as the number.",
        "remediation": "Each outside part stays with its own term: \\(5x\\) and \\(8\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r10-D",
        "description": "Chose \\(40x\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the outside parts \\(8\\) and \\(5x\\) instead of adding them.",
        "remediation": "Here \\(8 × 5x = 40x\\), which is not what is left beside the bracket."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Which ONE of these is the complete factorisation of \\(2x^{2} + 12x + 18\\)?",
    "options": [
      {
        "text": "\\((x + 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)^{2}\\). Lost the common factor \\(2\\) when writing the square. Indeed \\((x + 3)^{2} = x^{2} + 6x + 9\\), which is only half of \\(2x^{2} + 12x + 18\\).",
        "misconceptionId": "G8-FACTORISE:r11-A"
      },
      {
        "text": "\\(2(x + 3)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(2x^{2} + 12x + 18 = 2(x^{2} + 6x + 9) = 2(x + 3)^{2}\\)."
      },
      {
        "text": "\\(2(x + 9)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(2(x + 9)(x + 1)\\). Took out the \\(2\\), then picked two numbers that multiply to \\(9\\) but add to \\(10\\), not \\(6\\). Indeed \\(2(x + 9)(x + 1) = 2x^{2} + 20x + 18\\), so the middle term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:r11-C"
      },
      {
        "text": "\\(2(x − 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2(x − 3)^{2}\\). Gave the square a minus sign although \\(12x\\) is positive. Indeed \\(2(x − 3)^{2} = 2x^{2} − 12x + 18\\), so the middle sign is wrong.",
        "misconceptionId": "G8-SIGN:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a common factor and then applying an identity.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORISE:r11-A",
        "description": "Chose \\((x + 3)^{2}\\)",
        "rootCause": "Factorisation Not Finished — Lost the common factor \\(2\\) when writing the square.",
        "remediation": "Indeed \\((x + 3)^{2} = x^{2} + 6x + 9\\), which is only half of \\(2x^{2} + 12x + 18\\)."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:r11-C",
        "description": "Chose \\(2(x + 9)(x + 1)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Took out the \\(2\\), then picked two numbers that multiply to \\(9\\) but add to \\(10\\), not \\(6\\).",
        "remediation": "Indeed \\(2(x + 9)(x + 1) = 2x^{2} + 20x + 18\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:r11-D",
        "description": "Chose \\(2(x − 3)^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave the square a minus sign although \\(12x\\) is positive.",
        "remediation": "Indeed \\(2(x − 3)^{2} = 2x^{2} − 12x + 18\\), so the middle sign is wrong."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Whole numbers \\(q\\) from \\(2\\) upwards are used. A learner multiplies the number one less than \\(q\\) by the number one more than \\(q\\). Which ONE statement about this product must be true for every such \\(q\\)?",
    "options": [
      {
        "text": "It is one less than the square of \\(q\\)",
        "correct": true,
        "feedback": "Correct. \\((q − 1)(q + 1) = q^{2} + q − q − 1 = q^{2} − 1\\), which is one less than \\(q^{2}\\)."
      },
      {
        "text": "It is an even number",
        "correct": false,
        "feedback": "Chose It is an even number. Tried \\(q = 3\\) and \\(q = 5\\), which give \\(2 × 4 = 8\\) and \\(4 × 6 = 24\\), both even, but \\(q = 2\\) gives \\(1 × 3 = 3\\), which is odd.",
        "misconceptionId": "G8-OTHER:r12-B"
      },
      {
        "text": "It is the square of \\(q − 1\\)",
        "correct": false,
        "feedback": "Chose It is the square of \\(q − 1\\). Squared the first factor only and dropped the second, but \\(q = 3\\) gives \\(2 × 4 = 8\\), and \\((3 − 1)^{2} = 4\\), not \\(8\\).",
        "misconceptionId": "G8-INCOMPLETE:r12-C"
      },
      {
        "text": "It is a multiple of \\(q\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(q\\). Saw that \\(q\\) sits between \\(q − 1\\) and \\(q + 1\\) and took the product as a multiple of \\(q\\), but \\(q = 2\\) gives \\(1 × 3 = 3\\), which is not a multiple of \\(2\\).",
        "misconceptionId": "G8-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for settling a claim by an identity.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r12-B",
        "description": "Chose It is an even number",
        "rootCause": "Not Yet Grouped (Grade 8) — Tried \\(q = 3\\) and \\(q = 5\\), which give \\(2 × 4 = 8\\) and \\(4 × 6 = 24\\), both even, but \\(q = 2\\) gives \\(1 × 3 = 3\\), which is odd.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r12-C",
        "description": "Chose It is the square of \\(q − 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared the first factor only and dropped the second, but \\(q = 3\\) gives \\(2 × 4 = 8\\), and \\((3 − 1)^{2} = 4\\), not \\(8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OTHER:r12-D",
        "description": "Chose It is a multiple of \\(q\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Saw that \\(q\\) sits between \\(q − 1\\) and \\(q + 1\\) and took the product as a multiple of \\(q\\), but \\(q = 2\\) gives \\(1 × 3 = 3\\), which is not a multiple of \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Identities and Factorisation — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Terms and monomial products, expanding and the three identities, identities on numbers, factorising by common factors, factorising with identities and trinomials, division, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. ≡ means identically equal: true for every value of the letters. Powers are written with ² and ³. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 10,201. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
