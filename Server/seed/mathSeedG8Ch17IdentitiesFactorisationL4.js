// Identities and Factorisation — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-expressions-identities-factorising-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch17IdentitiesFactorisationL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-17-identities-factorisation";
const CHAPTER_NAME = "Identities and Factorisation";
const LEVEL = 4;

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
    "tier": "C",
    "question": "Expand \\(4y(y − 3)\\) and \\(3y(y + 5)\\), then add the two results.",
    "options": [
      {
        "text": "\\(7y^{2} + 3y\\)",
        "correct": true,
        "feedback": "Correct. \\(4y(y − 3) = 4y^{2} − 12y\\) and \\(3y(y + 5) = 3y^{2} + 15y\\), so the sum is \\(7y^{2} + 3y\\)."
      },
      {
        "text": "\\(7y^{2} − 3y\\)",
        "correct": false,
        "feedback": "Chose \\(7y^{2} − 3y\\). Subtracted \\(15y\\) from \\(12y\\), which reverses the order of the \\(y\\) terms. They are \\(−12y\\) and +\\(15y\\), so \\(−12y + 15y = 3y\\).",
        "misconceptionId": "G8-REVERSE:w1-B"
      },
      {
        "text": "\\(7y^{2} + 27y\\)",
        "correct": false,
        "feedback": "Chose \\(7y^{2} + 27y\\). Lost the minus sign, so \\(4y × (−3)\\) was taken as +\\(12y\\). In fact \\(4y × (−3) = −12y\\) and \\(3y × 5 = 15y\\), so the \\(y\\) terms give \\(−12y + 15y = 3y\\).",
        "misconceptionId": "G8-SIGN:w1-C"
      },
      {
        "text": "\\(10y\\)",
        "correct": false,
        "feedback": "Chose \\(10y\\). Wrote \\(y × y\\) as \\(y\\), so nothing was squared. In fact \\(y × y = y^{2}\\), so \\(4y × y = 4y^{2}\\) and \\(3y × y = 3y^{2}\\), which add to \\(7y^{2}\\).",
        "misconceptionId": "G8-OTHER:w1-D"
      }
    ],
    "retryHint": "Multiply the monomial into each term of its bracket, keeping the signs, and only then add the two results.",
    "backward": "Stage 8 8Ae.03, expanding with a single term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REVERSE:w1-B",
        "description": "Chose \\(7y^{2} − 3y\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Subtracted \\(15y\\) from \\(12y\\), which reverses the order of the \\(y\\) terms.",
        "remediation": "They are \\(−12y\\) and +\\(15y\\), so \\(−12y + 15y = 3y\\)."
      },
      {
        "misconceptionId": "G8-SIGN:w1-C",
        "description": "Chose \\(7y^{2} + 27y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign, so \\(4y × (−3)\\) was taken as +\\(12y\\).",
        "remediation": "In fact \\(4y × (−3) = −12y\\) and \\(3y × 5 = 15y\\), so the \\(y\\) terms give \\(−12y + 15y = 3y\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w1-D",
        "description": "Chose \\(10y\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Wrote \\(y × y\\) as \\(y\\), so nothing was squared.",
        "remediation": "In fact \\(y × y = y^{2}\\), so \\(4y × y = 4y^{2}\\) and \\(3y × y = 3y^{2}\\), which add to \\(7y^{2}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "tier": "H",
    "question": "Write \\(49\\) as \\(50 − 1\\). Which expression equals \\(49^{2} + 100\\) after that square is expanded and simplified?",
    "options": [
      {
        "text": "\\(50^{2} − 1^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{2} − 1^{2}\\). Squared \\(−1\\) as a negative number, so the constant became \\(−1^{2}\\), and then added the \\(100\\). In fact \\((−1) × (−1) = 1\\), so the constant is +\\(1^{2}\\) and \\(50^{2} − 100 + 1^{2} + 100 = 50^{2} + 1^{2}\\).",
        "misconceptionId": "G8-SIGN:w2-A"
      },
      {
        "text": "\\(50^{2} + 1^{2}\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(49\\) as \\(50 − 1\\) gives \\(49^{2} = (50 − 1)^{2} = 50^{2} − 2 × 50 × 1 + 1^{2} = 50^{2} − 100 + 1^{2}\\). Adding \\(100\\) cancels the \\(−100\\), so \\(49^{2} + 100 = 50^{2} + 1^{2}\\)."
      },
      {
        "text": "\\(50^{2} + 200 + 1^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{2} + 200 + 1^{2}\\). Wrote +\\(100\\) as the middle term of the square, then added the extra \\(100\\) as well, giving \\(200\\) in all. The middle term is negative: \\(2 × 50 × 1 = 100\\), so the square contains \\(−100\\).",
        "misconceptionId": "G8-MIDDLE:w2-C"
      },
      {
        "text": "\\(50^{2} − 100 + 1^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{2} − 100 + 1^{2}\\). Stopped after expanding \\(49^{2}\\), so the extra \\(100\\) was never used. Since \\(49^{2} = 50^{2} − 100 + 1^{2}\\), adding the \\(100\\) removes the middle term.",
        "misconceptionId": "G8-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Square the bracket \\(50 − 1\\) first, then put the \\(100\\) in and see what is left.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w2-A",
        "description": "Chose \\(50^{2} − 1^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Squared \\(−1\\) as a negative number, so the constant became \\(−1^{2}\\), and then added the \\(100\\).",
        "remediation": "In fact \\((−1) × (−1) = 1\\), so the constant is +\\(1^{2}\\) and \\(50^{2} − 100 + 1^{2} + 100 = 50^{2} + 1^{2}\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w2-C",
        "description": "Chose \\(50^{2} + 200 + 1^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Wrote +\\(100\\) as the middle term of the square, then added the extra \\(100\\) as well, giving \\(200\\) in all.",
        "remediation": "The middle term is negative: \\(2 × 50 × 1 = 100\\), so the square contains \\(−100\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-D",
        "description": "Chose \\(50^{2} − 100 + 1^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after expanding \\(49^{2}\\), so the extra \\(100\\) was never used.",
        "remediation": "Since \\(49^{2} = 50^{2} − 100 + 1^{2}\\), adding the \\(100\\) removes the middle term."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "tier": "H",
    "question": "Find the total of the three differences \\(70^{2} − 68^{2}\\), \\(45^{2} − 43^{2}\\) and \\(22^{2} − 20^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Squared the gap in each difference, \\(2^{2} = 4\\), and added three of them, \\(4 + 4 + 4 = 12\\). Each difference is its sum times its gap, and \\(276 + 176 + 84 = 536\\).",
        "misconceptionId": "G8-WRONGOP:w3-A"
      },
      {
        "text": "\\(268\\)",
        "correct": false,
        "feedback": "Chose \\(268\\). Added the three sums \\(138\\), \\(88\\) and \\(42\\) to get \\(268\\) but left out the gap of \\(2\\) that multiplies each. The total is \\(2 × 268 = 536\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(536\\)",
        "correct": true,
        "feedback": "Correct. Each gap is \\(2\\), so the differences are \\(2 × 138 = 276\\), \\(2 × 88 = 176\\) and \\(2 × 42 = 84\\), and \\(276 + 176 + 84 = 536\\)."
      },
      {
        "text": "\\(368\\)",
        "correct": false,
        "feedback": "Chose \\(368\\). Took the third difference away instead of adding it, \\(276 + 176 − 84 = 368\\). All three are added: \\(276 + 176 + 84 = 536\\).",
        "misconceptionId": "G8-OPSWAP:w3-D"
      }
    ],
    "retryHint": "Work out each difference on its own, then add the three results.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w3-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Squared the gap in each difference, \\(2^{2} = 4\\), and added three of them, \\(4 + 4 + 4 = 12\\).",
        "remediation": "Each difference is its sum times its gap, and \\(276 + 176 + 84 = 536\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose \\(268\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the three sums \\(138\\), \\(88\\) and \\(42\\) to get \\(268\\) but left out the gap of \\(2\\) that multiplies each.",
        "remediation": "The total is \\(2 × 268 = 536\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w3-D",
        "description": "Chose \\(368\\)",
        "rootCause": "Wrong Operation Substituted — Took the third difference away instead of adding it, \\(276 + 176 − 84 = 368\\).",
        "remediation": "All three are added: \\(276 + 176 + 84 = 536\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "tier": "H",
    "question": "Which of these is equal to \\(2xy + 8x + 3y + 12\\)?",
    "options": [
      {
        "text": "\\((x + 4)(2y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(2y + 3)\\). Swapped the letters \\(x\\) and \\(y\\) between the brackets. Expanding it gives \\((x + 4)(2y + 3) = 2xy + 3x + 8y + 12\\), which has \\(3x\\) and \\(8y\\) where \\(8x\\) and \\(3y\\) are needed.",
        "misconceptionId": "G8-SWAP:w4-A"
      },
      {
        "text": "\\((y + 12)(2x + 8)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 12)(2x + 8)\\). Used the constants \\(12\\) and \\(8\\) as bracket terms instead of a shared bracket. Expanding it gives \\((y + 12)(2x + 8) = 2xy + 8y + 24x + 96\\).",
        "misconceptionId": "G8-WRONGOP:w4-B"
      },
      {
        "text": "\\((y + 4)(5x)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 4)(5x)\\). Added \\(2x\\) and \\(3\\) as though they were like terms, writing \\(5x\\). Expanding it gives \\((y + 4)(5x) = 5xy + 20x\\), which has the wrong terms.",
        "misconceptionId": "G8-LIKETERMS:w4-C"
      },
      {
        "text": "\\((y + 4)(2x + 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(2xy + 8x = 2x(y + 4)\\) and \\(3y + 12 = 3(y + 4)\\), so the expression is \\((y + 4)(2x + 3)\\). Check: \\((y + 4)(2x + 3) = 2xy + 3y + 8x + 12\\)."
      }
    ],
    "retryHint": "Multiply out the brackets of each option and compare the four terms with the given expression.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers grouping.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:w4-A",
        "description": "Chose \\((x + 4)(2y + 3)\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters \\(x\\) and \\(y\\) between the brackets.",
        "remediation": "Expanding it gives \\((x + 4)(2y + 3) = 2xy + 3x + 8y + 12\\), which has \\(3x\\) and \\(8y\\) where \\(8x\\) and \\(3y\\) are needed."
      },
      {
        "misconceptionId": "G8-WRONGOP:w4-B",
        "description": "Chose \\((y + 12)(2x + 8)\\)",
        "rootCause": "Wrong Operation Substituted — Used the constants \\(12\\) and \\(8\\) as bracket terms instead of a shared bracket.",
        "remediation": "Expanding it gives \\((y + 12)(2x + 8) = 2xy + 8y + 24x + 96\\)."
      },
      {
        "misconceptionId": "G8-LIKETERMS:w4-C",
        "description": "Chose \\((y + 4)(5x)\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added \\(2x\\) and \\(3\\) as though they were like terms, writing \\(5x\\).",
        "remediation": "Expanding it gives \\((y + 4)(5x) = 5xy + 20x\\), which has the wrong terms."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "tier": "H",
    "question": "A rectangle has area \\(pq + 5p + 2q + 10\\) and width \\(q + 5\\). Find the length.",
    "options": [
      {
        "text": "\\(p\\)",
        "correct": false,
        "feedback": "Chose \\(p\\). Divided the first pair of terms by \\(q + 5\\) and dropped the second pair. Indeed \\(pq + 5p = p(q + 5)\\), which gives \\(p\\), but \\(2q + 10\\) is also part of the area and gives a further \\(2\\).",
        "misconceptionId": "G8-SIMULT:w5-A"
      },
      {
        "text": "\\(pq + 5p + 2\\)",
        "correct": false,
        "feedback": "Chose \\(pq + 5p + 2\\). Divided only the last two terms by \\(q + 5\\) and left the first two unchanged. Indeed \\((2q + 10) ÷ (q + 5) = 2\\), but the first two terms need dividing too.",
        "misconceptionId": "G8-DEGREE:w5-B"
      },
      {
        "text": "\\(p + 10\\)",
        "correct": false,
        "feedback": "Chose \\(p + 10\\). Divided the first pair to get \\(p\\) and then added the \\(10\\) unchanged instead of dividing \\(2q + 10\\) by \\(q + 5\\). Indeed \\((2q + 10) ÷ (q + 5) = 2\\), not \\(10\\).",
        "misconceptionId": "G8-OPSWAP:w5-C"
      },
      {
        "text": "\\(p + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(pq + 5p + 2q + 10 = p(q + 5) + 2(q + 5) = (p + 2)(q + 5)\\), so the length is \\(p + 2\\)."
      }
    ],
    "retryHint": "Pair the first two terms and the last two terms, and see what each pair has in common.",
    "backward": "Stage 9 Chapter 2 covers cancelling a common factor; extended here beyond Stage 9 for grouping, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:w5-A",
        "description": "Chose \\(p\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Divided the first pair of terms by \\(q + 5\\) and dropped the second pair.",
        "remediation": "Indeed \\(pq + 5p = p(q + 5)\\), which gives \\(p\\), but \\(2q + 10\\) is also part of the area and gives a further \\(2\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:w5-B",
        "description": "Chose \\(pq + 5p + 2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Divided only the last two terms by \\(q + 5\\) and left the first two unchanged.",
        "remediation": "Indeed \\((2q + 10) ÷ (q + 5) = 2\\), but the first two terms need dividing too."
      },
      {
        "misconceptionId": "G8-OPSWAP:w5-C",
        "description": "Chose \\(p + 10\\)",
        "rootCause": "Wrong Operation Substituted — Divided the first pair to get \\(p\\) and then added the \\(10\\) unchanged instead of dividing \\(2q + 10\\) by \\(q + 5\\).",
        "remediation": "Indeed \\((2q + 10) ÷ (q + 5) = 2\\), not \\(10\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A number trick: choose a whole number, square the next whole number, then subtract the square of your number. The answer is \\(45\\). Which number did you choose?",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Found the next whole number instead of the chosen one: \\(2n + 1 = 45\\) gives \\(n = 22\\), and the next number is \\(n + 1 = 23\\).",
        "misconceptionId": "G8-NUMSET:w6-A"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. For a number \\(n\\) we get \\((n + 1)^{2} − n^{2} = n^{2} + 2n + 1 − n^{2} = 2n + 1\\). Then \\(2n + 1 = 45\\), so \\(2n = 44\\) and \\(n = 22\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Treated the answer \\(45\\) as \\(n^{2}\\), so \\(n^{2} = 45\\), and took \\(n = 7\\) as the nearest whole number. But the answer is \\(2n + 1\\), not \\(n^{2}\\).",
        "misconceptionId": "G8-NUMSET:w6-C"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Took the answer as \\(n + 1\\) and solved \\(n + 1 = 45\\) to get \\(n = 44\\). But \\((n + 1)^{2} − n^{2} = 2n + 1\\), which is \\(45\\) when \\(n = 22\\).",
        "misconceptionId": "G8-OTHER:w6-D"
      }
    ],
    "retryHint": "Call your number \\(n\\), write the next number as \\(n + 1\\), and expand the square before subtracting.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NUMSET:w6-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Number Set Classification Confused — Found the next whole number instead of the chosen one: \\(2n + 1 = 45\\) gives \\(n = 22\\), and the next number is \\(n + 1 = 23\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G8-NUMSET:w6-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Number Set Classification Confused — Treated the answer \\(45\\) as \\(n^{2}\\), so \\(n^{2} = 45\\), and took \\(n = 7\\) as the nearest whole number.",
        "remediation": "But the answer is \\(2n + 1\\), not \\(n^{2}\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w6-D",
        "description": "Chose \\(44\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the answer as \\(n + 1\\) and solved \\(n + 1 = 45\\) to get \\(n = 44\\).",
        "remediation": "But \\((n + 1)^{2} − n^{2} = 2n + 1\\), which is \\(45\\) when \\(n = 22\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "tier": "H",
    "question": "Expand and collect \\(2x(x^{2} + 3x − 4) + 5x(x − 1)\\).",
    "options": [
      {
        "text": "\\(2x^{3} + 11x^{2} − 13x\\)",
        "correct": true,
        "feedback": "Correct. \\(2x(x^{2} + 3x − 4) = 2x^{3} + 6x^{2} − 8x\\) and \\(5x(x − 1) = 5x^{2} − 5x\\), so the sum is \\(2x^{3} + 11x^{2} − 13x\\)."
      },
      {
        "text": "\\(2x^{3} + 11x^{2} − 3x\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{3} + 11x^{2} − 3x\\). Lost the minus sign, so \\(5x × (−1)\\) was taken as +\\(5x\\). In fact \\(5x × (−1) = −5x\\), so the \\(x\\) terms give \\(−8x − 5x = −13x\\).",
        "misconceptionId": "G8-SIGN:w7-B"
      },
      {
        "text": "\\(2x^{3} + 11x^{2} − 8x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{3} + 11x^{2} − 8x − 1\\). Multiplied \\(5x\\) into the first term of its bracket only and copied \\(−1\\). Every term is multiplied, so \\(5x(x − 1) = 5x^{2} − 5x\\) and the sum is \\(2x^{3} + 11x^{2} − 13x\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(13x^{3} − 13x\\)",
        "correct": false,
        "feedback": "Chose \\(13x^{3} − 13x\\). Added the \\(2x^{3}\\) and \\(11x^{2}\\) terms into one term, although the powers differ. Unlike terms cannot merge, so the sum stays \\(2x^{3} + 11x^{2} − 13x\\).",
        "misconceptionId": "G8-INDEX:w7-D"
      }
    ],
    "retryHint": "Multiply each monomial into every term of its bracket, then combine only the terms with the same power.",
    "backward": "Stage 8 8Ae.03, expanding with a single term, and Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w7-B",
        "description": "Chose \\(2x^{3} + 11x^{2} − 3x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign, so \\(5x × (−1)\\) was taken as +\\(5x\\).",
        "remediation": "In fact \\(5x × (−1) = −5x\\), so the \\(x\\) terms give \\(−8x − 5x = −13x\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-C",
        "description": "Chose \\(2x^{3} + 11x^{2} − 8x − 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5x\\) into the first term of its bracket only and copied \\(−1\\).",
        "remediation": "Every term is multiplied, so \\(5x(x − 1) = 5x^{2} − 5x\\) and the sum is \\(2x^{3} + 11x^{2} − 13x\\)."
      },
      {
        "misconceptionId": "G8-INDEX:w7-D",
        "description": "Chose \\(13x^{3} − 13x\\)",
        "rootCause": "Exponent Rule Confused — Added the \\(2x^{3}\\) and \\(11x^{2}\\) terms into one term, although the powers differ.",
        "remediation": "Unlike terms cannot merge, so the sum stays \\(2x^{3} + 11x^{2} − 13x\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "tier": "H",
    "question": "For how many positive integers \\(n\\) can \\(x^{2} + nx + 15\\) be written as \\((x + p)(x + q)\\) with \\(p\\) and \\(q\\) whole numbers?",
    "options": [
      {
        "text": "\\(3\\) integers",
        "correct": false,
        "feedback": "Chose \\(3\\) integers. Counted the factors \\(1\\), \\(3\\) and \\(5\\) and stopped before \\(15\\), but a pair needs both factors: \\(1 × 15\\) and \\(3 × 5\\) make two pairs.",
        "misconceptionId": "G8-SIMULT:w8-A"
      },
      {
        "text": "\\(4\\) integers",
        "correct": false,
        "feedback": "Chose \\(4\\) integers. Counted both orders of each pair, \\(1 × 15\\) and \\(15 × 1\\), \\(3 × 5\\) and \\(5 × 3\\), but \\((x + 1)(x + 15)\\) and \\((x + 15)(x + 1)\\) give the same \\(n = 16\\).",
        "misconceptionId": "G8-SIMULT:w8-B"
      },
      {
        "text": "\\(2\\) integers",
        "correct": true,
        "feedback": "Correct. Whole numbers \\(p\\) and \\(q\\) must multiply to \\(15\\): \\(1 × 15\\) and \\(3 × 5\\), and then the sum \\(p + q\\) gives \\(n\\) as \\(16\\) and \\(8\\). That is \\(2\\) integers."
      },
      {
        "text": "\\(16\\) integers",
        "correct": false,
        "feedback": "Chose \\(16\\) integers. Gave the largest value of \\(n\\), which is \\(1 + 15 = 16\\), as the count, but the question asks how many values of \\(n\\) there are, and there are two.",
        "misconceptionId": "G8-WRONGQ:w8-D"
      }
    ],
    "retryHint": "List the pairs of whole numbers that multiply to the constant, and find the sum of each pair.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:w8-A",
        "description": "Chose \\(3\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Counted the factors \\(1\\), \\(3\\) and \\(5\\) and stopped before \\(15\\), but a pair needs both factors: \\(1 × 15\\) and \\(3 × 5\\) make two pairs.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G8-SIMULT:w8-B",
        "description": "Chose \\(4\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Counted both orders of each pair, \\(1 × 15\\) and \\(15 × 1\\), \\(3 × 5\\) and \\(5 × 3\\), but \\((x + 1)(x + 15)\\) and \\((x + 15)(x + 1)\\) give the same \\(n = 16\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G8-WRONGQ:w8-D",
        "description": "Chose \\(16\\) integers",
        "rootCause": "Wrong Value Reported — Gave the largest value of \\(n\\), which is \\(1 + 15 = 16\\), as the count, but the question asks how many values of \\(n\\) there are, and there are two.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
    "tier": "S",
    "question": "Add \\((7x − 4)\\) and \\((−9x − 6)\\).",
    "options": [
      {
        "text": "\\(16x − 10\\)",
        "correct": false,
        "feedback": "Chose \\(16x − 10\\). Added \\(7x\\) and \\(9x\\), dropping the minus sign of \\(−9x\\). The \\(x\\) terms are \\(7x\\) and \\(−9x\\), so \\(7x + (−9x) = −2x\\).",
        "misconceptionId": "G8-SIGN:d1-A"
      },
      {
        "text": "\\(2x − 10\\)",
        "correct": false,
        "feedback": "Chose \\(2x − 10\\). Took \\(7x\\) away from \\(9x\\) and ignored that the \\(9x\\) is negative. The \\(x\\) terms are \\(7x\\) and \\(−9x\\), so \\(7x + (−9x) = −2x\\).",
        "misconceptionId": "G8-SIGN:d1-B"
      },
      {
        "text": "\\(−2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(−2x + 2\\). Read the \\(−6\\) in the second bracket as +\\(6\\), so the constants combined as \\(−4 + 6 = 2\\). The constant is \\(−6\\), so \\(−4 + (−6) = −10\\) and the result is \\(−2x − 10\\).",
        "misconceptionId": "G8-OTHER:d1-C"
      },
      {
        "text": "\\(−2x − 10\\)",
        "correct": true,
        "feedback": "Correct. Adding keeps every sign as it is: \\((7x − 4) + (−9x − 6) = 7x − 4 − 9x − 6 = −2x − 10\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d1-A",
        "description": "Chose \\(16x − 10\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(7x\\) and \\(9x\\), dropping the minus sign of \\(−9x\\).",
        "remediation": "The \\(x\\) terms are \\(7x\\) and \\(−9x\\), so \\(7x + (−9x) = −2x\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d1-B",
        "description": "Chose \\(2x − 10\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took \\(7x\\) away from \\(9x\\) and ignored that the \\(9x\\) is negative.",
        "remediation": "The \\(x\\) terms are \\(7x\\) and \\(−9x\\), so \\(7x + (−9x) = −2x\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d1-C",
        "description": "Chose \\(−2x + 2\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Read the \\(−6\\) in the second bracket as +\\(6\\), so the constants combined as \\(−4 + 6 = 2\\).",
        "remediation": "The constant is \\(−6\\), so \\(−4 + (−6) = −10\\) and the result is \\(−2x − 10\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "tier": "C",
    "question": "Expand \\((2q + 9)^{2} − 80\\) and collect like terms.",
    "options": [
      {
        "text": "\\(4q^{2} + 36q + 1\\)",
        "correct": true,
        "feedback": "Correct. \\((2q + 9)^{2} − 80 = 4q^{2} + 36q + 81 − 80 = 4q^{2} + 36q + 1\\)."
      },
      {
        "text": "\\(4q^{2} + 18q + 1\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} + 18q + 1\\). Took the middle term as \\(2q × 9\\) once, \\(18q\\), instead of twice. Twice makes \\(2 × 2q × 9 = 36q\\).",
        "misconceptionId": "G8-MIDDLE:d2-B"
      },
      {
        "text": "\\(4q^{2} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} + 1\\). Left the middle term out by squaring each term separately, then took \\(80\\) from \\(81\\). The square \\((2q + 9)^{2} = 4q^{2} + 36q + 81\\) has a middle term of \\(36q\\).",
        "misconceptionId": "G8-MIDDLE:d2-C"
      },
      {
        "text": "\\(4q^{2} + 36q + 81\\)",
        "correct": false,
        "feedback": "Chose \\(4q^{2} + 36q + 81\\). Expanded the square but did not take the \\(80\\) away. The constant is \\(81 − 80 = 1\\).",
        "misconceptionId": "G8-OTHER:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d2-B",
        "description": "Chose \\(4q^{2} + 18q + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Took the middle term as \\(2q × 9\\) once, \\(18q\\), instead of twice.",
        "remediation": "Twice makes \\(2 × 2q × 9 = 36q\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d2-C",
        "description": "Chose \\(4q^{2} + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Left the middle term out by squaring each term separately, then took \\(80\\) from \\(81\\).",
        "remediation": "The square \\((2q + 9)^{2} = 4q^{2} + 36q + 81\\) has a middle term of \\(36q\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d2-D",
        "description": "Chose \\(4q^{2} + 36q + 81\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Expanded the square but did not take the \\(80\\) away.",
        "remediation": "The constant is \\(81 − 80 = 1\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "tier": "T",
    "question": "Which calculation gives the same value as \\(2\\,026^{2} − 2\\,025^{2}\\), without working out either square?",
    "options": [
      {
        "text": "\\(2\\,026 − 2\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,026 − 2\\,025\\). Subtracted the numbers, \\(2\\,026 − 2\\,025 = 1\\), and treated that as the whole answer. The sum matters too: \\((2\\,026 + 2\\,025)(2\\,026 − 2\\,025) = 4\\,051 × 1 = 4\\,051\\).",
        "misconceptionId": "G8-OTHER:d3-A"
      },
      {
        "text": "\\(2\\,026 + 2\\,025\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\,026^{2} − 2\\,025^{2} = (2\\,026 + 2\\,025)(2\\,026 − 2\\,025) = (2\\,026 + 2\\,025) × 1\\), so the value is the sum \\(2\\,026 + 2\\,025 = 4\\,051\\)."
      },
      {
        "text": "\\(2 × 2\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2\\,025\\). Doubled the smaller number, \\(2 × 2\\,025 = 4\\,050\\), which is \\(1\\) less than the sum \\(2\\,026 + 2\\,025 = 4\\,051\\). The factor is the sum of the two numbers, and \\(4\\,051 × 1 = 4\\,051\\).",
        "misconceptionId": "G8-COMPARE:d3-C"
      },
      {
        "text": "\\(2 × 2\\,026\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2\\,026\\). Doubled the larger number, \\(2 × 2\\,026 = 4\\,052\\), which is \\(1\\) more than the sum \\(2\\,026 + 2\\,025 = 4\\,051\\). The factor is the sum of the two numbers, and \\(4\\,051 × 1 = 4\\,051\\).",
        "misconceptionId": "G8-COMPARE:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d3-A",
        "description": "Chose \\(2\\,026 − 2\\,025\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the numbers, \\(2\\,026 − 2\\,025 = 1\\), and treated that as the whole answer.",
        "remediation": "The sum matters too: \\((2\\,026 + 2\\,025)(2\\,026 − 2\\,025) = 4\\,051 × 1 = 4\\,051\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d3-C",
        "description": "Chose \\(2 × 2\\,025\\)",
        "rootCause": "Values Not Actually Compared — Doubled the smaller number, \\(2 × 2\\,025 = 4\\,050\\), which is \\(1\\) less than the sum \\(2\\,026 + 2\\,025 = 4\\,051\\).",
        "remediation": "The factor is the sum of the two numbers, and \\(4\\,051 × 1 = 4\\,051\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d3-D",
        "description": "Chose \\(2 × 2\\,026\\)",
        "rootCause": "Values Not Actually Compared — Doubled the larger number, \\(2 × 2\\,026 = 4\\,052\\), which is \\(1\\) more than the sum \\(2\\,026 + 2\\,025 = 4\\,051\\).",
        "remediation": "The factor is the sum of the two numbers, and \\(4\\,051 × 1 = 4\\,051\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "tier": "S",
    "question": "What is the highest common factor of \\(45\\) and \\(75\\)?",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Took the smaller of the two numbers as the common factor, but \\(45\\) does not divide \\(75\\), since \\(75\\) leaves a remainder of \\(30\\) when divided by \\(45\\). A common factor must divide both.",
        "misconceptionId": "G8-FACTORTHM:d4-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Stopped at a common factor, \\(5\\), which divides both numbers, but \\(15\\) divides both as well and is higher: \\(45 ÷ 15 = 3\\) and \\(75 ÷ 15 = 5\\).",
        "misconceptionId": "G8-FACTORISE:d4-B"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(45 = 3 × 3 × 5\\) and \\(75 = 3 × 5 × 5\\), and the primes they share are \\(3\\) and \\(5\\), so \\(3 × 5 = 15\\)."
      },
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). Worked out the lowest common multiple instead, which is a number both divide into: \\(225 ÷ 45 = 5\\) and \\(225 ÷ 75 = 3\\). A factor must divide into both numbers.",
        "misconceptionId": "G8-WRONGOP:d4-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORTHM:d4-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Factor Theorem Not Verified — Took the smaller of the two numbers as the common factor, but \\(45\\) does not divide \\(75\\), since \\(75\\) leaves a remainder of \\(30\\) when divided by \\(45\\).",
        "remediation": "A common factor must divide both."
      },
      {
        "misconceptionId": "G8-FACTORISE:d4-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Factorisation Not Finished — Stopped at a common factor, \\(5\\), which divides both numbers, but \\(15\\) divides both as well and is higher: \\(45 ÷ 15 = 3\\) and \\(75 ÷ 15 = 5\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-D",
        "description": "Chose \\(225\\)",
        "rootCause": "Wrong Operation Substituted — Worked out the lowest common multiple instead, which is a number both divide into: \\(225 ÷ 45 = 5\\) and \\(225 ÷ 75 = 3\\).",
        "remediation": "A factor must divide into both numbers."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "tier": "C",
    "question": "Factorise \\(x^{2} − 20xy + 100y^{2}\\).",
    "options": [
      {
        "text": "\\((x + 10y)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 10y)^{2}\\). Gave the square a plus sign although the middle term is negative. Indeed \\((x + 10y)^{2} = x^{2} + 20xy + 100y^{2}\\), so the middle sign is wrong.",
        "misconceptionId": "G8-MIDDLE:d5-A"
      },
      {
        "text": "\\((x − 10y)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(10 × 10 = 100\\) and \\(10 + 10 = 20\\), so \\(x^{2} − 20xy + 100y^{2} = (x − 10y)(x − 10y) = (x − 10y)^{2}\\)."
      },
      {
        "text": "\\((x − 10y)(x + 10y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 10y)(x + 10y)\\). Used the difference of two squares pattern for a trinomial. Indeed \\((x − 10y)(x + 10y) = x^{2} − 100y^{2}\\), which has no middle term.",
        "misconceptionId": "G8-IDENTITY:d5-C"
      },
      {
        "text": "\\((x − 5y)(x − 20y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5y)(x − 20y)\\). Reached the last term \\(100\\) through \\(5\\) and \\(20\\) and never compared the middle term, which becomes \\(−25xy\\) and not \\(−20xy\\). Indeed \\((x − 5y)(x − 20y) = x^{2} − 25xy + 100y^{2}\\), so the middle term is wrong.",
        "misconceptionId": "G8-MIDDLE:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d5-A",
        "description": "Chose \\((x + 10y)^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the square a plus sign although the middle term is negative.",
        "remediation": "Indeed \\((x + 10y)^{2} = x^{2} + 20xy + 100y^{2}\\), so the middle sign is wrong."
      },
      {
        "misconceptionId": "G8-IDENTITY:d5-C",
        "description": "Chose \\((x − 10y)(x + 10y)\\)",
        "rootCause": "Algebraic Identity Misapplied — Used the difference of two squares pattern for a trinomial.",
        "remediation": "Indeed \\((x − 10y)(x + 10y) = x^{2} − 100y^{2}\\), which has no middle term."
      },
      {
        "misconceptionId": "G8-MIDDLE:d5-D",
        "description": "Chose \\((x − 5y)(x − 20y)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Reached the last term \\(100\\) through \\(5\\) and \\(20\\) and never compared the middle term, which becomes \\(−25xy\\) and not \\(−20xy\\).",
        "remediation": "Indeed \\((x − 5y)(x − 20y) = x^{2} − 25xy + 100y^{2}\\), so the middle term is wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A learner works out \\(197^{2}\\) using an identity. Which line contains the first mistake? Line \\(1\\): \\(197^{2} = (200 − 3)^{2}\\) Line \\(2\\): = \\(200^{2} − 2 × 200 × 3 + 3^{2}\\) Line \\(3\\): = \\(40\\,000 − 1\\,200 − 9\\) Line \\(4\\): = \\(38\\,791\\)",
    "options": [
      {
        "text": "Line \\(1\\) \\((197^{2} = (200 − 3)^{2})\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((197^{2} = (200 − 3)^{2})\\). Doubted writing \\(197\\) as a difference, but \\(200 − 3 = 197\\), so \\(197^{2} = (200 − 3)^{2}\\) is correct.",
        "misconceptionId": "G8-OTHER:d6-A"
      },
      {
        "text": "Line \\(2\\) (= \\(200^{2} − 2 × 200 × 3 + 3^{2}\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (= \\(200^{2} − 2 × 200 × 3 + 3^{2}\\)). Expected the last term to be \\(−3^{2}\\) and doubted +\\(3^{2}\\), but \\((200 − 3)^{2} = 200^{2} − 2 × 200 × 3 + 3^{2}\\), because the square of a difference ends with a plus.",
        "misconceptionId": "G8-OTHER:d6-B"
      },
      {
        "text": "Line \\(4\\) (= \\(38\\,791\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(38\\,791\\)). Compared the final number with \\(38\\,809\\) and blamed the last line, but \\(40\\,000 − 1\\,200 − 9 = 38\\,791\\) is right arithmetic for Line \\(3\\). The wrong sign was already written there.",
        "misconceptionId": "G8-COMPARE:d6-C"
      },
      {
        "text": "Line \\(3\\) (= \\(40\\,000 − 1\\,200 − 9\\))",
        "correct": true,
        "feedback": "Correct. The last term \\(3^{2} = 9\\) is added, not subtracted: \\(200^{2} − 2 × 200 × 3 + 3^{2} = 40\\,000 − 1\\,200 + 9 = 38\\,809\\). Line \\(3\\) wrote \\(−9\\) and gave \\(38\\,791\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d6-A",
        "description": "Chose Line \\(1\\) \\((197^{2} = (200 − 3)^{2})\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted writing \\(197\\) as a difference, but \\(200 − 3 = 197\\), so \\(197^{2} = (200 − 3)^{2}\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d6-B",
        "description": "Chose Line \\(2\\) (= \\(200^{2} − 2 × 200 × 3 + 3^{2}\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Expected the last term to be \\(−3^{2}\\) and doubted +\\(3^{2}\\), but \\((200 − 3)^{2} = 200^{2} − 2 × 200 × 3 + 3^{2}\\), because the square of a difference ends with a plus.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-COMPARE:d6-C",
        "description": "Chose Line \\(4\\) (= \\(38\\,791\\))",
        "rootCause": "Values Not Actually Compared — Compared the final number with \\(38\\,809\\) and blamed the last line, but \\(40\\,000 − 1\\,200 − 9 = 38\\,791\\) is right arithmetic for Line \\(3\\).",
        "remediation": "The wrong sign was already written there."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "tier": "S",
    "question": "Simplify \\(45x^{2}y^{2} ÷ 9xy\\).",
    "options": [
      {
        "text": "\\(5xy\\)",
        "correct": true,
        "feedback": "Correct. Divide the coefficients and take one \\(x\\) and one \\(y\\) away: \\(45x^{2}y^{2} ÷ 9xy = (45 ÷ 9) × (x^{2} ÷ x) × (y^{2} ÷ y) = 5xy\\)."
      },
      {
        "text": "\\(5x^{2}y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}y^{2}\\). Divided only the coefficients and left both letters untouched. Dividing by \\(xy\\) removes one \\(x\\) and one \\(y\\), since \\(x^{2} ÷ x = x\\) and \\(y^{2} ÷ y = y\\), so the answer is \\(5xy\\).",
        "misconceptionId": "G8-DEGREE:d7-B"
      },
      {
        "text": "\\(36xy\\)",
        "correct": false,
        "feedback": "Chose \\(36xy\\). Subtracted the coefficients, \\(45 − 9\\), instead of dividing them. Division gives \\(45 ÷ 9 = 5\\), and the letters reduce to \\(xy\\), so the answer is \\(5xy\\).",
        "misconceptionId": "G8-OPSWAP:d7-C"
      },
      {
        "text": "\\(5x^{2}y\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}y\\). Cancelled the \\(y\\) but left \\(x^{2}\\) as it was. Dividing by \\(x\\) lowers \\(x^{2}\\) to \\(x\\), since \\(x^{2} ÷ x = x\\), so the answer is \\(5xy\\).",
        "misconceptionId": "G8-CANCEL:d7-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d7-B",
        "description": "Chose \\(5x^{2}y^{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Divided only the coefficients and left both letters untouched.",
        "remediation": "Dividing by \\(xy\\) removes one \\(x\\) and one \\(y\\), since \\(x^{2} ÷ x = x\\) and \\(y^{2} ÷ y = y\\), so the answer is \\(5xy\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d7-C",
        "description": "Chose \\(36xy\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the coefficients, \\(45 − 9\\), instead of dividing them.",
        "remediation": "Division gives \\(45 ÷ 9 = 5\\), and the letters reduce to \\(xy\\), so the answer is \\(5xy\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:d7-D",
        "description": "Chose \\(5x^{2}y\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelled the \\(y\\) but left \\(x^{2}\\) as it was.",
        "remediation": "Dividing by \\(x\\) lowers \\(x^{2}\\) to \\(x\\), since \\(x^{2} ÷ x = x\\), so the answer is \\(5xy\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "tier": "C",
    "question": "Simplify \\((3p + 8)(3p − 8) + 64\\).",
    "options": [
      {
        "text": "\\(9p^{2} − 128\\)",
        "correct": false,
        "feedback": "Chose \\(9p^{2} − 128\\). Subtracted the \\(64\\) instead of adding it, so the constants combined as \\(−64 − 64 = −128\\). The constant is \\(−64 + 64 = 0\\).",
        "misconceptionId": "G8-OPSWAP:d8-A"
      },
      {
        "text": "\\(3p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3p^{2}\\). Squared the \\(p\\) in \\(3p\\) but not the \\(3\\), so the first term came out as \\(3p^{2}\\). The whole term is squared: \\((3p)^{2} = 9p^{2}\\).",
        "misconceptionId": "G8-PARTIAL:d8-B"
      },
      {
        "text": "\\(9p^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\((3p + 8)(3p − 8) + 64 = 9p^{2} − 64 + 64 = 9p^{2}\\)."
      },
      {
        "text": "\\(9p^{2} + 128\\)",
        "correct": false,
        "feedback": "Chose \\(9p^{2} + 128\\). Read the product as a sum of squares, \\(9p^{2} + 64\\), and then added \\(64\\) again. The product is a difference of squares, \\(9p^{2} − 64\\), so adding \\(64\\) leaves \\(9p^{2}\\).",
        "misconceptionId": "G8-IDENTITY:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d8-A",
        "description": "Chose \\(9p^{2} − 128\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(64\\) instead of adding it, so the constants combined as \\(−64 − 64 = −128\\).",
        "remediation": "The constant is \\(−64 + 64 = 0\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:d8-B",
        "description": "Chose \\(3p^{2}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(p\\) in \\(3p\\) but not the \\(3\\), so the first term came out as \\(3p^{2}\\).",
        "remediation": "The whole term is squared: \\((3p)^{2} = 9p^{2}\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d8-D",
        "description": "Chose \\(9p^{2} + 128\\)",
        "rootCause": "Algebraic Identity Misapplied — Read the product as a sum of squares, \\(9p^{2} + 64\\), and then added \\(64\\) again.",
        "remediation": "The product is a difference of squares, \\(9p^{2} − 64\\), so adding \\(64\\) leaves \\(9p^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "tier": "T",
    "question": "Given that \\(p + q = 6\\) and \\(pq = −40\\), what is the value of \\(p^{2} + q^{2}\\)?",
    "options": [
      {
        "text": "\\(−44\\)",
        "correct": false,
        "feedback": "Chose \\(−44\\). Treated \\(pq\\) as positive \\(40\\) when doubling it and subtracted, \\(36 − 80 = −44\\). The product is \\(−40\\), so \\(2pq\\) is \\(−80\\) and \\(36 − (−80) = 36 + 80 = 116\\).",
        "misconceptionId": "G8-OTHER:d9-A"
      },
      {
        "text": "\\(116\\)",
        "correct": true,
        "feedback": "Correct. \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\), so \\(p^{2} + q^{2} = (p + q)^{2} − 2pq\\). Here \\((p + q)^{2}\\) is \\(6^{2} = 36\\) and \\(2pq\\) is \\(2 × (−40) = −80\\), so \\(p^{2} + q^{2}\\) is \\(36 − (−80) = 116\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Squared the sum, \\(6^{2} = 36\\), and stopped without taking \\(2pq\\) away. Since \\(2pq\\) is \\(−80\\), \\(p^{2} + q^{2}\\) is \\(36 − (−80) = 116\\).",
        "misconceptionId": "G8-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(196\\)",
        "correct": false,
        "feedback": "Chose \\(196\\). Subtracted \\(4pq\\) instead of \\(2pq\\), \\(36 − 4 × (−40) = 36 + 160 = 196\\), which is \\((p − q)^{2}\\), not \\(p^{2} + q^{2}\\). Subtracting \\(2pq\\) gives \\(36 − 2 × (−40) = 36 + 80 = 116\\).",
        "misconceptionId": "G8-WRONGOP:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d9-A",
        "description": "Chose \\(−44\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Treated \\(pq\\) as positive \\(40\\) when doubling it and subtracted, \\(36 − 80 = −44\\).",
        "remediation": "The product is \\(−40\\), so \\(2pq\\) is \\(−80\\) and \\(36 − (−80) = 36 + 80 = 116\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d9-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared the sum, \\(6^{2} = 36\\), and stopped without taking \\(2pq\\) away.",
        "remediation": "Since \\(2pq\\) is \\(−80\\), \\(p^{2} + q^{2}\\) is \\(36 − (−80) = 116\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d9-D",
        "description": "Chose \\(196\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(4pq\\) instead of \\(2pq\\), \\(36 − 4 × (−40) = 36 + 160 = 196\\), which is \\((p − q)^{2}\\), not \\(p^{2} + q^{2}\\).",
        "remediation": "Subtracting \\(2pq\\) gives \\(36 − 2 × (−40) = 36 + 80 = 116\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "tier": "C",
    "question": "Factorise \\(3x + 3y + xy + y^{2}\\) by grouping.",
    "options": [
      {
        "text": "\\((x + y)(3 + y)\\)",
        "correct": true,
        "feedback": "Correct. \\(3x + 3y = 3(x + y)\\) and \\(xy + y^{2} = y(x + y)\\), so \\(3x + 3y + xy + y^{2} = 3(x + y) + y(x + y) = (x + y)(3 + y)\\)."
      },
      {
        "text": "\\((x + y)(3 + x)\\)",
        "correct": false,
        "feedback": "Chose \\((x + y)(3 + x)\\). Wrote \\(x\\) in the second bracket in place of \\(y\\), since the second pair is \\(xy + y^{2} = y(x + y)\\). Expanding it gives \\((x + y)(3 + x) = 3x + x^{2} + 3y + xy\\).",
        "misconceptionId": "G8-SIMULT:d10-B"
      },
      {
        "text": "\\((3 + y)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((3 + y)(x + 3)\\). Paired the letters and numbers across the brackets instead of sharing \\(x + y\\). Expanding it gives \\((3 + y)(x + 3) = 3x + 9 + xy + 3y\\), which has a stray \\(9\\).",
        "misconceptionId": "G8-WRONGOP:d10-C"
      },
      {
        "text": "\\(3y(x + y)\\)",
        "correct": false,
        "feedback": "Chose \\(3y(x + y)\\). Multiplied the outside parts \\(3\\) and \\(y\\) instead of adding them. Expanding it gives \\(3y(x + y) = 3xy + 3y^{2}\\), which is not the given expression.",
        "misconceptionId": "G8-OPSWAP:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers grouping.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:d10-B",
        "description": "Chose \\((x + y)(3 + x)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Wrote \\(x\\) in the second bracket in place of \\(y\\), since the second pair is \\(xy + y^{2} = y(x + y)\\).",
        "remediation": "Expanding it gives \\((x + y)(3 + x) = 3x + x^{2} + 3y + xy\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-C",
        "description": "Chose \\((3 + y)(x + 3)\\)",
        "rootCause": "Wrong Operation Substituted — Paired the letters and numbers across the brackets instead of sharing \\(x + y\\).",
        "remediation": "Expanding it gives \\((3 + y)(x + 3) = 3x + 9 + xy + 3y\\), which has a stray \\(9\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d10-D",
        "description": "Chose \\(3y(x + y)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the outside parts \\(3\\) and \\(y\\) instead of adding them.",
        "remediation": "Expanding it gives \\(3y(x + y) = 3xy + 3y^{2}\\), which is not the given expression."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "tier": "C",
    "question": "Simplify \\((15xy − 20y^{2}) ÷ 5y\\). Write the quotient in its simplest form.",
    "options": [
      {
        "text": "\\(3x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(3x − 4\\). Divided \\(20y^{2}\\) by \\(5y\\) and lost the letter \\(y\\). Indeed \\(20y^{2} ÷ 5y = 4y\\), so the second term keeps its \\(y\\).",
        "misconceptionId": "G8-OTHER:d11-A"
      },
      {
        "text": "\\(3xy − 4y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3xy − 4y^{2}\\). Divided only the numbers by \\(5\\) and left the letters alone. Indeed \\((15xy − 20y^{2}) ÷ 5 = 3xy − 4y^{2}\\), which has not been divided by \\(y\\).",
        "misconceptionId": "G8-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(3x + 4y\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 4y\\). Divided both terms correctly but lost the minus sign of the second term. Since \\(20y^{2} ÷ 5y = 4y\\) and the term is subtracted, the result is \\(3x − 4y\\).",
        "misconceptionId": "G8-SIGN:d11-C"
      },
      {
        "text": "\\(3x − 4y\\)",
        "correct": true,
        "feedback": "Correct. \\(15xy − 20y^{2} = 5y(3x − 4y)\\), so \\((15xy − 20y^{2}) ÷ 5y = 3x − 4y\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2 covers cancelling a common factor, and Stage 8 8Ae.03 covers taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d11-A",
        "description": "Chose \\(3x − 4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(20y^{2}\\) by \\(5y\\) and lost the letter \\(y\\).",
        "remediation": "Indeed \\(20y^{2} ÷ 5y = 4y\\), so the second term keeps its \\(y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-B",
        "description": "Chose \\(3xy − 4y^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the numbers by \\(5\\) and left the letters alone.",
        "remediation": "Indeed \\((15xy − 20y^{2}) ÷ 5 = 3xy − 4y^{2}\\), which has not been divided by \\(y\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d11-C",
        "description": "Chose \\(3x + 4y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided both terms correctly but lost the minus sign of the second term.",
        "remediation": "Since \\(20y^{2} ÷ 5y = 4y\\) and the term is subtracted, the result is \\(3x − 4y\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "\\(p\\) is an odd whole number greater than \\(1\\). Which ONE statement about \\(p^{2} − 1\\) must be true for every such \\(p\\)?",
    "options": [
      {
        "text": "It is a multiple of \\(16\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(16\\). Tried \\(p = 7\\) and \\(p = 9\\), which give \\(48\\) and \\(80\\), both multiples of \\(16\\), but \\(p = 3\\) gives \\(3^{2} − 1 = 9 − 1 = 8\\), which is not a multiple of \\(16\\).",
        "misconceptionId": "G8-OTHER:d12-A"
      },
      {
        "text": "It is a multiple of \\(6\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(6\\). Tried \\(p = 5\\) and \\(p = 7\\), which give \\(24\\) and \\(48\\), both multiples of \\(6\\), but \\(p = 3\\) gives \\(3^{2} − 1 = 8\\), which is not a multiple of \\(6\\).",
        "misconceptionId": "G8-OTHER:d12-B"
      },
      {
        "text": "It is a multiple of \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(p^{2} − 1 = (p − 1)(p + 1)\\), the product of the two even numbers either side of the odd number \\(p\\). One of two consecutive even numbers is a multiple of \\(4\\) and the other is even, so the product is a multiple of \\(8\\)."
      },
      {
        "text": "It is a multiple of \\(p\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(p\\). Saw that \\(p^{2}\\) is a multiple of \\(p\\) and ignored the \\(−1\\), but \\(p = 3\\) gives \\(8\\), which is not a multiple of \\(3\\).",
        "misconceptionId": "G8-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d12-A",
        "description": "Chose It is a multiple of \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Tried \\(p = 7\\) and \\(p = 9\\), which give \\(48\\) and \\(80\\), both multiples of \\(16\\), but \\(p = 3\\) gives \\(3^{2} − 1 = 9 − 1 = 8\\), which is not a multiple of \\(16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d12-B",
        "description": "Chose It is a multiple of \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Tried \\(p = 5\\) and \\(p = 7\\), which give \\(24\\) and \\(48\\), both multiples of \\(6\\), but \\(p = 3\\) gives \\(3^{2} − 1 = 8\\), which is not a multiple of \\(6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d12-D",
        "description": "Chose It is a multiple of \\(p\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that \\(p^{2}\\) is a multiple of \\(p\\) and ignored the \\(−1\\), but \\(p = 3\\) gives \\(8\\), which is not a multiple of \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "tier": "T",
    "question": "Find the value of \\(2x^{2} + x\\) when \\(x = −6\\).",
    "options": [
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Dropped the minus sign of the last term and added \\(6\\) to \\(72\\). Since \\(x = −6\\), the last term is \\(−6\\), so \\(72 + (−6) = 66\\).",
        "misconceptionId": "G8-SIGN:d13-A"
      },
      {
        "text": "\\(−78\\)",
        "correct": false,
        "feedback": "Chose \\(−78\\). Squared \\(−6\\) as \\(−36\\), as if the minus sign stayed outside the square. In fact \\((−6) × (−6) = 36\\), so \\(2x^{2} = 72\\) and the value is \\(72 − 6 = 66\\).",
        "misconceptionId": "G8-SIGN:d13-B"
      },
      {
        "text": "\\(66\\)",
        "correct": true,
        "feedback": "Correct. With \\(x = −6\\), \\(x^{2} = (−6) × (−6) = 36\\), so \\(2x^{2}\\) becomes \\(2 × 36 = 72\\), and the value is \\(72 + (−6) = 66\\)."
      },
      {
        "text": "\\(138\\)",
        "correct": false,
        "feedback": "Chose \\(138\\). Squared the \\(2\\) as well, working out \\((2x)^{2} = 144\\) instead of \\(2x^{2}\\). Only \\(x\\) is squared: \\(2 × 36 = 72\\), and \\(72 − 6 = 66\\).",
        "misconceptionId": "G8-WRONGOP:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers substituting negative numbers into expressions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d13-A",
        "description": "Chose \\(78\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign of the last term and added \\(6\\) to \\(72\\).",
        "remediation": "Since \\(x = −6\\), the last term is \\(−6\\), so \\(72 + (−6) = 66\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d13-B",
        "description": "Chose \\(−78\\)",
        "rootCause": "Sign Error (Negative Numbers) — Squared \\(−6\\) as \\(−36\\), as if the minus sign stayed outside the square.",
        "remediation": "In fact \\((−6) × (−6) = 36\\), so \\(2x^{2} = 72\\) and the value is \\(72 − 6 = 66\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d13-D",
        "description": "Chose \\(138\\)",
        "rootCause": "Wrong Operation Substituted — Squared the \\(2\\) as well, working out \\((2x)^{2} = 144\\) instead of \\(2x^{2}\\).",
        "remediation": "Only \\(x\\) is squared: \\(2 × 36 = 72\\), and \\(72 − 6 = 66\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "tier": "C",
    "question": "Which expression equals \\((q + 5)(q − 5) + (q + 2)^{2}\\) for every value of \\(q\\)?",
    "options": [
      {
        "text": "\\(2q^{2} + 4q − 21\\)",
        "correct": true,
        "feedback": "Correct. \\((q + 5)(q − 5) + (q + 2)^{2} = q^{2} − 25 + q^{2} + 4q + 4 = 2q^{2} + 4q − 21\\)."
      },
      {
        "text": "\\(2q^{2} + 4q + 29\\)",
        "correct": false,
        "feedback": "Chose \\(2q^{2} + 4q + 29\\). Read \\((q + 5)(q − 5)\\) as \\(q^{2} + 25\\), a sum of squares, instead of \\(q^{2} − 25\\). The product has no plus: \\((q + 5)(q − 5) = q^{2} − 5q + 5q − 25 = q^{2} − 25\\).",
        "misconceptionId": "G8-WRONGOP:d14-B"
      },
      {
        "text": "\\(2q^{2} − 21\\)",
        "correct": false,
        "feedback": "Chose \\(2q^{2} − 21\\). Left the middle term out of \\((q + 2)^{2}\\), writing \\(q^{2} + 4\\), so the \\(4q\\) went missing. The square keeps it: \\((q + 2)^{2} = q^{2} + 2q + 2q + 4 = q^{2} + 4q + 4\\).",
        "misconceptionId": "G8-MIDDLE:d14-C"
      },
      {
        "text": "\\(4q + 29\\)",
        "correct": false,
        "feedback": "Chose \\(4q + 29\\). Wrote the product as \\(25 − q^{2}\\), with the squares in the wrong order, so the \\(q^{2}\\) terms cancelled. The first bracket starts with \\(q\\), so \\(q^{2}\\) comes first: \\((q + 5)(q − 5) = q^{2} − 25\\).",
        "misconceptionId": "G8-CANCEL:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d14-B",
        "description": "Chose \\(2q^{2} + 4q + 29\\)",
        "rootCause": "Wrong Operation Substituted — Read \\((q + 5)(q − 5)\\) as \\(q^{2} + 25\\), a sum of squares, instead of \\(q^{2} − 25\\).",
        "remediation": "The product has no plus: \\((q + 5)(q − 5) = q^{2} − 5q + 5q − 25 = q^{2} − 25\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d14-C",
        "description": "Chose \\(2q^{2} − 21\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Left the middle term out of \\((q + 2)^{2}\\), writing \\(q^{2} + 4\\), so the \\(4q\\) went missing.",
        "remediation": "The square keeps it: \\((q + 2)^{2} = q^{2} + 2q + 2q + 4 = q^{2} + 4q + 4\\)."
      },
      {
        "misconceptionId": "G8-CANCEL:d14-D",
        "description": "Chose \\(4q + 29\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Wrote the product as \\(25 − q^{2}\\), with the squares in the wrong order, so the \\(q^{2}\\) terms cancelled.",
        "remediation": "The first bracket starts with \\(q\\), so \\(q^{2}\\) comes first: \\((q + 5)(q − 5) = q^{2} − 25\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "tier": "T",
    "question": "A square of side \\(48\\) metres has a strip \\(6\\) metres wide cut off along one whole side. How many square metres are left?",
    "options": [
      {
        "text": "\\(2\\,268\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,268\\). Took the square of the strip's width off the whole square, \\(48^{2} − 6^{2} = 2\\,304 − 36 = 2\\,268\\), as if a \\(6\\) by \\(6\\) piece were cut. The strip is \\(48\\) by \\(6\\), so the area left is \\(48 × 42 = 2\\,016\\).",
        "misconceptionId": "G8-AREA:d15-A"
      },
      {
        "text": "\\(288\\)",
        "correct": false,
        "feedback": "Chose \\(288\\). Found the area of the strip, \\(48 × 6 = 288\\), not the area left. The area left is \\(2\\,304 − 288 = 2\\,016\\).",
        "misconceptionId": "G8-AREA:d15-B"
      },
      {
        "text": "\\(2\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,025\\). Squared the middle number \\(45\\) for the rectangle \\(48\\) by \\(42\\), \\(45^{2} = 2\\,025\\), and forgot the gap of \\(3\\) on each side. The gap takes \\(3^{2} = 9\\) off: \\(2\\,025 − 9 = 2\\,016\\).",
        "misconceptionId": "G8-DEGREE:d15-C"
      },
      {
        "text": "\\(2\\,016\\)",
        "correct": true,
        "feedback": "Correct. The strip leaves a rectangle \\(48\\) metres by \\(42\\) metres, and \\(48 × 42 = (45 + 3)(45 − 3) = 45^{2} − 3^{2} = 2\\,025 − 9 = 2\\,016\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREA:d15-A",
        "description": "Chose \\(2\\,268\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Took the square of the strip's width off the whole square, \\(48^{2} − 6^{2} = 2\\,304 − 36 = 2\\,268\\), as if a \\(6\\) by \\(6\\) piece were cut.",
        "remediation": "The strip is \\(48\\) by \\(6\\), so the area left is \\(48 × 42 = 2\\,016\\)."
      },
      {
        "misconceptionId": "G8-AREA:d15-B",
        "description": "Chose \\(288\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Found the area of the strip, \\(48 × 6 = 288\\), not the area left.",
        "remediation": "The area left is \\(2\\,304 − 288 = 2\\,016\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:d15-C",
        "description": "Chose \\(2\\,025\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Squared the middle number \\(45\\) for the rectangle \\(48\\) by \\(42\\), \\(45^{2} = 2\\,025\\), and forgot the gap of \\(3\\) on each side.",
        "remediation": "The gap takes \\(3^{2} = 9\\) off: \\(2\\,025 − 9 = 2\\,016\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "tier": "H",
    "question": "Which of these is the correct factorisation of \\(6x^{2} − 15x − 4xy + 10y\\)?",
    "options": [
      {
        "text": "\\((2x − 5)(3x + 2y)\\)",
        "correct": false,
        "feedback": "Chose \\((2x − 5)(3x + 2y)\\). Wrote +\\(2y\\) for the second pair \\(−4xy + 10y = −2y(2x − 5)\\), losing its minus sign. Expanding it gives \\((2x − 5)(3x + 2y) = 6x^{2} + 4xy − 15x − 10y\\).",
        "misconceptionId": "G8-SIMULT:d16-A"
      },
      {
        "text": "\\((2x − 5)(3x − 2y)\\)",
        "correct": true,
        "feedback": "Correct. \\(6x^{2} − 15x − 4xy + 10y = 3x(2x − 5) − 2y(2x − 5) = (2x − 5)(3x − 2y)\\). Check by expanding: \\((2x − 5)(3x − 2y) = 6x^{2} − 4xy − 15x + 10y\\), which matches."
      },
      {
        "text": "\\((2x − 5)(3x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((2x − 5)(3x − 2)\\). Dropped the letter \\(y\\) from \\(2y\\) when writing the second bracket. Expanding it gives \\((2x − 5)(3x − 2) = 6x^{2} − 4x − 15x + 10\\).",
        "misconceptionId": "G8-LIKETERMS:d16-C"
      },
      {
        "text": "\\((2x + 5)(3x − 2y)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 5)(3x − 2y)\\). Copied the common bracket with its sign changed to \\(2x + 5\\). Expanding it gives \\((2x + 5)(3x − 2y) = 6x^{2} − 4xy + 15x − 10y\\).",
        "misconceptionId": "G8-SIGN:d16-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding two linear brackets; grouping is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:d16-A",
        "description": "Chose \\((2x − 5)(3x + 2y)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Wrote +\\(2y\\) for the second pair \\(−4xy + 10y = −2y(2x − 5)\\), losing its minus sign.",
        "remediation": "Expanding it gives \\((2x − 5)(3x + 2y) = 6x^{2} + 4xy − 15x − 10y\\)."
      },
      {
        "misconceptionId": "G8-LIKETERMS:d16-C",
        "description": "Chose \\((2x − 5)(3x − 2)\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Dropped the letter \\(y\\) from \\(2y\\) when writing the second bracket.",
        "remediation": "Expanding it gives \\((2x − 5)(3x − 2) = 6x^{2} − 4x − 15x + 10\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d16-D",
        "description": "Chose \\((2x + 5)(3x − 2y)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Copied the common bracket with its sign changed to \\(2x + 5\\).",
        "remediation": "Expanding it gives \\((2x + 5)(3x − 2y) = 6x^{2} − 4xy + 15x − 10y\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "tier": "H",
    "question": "Simplify \\((4p^{2} − 36) ÷ (2p − 6)\\). Write the quotient as a product.",
    "options": [
      {
        "text": "\\(2(p + 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(4p^{2} − 36 = 4(p + 3)(p − 3)\\) and \\(2p − 6 = 2(p − 3)\\), so cancelling the bracket \\(p − 3\\) leaves \\(4(p + 3) ÷ 2 = 2(p + 3)\\)."
      },
      {
        "text": "\\(2(p − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(2(p − 3)\\). Cancelled the wrong bracket and kept \\(p − 3\\), which is the divisor's own bracket. The bracket \\(p − 3\\) cancels, so what remains is \\(2(p + 3)\\).",
        "misconceptionId": "G8-FACTORTHM:d17-B"
      },
      {
        "text": "\\(4(p + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(4(p + 3)\\). Cancelled the bracket \\(p − 3\\) but ignored the \\(2\\) in the divisor. Indeed \\(4(p + 3)(p − 3) ÷ (p − 3) = 4(p + 3)\\), but the \\(4\\) must also be divided by \\(2\\).",
        "misconceptionId": "G8-FACTORTHM:d17-C"
      },
      {
        "text": "\\(p + 3\\)",
        "correct": false,
        "feedback": "Chose \\(p + 3\\). Cancelled the numbers \\(4\\) and \\(2\\) completely instead of dividing \\(4\\) by \\(2\\). Since \\(4 ÷ 2 = 2\\), a factor \\(2\\) must remain in the answer.",
        "misconceptionId": "G8-OPSWAP:d17-D"
      }
    ],
    "backward": "Stage 9 Chapter 2 covers cancelling a common factor; extended here beyond Stage 9 for the identity, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORTHM:d17-B",
        "description": "Chose \\(2(p − 3)\\)",
        "rootCause": "Factor Theorem Not Verified — Cancelled the wrong bracket and kept \\(p − 3\\), which is the divisor's own bracket.",
        "remediation": "The bracket \\(p − 3\\) cancels, so what remains is \\(2(p + 3)\\)."
      },
      {
        "misconceptionId": "G8-FACTORTHM:d17-C",
        "description": "Chose \\(4(p + 3)\\)",
        "rootCause": "Factor Theorem Not Verified — Cancelled the bracket \\(p − 3\\) but ignored the \\(2\\) in the divisor.",
        "remediation": "Indeed \\(4(p + 3)(p − 3) ÷ (p − 3) = 4(p + 3)\\), but the \\(4\\) must also be divided by \\(2\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d17-D",
        "description": "Chose \\(p + 3\\)",
        "rootCause": "Wrong Operation Substituted — Cancelled the numbers \\(4\\) and \\(2\\) completely instead of dividing \\(4\\) by \\(2\\).",
        "remediation": "Since \\(4 ÷ 2 = 2\\), a factor \\(2\\) must remain in the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "For how many integers \\(n\\) can \\(x^{2} + nx + 36\\) be written as \\((x + p)(x + q)\\) with \\(p\\) and \\(q\\) integers, positive or negative?",
    "options": [
      {
        "text": "\\(12\\) integers",
        "correct": false,
        "feedback": "Chose \\(12\\) integers. Counted the pair \\(6 × 6\\) twice, once for each order, giving \\(6\\) pairs of each sign, but \\(6 × 6\\) is a single pair, so each sign gives \\(5\\) values of \\(n\\).",
        "misconceptionId": "G8-SIMULT:d18-A"
      },
      {
        "text": "\\(5\\) integers",
        "correct": false,
        "feedback": "Chose \\(5\\) integers. Counted only the positive pairs \\(1 × 36\\), \\(2 × 18\\), \\(3 × 12\\), \\(4 × 9\\) and \\(6 × 6\\), but negative pairs such as \\((−1)(−36) = 36\\) also work and give negative values of \\(n\\).",
        "misconceptionId": "G8-SIGN:d18-B"
      },
      {
        "text": "\\(10\\) integers",
        "correct": true,
        "feedback": "Correct. The positive pairs \\(1 × 36\\), \\(2 × 18\\), \\(3 × 12\\), \\(4 × 9\\) and \\(6 × 6\\) give \\(n = 37\\), \\(20\\), \\(15\\), \\(13\\) and \\(12\\), and the negative pairs give the same five numbers with a minus sign. That is \\(10\\) integers."
      },
      {
        "text": "\\(18\\) integers",
        "correct": false,
        "feedback": "Chose \\(18\\) integers. Counted every pair in both orders, \\(9\\) ordered pairs of each sign, but \\((x + 1)(x + 36)\\) and \\((x + 36)(x + 1)\\) give the same \\(n\\).",
        "misconceptionId": "G8-SIMULT:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:d18-A",
        "description": "Chose \\(12\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Counted the pair \\(6 × 6\\) twice, once for each order, giving \\(6\\) pairs of each sign, but \\(6 × 6\\) is a single pair, so each sign gives \\(5\\) values of \\(n\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G8-SIGN:d18-B",
        "description": "Chose \\(5\\) integers",
        "rootCause": "Sign Error (Negative Numbers) — Counted only the positive pairs \\(1 × 36\\), \\(2 × 18\\), \\(3 × 12\\), \\(4 × 9\\) and \\(6 × 6\\), but negative pairs such as \\((−1)(−36) = 36\\) also work and give negative values of \\(n\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-SIMULT:d18-D",
        "description": "Chose \\(18\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Counted every pair in both orders, \\(9\\) ordered pairs of each sign, but \\((x + 1)(x + 36)\\) and \\((x + 36)(x + 1)\\) give the same \\(n\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "tier": "H",
    "question": "Expand and collect \\(2y(y^{2} − 4y + 3) − y(y^{2} − 5y − 1) + 3y(y − 2)\\).",
    "options": [
      {
        "text": "\\(y^{3} − y\\)",
        "correct": false,
        "feedback": "Chose \\(y^{3} − y\\). Lost the sign in \\(−y × (−1)\\), taking it as \\(−y\\). A negative times a negative is positive, so \\(−y × (−1)\\) = +\\(y\\), the \\(y\\) terms are \\(6y + y − 6y = y\\), and the sum is \\(y^{3} + y\\).",
        "misconceptionId": "G8-SIGN:d19-A"
      },
      {
        "text": "\\(y^{3} + 7y − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y^{3} + 7y − 2\\). Multiplied \\(3y\\) into the first term of its bracket only and copied \\(−2\\). In fact \\(3y(y − 2) = 3y^{2} − 6y\\), so the \\(y^{2}\\) terms cancel, the \\(y\\) terms give \\(6y + y − 6y = y\\), and the sum is \\(y^{3} + y\\).",
        "misconceptionId": "G8-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(y^{3} − 10y^{2} + y\\)",
        "correct": false,
        "feedback": "Chose \\(y^{3} − 10y^{2} + y\\). Wrote \\(−y × (−5y)\\) as \\(−5y^{2}\\) instead of +\\(5y^{2}\\). A negative times a negative is positive, so the \\(y^{2}\\) terms are \\(−8y^{2} + 5y^{2} + 3y^{2} = 0\\) and the sum is \\(y^{3} + y\\).",
        "misconceptionId": "G8-WRONGOP:d19-C"
      },
      {
        "text": "\\(y^{3} + y\\)",
        "correct": true,
        "feedback": "Correct. \\(2y(y^{2} − 4y + 3) = 2y^{3} − 8y^{2} + 6y\\), \\(−y(y^{2} − 5y − 1) = −y^{3} + 5y^{2} + y\\) and \\(3y(y − 2) = 3y^{2} − 6y\\). The \\(y^{2}\\) terms give \\(−8y^{2} + 5y^{2} + 3y^{2} = 0\\), so the sum is \\(y^{3} + y\\)."
      }
    ],
    "backward": "Stage 8 8Ae.03, expanding with a single term, and Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d19-A",
        "description": "Chose \\(y^{3} − y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the sign in \\(−y × (−1)\\), taking it as \\(−y\\).",
        "remediation": "A negative times a negative is positive, so \\(−y × (−1)\\) = +\\(y\\), the \\(y\\) terms are \\(6y + y − 6y = y\\), and the sum is \\(y^{3} + y\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-B",
        "description": "Chose \\(y^{3} + 7y − 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3y\\) into the first term of its bracket only and copied \\(−2\\).",
        "remediation": "In fact \\(3y(y − 2) = 3y^{2} − 6y\\), so the \\(y^{2}\\) terms cancel, the \\(y\\) terms give \\(6y + y − 6y = y\\), and the sum is \\(y^{3} + y\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d19-C",
        "description": "Chose \\(y^{3} − 10y^{2} + y\\)",
        "rootCause": "Wrong Operation Substituted — Wrote \\(−y × (−5y)\\) as \\(−5y^{2}\\) instead of +\\(5y^{2}\\).",
        "remediation": "A negative times a negative is positive, so the \\(y^{2}\\) terms are \\(−8y^{2} + 5y^{2} + 3y^{2} = 0\\) and the sum is \\(y^{3} + y\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "tier": "H",
    "question": "Which ONE equation is an identity, true for every value of \\(p\\) and \\(q\\)?",
    "options": [
      {
        "text": "\\((p + q)^{2} − (p − q)^{2} = 2pq\\)",
        "correct": false,
        "feedback": "Chose \\((p + q)^{2} − (p − q)^{2} = 2pq\\). Counted the middle products once, so the sides agree only when \\(pq = 0\\). At \\(p = 1\\) and \\(q = 1\\), \\((1 + 1)^{2} − (1 − 1)^{2} = 4\\) but \\(2 × 1 × 1 = 2\\).",
        "misconceptionId": "G8-COUNT:d20-A"
      },
      {
        "text": "\\((p + q)^{2} − (p − q)^{2} = 4pq\\)",
        "correct": true,
        "feedback": "Correct. \\((p + q)^{2} − (p − q)^{2} = (p^{2} + 2pq + q^{2}) − (p^{2} − 2pq + q^{2}) = 4pq\\), so it holds for every \\(p\\) and \\(q\\)."
      },
      {
        "text": "\\((p + q)(p − q) = p^{2} + q^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((p + q)(p − q) = p^{2} + q^{2}\\). Read the sum times the difference as a sum of squares. At \\(p = 0\\) and \\(q = 1\\), \\((0 + 1)(0 − 1) = −1\\) but \\(0^{2} + 1^{2} = 1\\).",
        "misconceptionId": "G8-WRONGOP:d20-C"
      },
      {
        "text": "\\((p + q)^{2} + (p − q)^{2} = 4pq\\)",
        "correct": false,
        "feedback": "Chose \\((p + q)^{2} + (p − q)^{2} = 4pq\\). Added the squares, but then the middle terms cancel and leave \\(2p^{2} + 2q^{2}\\). At \\(p = 1\\) and \\(q = 0\\), \\((1 + 0)^{2} + (1 − 0)^{2} = 2\\) but \\(4 × 1 × 0 = 0\\).",
        "misconceptionId": "G8-MIDDLE:d20-D"
      }
    ],
    "backward": "Stage 9 Chapter 4, solving a linear equation, so that an equation is true for some values; extended here beyond Stage 9 for identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d20-A",
        "description": "Chose \\((p + q)^{2} − (p − q)^{2} = 2pq\\)",
        "rootCause": "Counting Off-By-One — Counted the middle products once, so the sides agree only when \\(pq = 0\\).",
        "remediation": "At \\(p = 1\\) and \\(q = 1\\), \\((1 + 1)^{2} − (1 − 1)^{2} = 4\\) but \\(2 × 1 × 1 = 2\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d20-C",
        "description": "Chose \\((p + q)(p − q) = p^{2} + q^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Read the sum times the difference as a sum of squares.",
        "remediation": "At \\(p = 0\\) and \\(q = 1\\), \\((0 + 1)(0 − 1) = −1\\) but \\(0^{2} + 1^{2} = 1\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d20-D",
        "description": "Chose \\((p + q)^{2} + (p − q)^{2} = 4pq\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Added the squares, but then the middle terms cancel and leave \\(2p^{2} + 2q^{2}\\).",
        "remediation": "At \\(p = 1\\) and \\(q = 0\\), \\((1 + 0)^{2} + (1 − 0)^{2} = 2\\) but \\(4 × 1 × 0 = 0\\)."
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
    "question": "Find the value of \\(−y^{2} − 8y\\) when \\(y = −6\\).",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Took the square of \\(−y\\), which is +\\(36\\), so the minus sign in front of \\(y^{2}\\) was lost. The square is \\(y^{2} = 36\\) first and the minus sign applies after it: \\(−y^{2} = −36\\), and \\(−36 + 48 = 12\\).",
        "misconceptionId": "G8-SIGN:r1-A"
      },
      {
        "text": "\\(−84\\)",
        "correct": false,
        "feedback": "Chose \\(−84\\). Worked out \\(−8y\\) as \\(−8 × 6 = −48\\), dropping the minus sign of \\(y = −6\\). In fact \\(−8 × (−6) = 48\\), so the value is \\(−36 + 48 = 12\\).",
        "misconceptionId": "G8-SIGN:r1-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. With \\(y = −6\\), \\(y^{2} = (−6) × (−6) = 36\\), so \\(−y^{2} = −36\\) and \\(−8y\\) becomes \\(−8 × (−6) = 48\\), and the value is \\(−36 + 48 = 12\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Read \\(y^{2}\\) as \\(2y\\), which gives \\(−(2 × (−6)) = 12\\), and then added \\(48\\). But \\(y^{2}\\) means \\(y × y = 36\\), so \\(−y^{2} = −36\\) and \\(−36 + 48 = 12\\).",
        "misconceptionId": "G8-NOTATION:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value of an expression at a negative number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r1-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the square of \\(−y\\), which is +\\(36\\), so the minus sign in front of \\(y^{2}\\) was lost.",
        "remediation": "The square is \\(y^{2} = 36\\) first and the minus sign applies after it: \\(−y^{2} = −36\\), and \\(−36 + 48 = 12\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r1-B",
        "description": "Chose \\(−84\\)",
        "rootCause": "Sign Error (Negative Numbers) — Worked out \\(−8y\\) as \\(−8 × 6 = −48\\), dropping the minus sign of \\(y = −6\\).",
        "remediation": "In fact \\(−8 × (−6) = 48\\), so the value is \\(−36 + 48 = 12\\)."
      },
      {
        "misconceptionId": "G8-NOTATION:r1-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(y^{2}\\) as \\(2y\\), which gives \\(−(2 × (−6)) = 12\\), and then added \\(48\\).",
        "remediation": "But \\(y^{2}\\) means \\(y × y = 36\\), so \\(−y^{2} = −36\\) and \\(−36 + 48 = 12\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square floor of side \\(1\\,200\\) tiles is made into a square floor of side \\(1\\,201\\) tiles by adding a row and a column. Which calculation gives how many tiles were added, without working out either square?",
    "options": [
      {
        "text": "\\(1\\,201 − 1\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,201 − 1\\,200\\). Subtracted the two side lengths, \\(1\\,201 − 1\\,200 = 1\\), and treated that as the number of tiles added. The sum matters too: \\((1\\,201 + 1\\,200)(1\\,201 − 1\\,200) = 2\\,401 × 1 = 2\\,401\\).",
        "misconceptionId": "G8-OTHER:r2-A"
      },
      {
        "text": "\\(1\\,201^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,201^{2}\\). Counted every tile on the new floor instead of only the tiles added. The tiles added are the new floor less the old one: \\(1\\,201^{2} − 1\\,200^{2} = 2\\,401 × 1 = 2\\,401\\).",
        "misconceptionId": "G8-COUNT:r2-B"
      },
      {
        "text": "\\(1\\,200^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,200^{2}\\). Counted the tiles of the old floor rather than the tiles added. The tiles added number \\(1\\,201^{2} − 1\\,200^{2} = 2\\,401 × 1 = 2\\,401\\).",
        "misconceptionId": "G8-WRONGQ:r2-C"
      },
      {
        "text": "\\(1\\,201 + 1\\,200\\)",
        "correct": true,
        "feedback": "Correct. The tiles added are \\(1\\,201^{2} − 1\\,200^{2} = (1\\,201 + 1\\,200)(1\\,201 − 1\\,200) = (1\\,201 + 1\\,200) × 1\\), so the number is \\(1\\,201 + 1\\,200 = 2\\,401\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a calculation with a difference of two squares when the two numbers differ by one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r2-A",
        "description": "Chose \\(1\\,201 − 1\\,200\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the two side lengths, \\(1\\,201 − 1\\,200 = 1\\), and treated that as the number of tiles added.",
        "remediation": "The sum matters too: \\((1\\,201 + 1\\,200)(1\\,201 − 1\\,200) = 2\\,401 × 1 = 2\\,401\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r2-B",
        "description": "Chose \\(1\\,201^{2}\\)",
        "rootCause": "Counting Off-By-One — Counted every tile on the new floor instead of only the tiles added.",
        "remediation": "The tiles added are the new floor less the old one: \\(1\\,201^{2} − 1\\,200^{2} = 2\\,401 × 1 = 2\\,401\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:r2-C",
        "description": "Chose \\(1\\,200^{2}\\)",
        "rootCause": "Wrong Value Reported — Counted the tiles of the old floor rather than the tiles added.",
        "remediation": "The tiles added number \\(1\\,201^{2} − 1\\,200^{2} = 2\\,401 × 1 = 2\\,401\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A rectangle has perimeter \\(52\\) and area \\(160\\). What is the sum of the squares of its two side lengths?",
    "options": [
      {
        "text": "\\(356\\)",
        "correct": true,
        "feedback": "Correct. Half the perimeter gives \\(p + q = 26\\) for the sides \\(p\\) and \\(q\\), and the area gives \\(pq = 160\\). Then \\(p^{2} + q^{2} = (p + q)^{2} − 2pq\\), so the sum of the squares is \\(26^{2} − 2 × 160 = 676 − 320 = 356\\)."
      },
      {
        "text": "\\(2\\,384\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,384\\). Took the perimeter \\(52\\) as \\(p + q\\), \\(52^{2} − 2 × 160 = 2\\,704 − 320 = 2\\,384\\). The perimeter is twice \\(p + q\\), so \\(p + q = 26\\) and the sum of the squares is \\(676 − 320 = 356\\).",
        "misconceptionId": "G8-PERIMEXPR:r3-B"
      },
      {
        "text": "\\(516\\)",
        "correct": false,
        "feedback": "Chose \\(516\\). Took \\(pq\\) away once instead of \\(2pq\\), \\(676 − 160 = 516\\). The cross term is \\(2 × 160 = 320\\), so \\(676 − 320 = 356\\).",
        "misconceptionId": "G8-WRONGOP:r3-C"
      },
      {
        "text": "\\(996\\)",
        "correct": false,
        "feedback": "Chose \\(996\\). Added \\(2pq\\) instead of subtracting it, \\(676 + 320 = 996\\). The square of the sum contains \\(2pq\\), so it is taken away: \\(676 − 320 = 356\\).",
        "misconceptionId": "G8-OPSWAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(p^{2} + q^{2}\\) from a sum and a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:r3-B",
        "description": "Chose \\(2\\,384\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the perimeter \\(52\\) as \\(p + q\\), \\(52^{2} − 2 × 160 = 2\\,704 − 320 = 2\\,384\\).",
        "remediation": "The perimeter is twice \\(p + q\\), so \\(p + q = 26\\) and the sum of the squares is \\(676 − 320 = 356\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r3-C",
        "description": "Chose \\(516\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(pq\\) away once instead of \\(2pq\\), \\(676 − 160 = 516\\).",
        "remediation": "The cross term is \\(2 × 160 = 320\\), so \\(676 − 320 = 356\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r3-D",
        "description": "Chose \\(996\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2pq\\) instead of subtracting it, \\(676 + 320 = 996\\).",
        "remediation": "The square of the sum contains \\(2pq\\), so it is taken away: \\(676 − 320 = 356\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square tablecloth of side \\(70\\) centimetres is trimmed by \\(4\\) centimetres along one whole edge. How many square centimetres of cloth are left?",
    "options": [
      {
        "text": "\\(4\\,896\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,896\\). Took the width of the trim off the area of the whole square, \\(70^{2} − 4 = 4\\,900 − 4 = 4\\,896\\), as if the strip were \\(4\\) square centimetres. The trim is \\(70\\) long, so it removes \\(4 × 70 = 280\\) and \\(4\\,900 − 280 = 4\\,620\\).",
        "misconceptionId": "G8-AREA:r4-A"
      },
      {
        "text": "\\(4\\,620\\)",
        "correct": true,
        "feedback": "Correct. The trim leaves a rectangle \\(70\\) centimetres by \\(66\\) centimetres, and \\(70 × 66 = (68 + 2)(68 − 2) = 68^{2} − 2^{2} = 4\\,624 − 4 = 4\\,620\\)."
      },
      {
        "text": "\\(4\\,356\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,356\\). Squared the shorter side of the rectangle, \\(66^{2} = 4\\,356\\), as if the trimmed cloth were still a square. The cloth is \\(70\\) by \\(66\\), so its area is \\(70 × 66 = 4\\,620\\).",
        "misconceptionId": "G8-AREA:r4-C"
      },
      {
        "text": "\\(4\\,340\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,340\\). Trimmed \\(4\\) centimetres from two opposite edges, so the cloth became \\(70\\) by \\(62\\) and \\(70 × 62 = 4\\,340\\). Only one edge is trimmed, so the cloth is \\(70\\) by \\(66\\) and \\(70 × 66 = 4\\,620\\).",
        "misconceptionId": "G8-WRONGOP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a square with a strip cut off, found as a difference of two squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREA:r4-A",
        "description": "Chose \\(4\\,896\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Took the width of the trim off the area of the whole square, \\(70^{2} − 4 = 4\\,900 − 4 = 4\\,896\\), as if the strip were \\(4\\) square centimetres.",
        "remediation": "The trim is \\(70\\) long, so it removes \\(4 × 70 = 280\\) and \\(4\\,900 − 280 = 4\\,620\\)."
      },
      {
        "misconceptionId": "G8-AREA:r4-C",
        "description": "Chose \\(4\\,356\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Squared the shorter side of the rectangle, \\(66^{2} = 4\\,356\\), as if the trimmed cloth were still a square.",
        "remediation": "The cloth is \\(70\\) by \\(66\\), so its area is \\(70 × 66 = 4\\,620\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r4-D",
        "description": "Chose \\(4\\,340\\)",
        "rootCause": "Wrong Operation Substituted — Trimmed \\(4\\) centimetres from two opposite edges, so the cloth became \\(70\\) by \\(62\\) and \\(70 × 62 = 4\\,340\\).",
        "remediation": "Only one edge is trimmed, so the cloth is \\(70\\) by \\(66\\) and \\(70 × 66 = 4\\,620\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Each equation compares the squares of \\(p + 2q\\) and \\(p − 2q\\). Which ONE equation is true for every value of \\(p\\) and \\(q\\)?",
    "options": [
      {
        "text": "\\((p + 2q)^{2} − (p − 2q)^{2} = 4pq\\)",
        "correct": false,
        "feedback": "Chose \\((p + 2q)^{2} − (p − 2q)^{2} = 4pq\\). Counted each middle product \\(p × 2q\\) once, \\(2pq\\), instead of twice. Each square has \\(2 × p × 2q = 4pq\\), and \\(4pq − (−4pq) = 8pq\\). For \\(p = 1\\) and \\(q = 1\\): \\((1 + 2)^{2} − (1 − 2)^{2} = 8\\) but \\(4 × 1 × 1 = 4\\).",
        "misconceptionId": "G8-COUNT:r5-A"
      },
      {
        "text": "\\((p − 2q)^{2} − (p + 2q)^{2} = 8pq\\)",
        "correct": false,
        "feedback": "Chose \\((p − 2q)^{2} − (p + 2q)^{2} = 8pq\\). Took the second square minus the first instead of the first minus the second, so the sign is reversed and the result is \\(−8pq\\). For \\(p = 1\\) and \\(q = 1\\): \\((1 − 2)^{2} − (1 + 2)^{2} = −8\\) but \\(8 × 1 × 1 = 8\\).",
        "misconceptionId": "G8-REVERSE:r5-B"
      },
      {
        "text": "\\((p + 2q)^{2} − (p − 2q)^{2} = 0\\)",
        "correct": false,
        "feedback": "Chose \\((p + 2q)^{2} − (p − 2q)^{2} = 0\\). Gave the middle term of \\((p − 2q)^{2}\\) a plus sign, so both squares looked alike and cancelled. The second square has \\(−4pq\\), so nothing cancels. For \\(p = 1\\) and \\(q = 1\\): \\((1 + 2)^{2} − (1 − 2)^{2} = 8\\), which is not \\(0\\).",
        "misconceptionId": "G8-MIDDLE:r5-C"
      },
      {
        "text": "\\((p + 2q)^{2} − (p − 2q)^{2} = 8pq\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 2q)^{2} − (p − 2q)^{2} = (p^{2} + 4pq + 4q^{2}) − (p^{2} − 4pq + 4q^{2}) = 8pq\\), so it holds for every \\(p\\) and \\(q\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which equation is true for every value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r5-A",
        "description": "Chose \\((p + 2q)^{2} − (p − 2q)^{2} = 4pq\\)",
        "rootCause": "Counting Off-By-One — Counted each middle product \\(p × 2q\\) once, \\(2pq\\), instead of twice.",
        "remediation": "Each square has \\(2 × p × 2q = 4pq\\), and \\(4pq − (−4pq) = 8pq\\). For \\(p = 1\\) and \\(q = 1\\): \\((1 + 2)^{2} − (1 − 2)^{2} = 8\\) but \\(4 × 1 × 1 = 4\\)."
      },
      {
        "misconceptionId": "G8-REVERSE:r5-B",
        "description": "Chose \\((p − 2q)^{2} − (p + 2q)^{2} = 8pq\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Took the second square minus the first instead of the first minus the second, so the sign is reversed and the result is \\(−8pq\\).",
        "remediation": "For \\(p = 1\\) and \\(q = 1\\): \\((1 − 2)^{2} − (1 + 2)^{2} = −8\\) but \\(8 × 1 × 1 = 8\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:r5-C",
        "description": "Chose \\((p + 2q)^{2} − (p − 2q)^{2} = 0\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term of \\((p − 2q)^{2}\\) a plus sign, so both squares looked alike and cancelled.",
        "remediation": "The second square has \\(−4pq\\), so nothing cancels. For \\(p = 1\\) and \\(q = 1\\): \\((1 + 2)^{2} − (1 − 2)^{2} = 8\\), which is not \\(0\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Which of these is the correct factorisation of \\(6xy + 9x + 6y + 9\\)?",
    "options": [
      {
        "text": "\\(3(x + 1)(y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(3(x + 1)(y + 3)\\). Took out \\(3\\) but then wrote \\(y\\) in place of \\(2y\\), dividing \\(6y\\) by \\(6\\) instead of by \\(3\\). Expanding it gives \\(3(x + 1)(y + 3) = 3xy + 9x + 3y + 9\\).",
        "misconceptionId": "G8-WRONGOP:r6-A"
      },
      {
        "text": "\\(3(x + 1)(2y + 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(6xy + 9x + 6y + 9 = 3(2xy + 3x + 2y + 3) = 3(x(2y + 3) + (2y + 3)) = 3(x + 1)(2y + 3)\\). Check by expanding: \\(3(x + 1)(2y + 3) = 6xy + 9x + 6y + 9\\)."
      },
      {
        "text": "\\(3(x + 3)(2y + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(3(x + 3)(2y + 1)\\). Paired the constants with the wrong letters in the two brackets. Expanding it gives \\(3(x + 3)(2y + 1) = 6xy + 3x + 18y + 9\\).",
        "misconceptionId": "G8-OTHER:r6-C"
      },
      {
        "text": "\\((x + 1)(2y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 1)(2y + 3)\\). Grouped the inside correctly but left out the \\(3\\) taken out at the start, so only a third of the expression remains. Expanding it gives \\((x + 1)(2y + 3) = 2xy + 3x + 2y + 3\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a factorisation by expanding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r6-A",
        "description": "Chose \\(3(x + 1)(y + 3)\\)",
        "rootCause": "Wrong Operation Substituted — Took out \\(3\\) but then wrote \\(y\\) in place of \\(2y\\), dividing \\(6y\\) by \\(6\\) instead of by \\(3\\).",
        "remediation": "Expanding it gives \\(3(x + 1)(y + 3) = 3xy + 9x + 3y + 9\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r6-C",
        "description": "Chose \\(3(x + 3)(2y + 1)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Paired the constants with the wrong letters in the two brackets.",
        "remediation": "Expanding it gives \\(3(x + 3)(2y + 1) = 6xy + 3x + 18y + 9\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-D",
        "description": "Chose \\((x + 1)(2y + 3)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Grouped the inside correctly but left out the \\(3\\) taken out at the start, so only a third of the expression remains.",
        "remediation": "Expanding it gives \\((x + 1)(2y + 3) = 2xy + 3x + 2y + 3\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "The product ☐ × \\((3y + 6)\\) equals \\(9y^{2} − 36\\) for every \\(y\\). Which expression is ☐?",
    "options": [
      {
        "text": "\\(3(y − 2)\\)",
        "correct": true,
        "feedback": "Correct. \\(9y^{2} − 36 = 9(y^{2} − 4) = 9(y + 2)(y − 2)\\) and \\(3y + 6 = 3(y + 2)\\), so cancelling the bracket \\(y + 2\\) leaves \\(9(y − 2) ÷ 3 = 3(y − 2)\\) as the missing factor."
      },
      {
        "text": "\\(3(y − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(3(y − 6)\\). Found \\(3y − 6\\) and then took out \\(3\\) without dividing the \\(6\\). Indeed \\(3(y − 6) = 3y − 18\\), so it does not multiply with \\(3y + 6\\) to give \\(9y^{2} − 36\\).",
        "misconceptionId": "G8-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(3(y + 2)\\)",
        "correct": false,
        "feedback": "Chose \\(3(y + 2)\\). Repeated the factor already given, since \\(3(y + 2) = 3y + 6\\). Then \\(3y + 6\\) times itself is \\(9y^{2} + 36y + 36\\), which is not \\(9y^{2} − 36\\).",
        "misconceptionId": "G8-WRONGOP:r7-C"
      },
      {
        "text": "\\(3y − 36\\)",
        "correct": false,
        "feedback": "Chose \\(3y − 36\\). Divided only \\(9y^{2}\\) by \\(3y\\) and left the \\(−36\\) untouched. Indeed \\(9y^{2} ÷ 3y = 3y\\), but the whole of \\(9y^{2} − 36\\) must be divided.",
        "misconceptionId": "G8-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing an expression by an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r7-B",
        "description": "Chose \\(3(y − 6)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(3y − 6\\) and then took out \\(3\\) without dividing the \\(6\\).",
        "remediation": "Indeed \\(3(y − 6) = 3y − 18\\), so it does not multiply with \\(3y + 6\\) to give \\(9y^{2} − 36\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r7-C",
        "description": "Chose \\(3(y + 2)\\)",
        "rootCause": "Wrong Operation Substituted — Repeated the factor already given, since \\(3(y + 2) = 3y + 6\\).",
        "remediation": "Then \\(3y + 6\\) times itself is \\(9y^{2} + 36y + 36\\), which is not \\(9y^{2} − 36\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-D",
        "description": "Chose \\(3y − 36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only \\(9y^{2}\\) by \\(3y\\) and left the \\(−36\\) untouched.",
        "remediation": "Indeed \\(9y^{2} ÷ 3y = 3y\\), but the whole of \\(9y^{2} − 36\\) must be divided."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A learner factorises \\(x^{2} − 10x + 25 − y^{2}\\) using identities. Which line contains the first mistake? Line \\(1\\): \\(x^{2} − 10x + 25 − y^{2} = (x − 5)^{2} − y^{2}\\) Line \\(2\\): = \\((x + 5)^{2} − y^{2}\\) Line \\(3\\): = \\((x + 5 − y)(x + 5 + y)\\) Line \\(4\\): = \\((x − y + 5)(x + y + 5)\\)",
    "options": [
      {
        "text": "Line \\(1\\) \\((x^{2} − 10x + 25 − y^{2} = (x − 5)^{2} − y^{2})\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((x^{2} − 10x + 25 − y^{2} = (x − 5)^{2} − y^{2})\\). Doubted the minus sign in the bracket, but \\((x − 5)^{2} = x^{2} − 10x + 25\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-SIGN:r8-A"
      },
      {
        "text": "Line \\(3\\) (= \\((x + 5 − y)(x + 5 + y)\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\((x + 5 − y)(x + 5 + y)\\)). Doubted splitting a difference of two squares when one square holds a bracket, but \\((x + 5)^{2} − y^{2} = (x + 5 − y)(x + 5 + y)\\), so Line \\(3\\) follows from Line \\(2\\).",
        "misconceptionId": "G8-IDENTITY:r8-B"
      },
      {
        "text": "Line \\(2\\) (= \\((x + 5)^{2} − y^{2}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right, since \\((x − 5)^{2} = x^{2} − 10x + 25\\). Line \\(2\\) changed \\((x − 5)^{2}\\) to \\((x + 5)^{2}\\), but \\((x + 5)^{2} = x^{2} + 10x + 25\\), which has the wrong middle sign."
      },
      {
        "text": "Line \\(4\\) (= \\((x − y + 5)(x + y + 5)\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\((x − y + 5)(x + y + 5)\\)). Doubted the new order of the terms, but \\((x + 5 − y)(x + 5 + y) = (x − y + 5)(x + y + 5)\\), because the order of terms does not change a sum.",
        "misconceptionId": "G8-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a number calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r8-A",
        "description": "Chose Line \\(1\\) \\((x^{2} − 10x + 25 − y^{2} = (x − 5)^{2} − y^{2})\\)",
        "rootCause": "Sign Error (Negative Numbers) — Doubted the minus sign in the bracket, but \\((x − 5)^{2} = x^{2} − 10x + 25\\), so Line \\(1\\) is correct.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-IDENTITY:r8-B",
        "description": "Chose Line \\(3\\) (= \\((x + 5 − y)(x + 5 + y)\\))",
        "rootCause": "Algebraic Identity Misapplied — Doubted splitting a difference of two squares when one square holds a bracket, but \\((x + 5)^{2} − y^{2} = (x + 5 − y)(x + 5 + y)\\), so Line \\(3\\) follows from Line \\(2\\).",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G8-OTHER:r8-D",
        "description": "Chose Line \\(4\\) (= \\((x − y + 5)(x + y + 5)\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the new order of the terms, but \\((x + 5 − y)(x + 5 + y) = (x − y + 5)(x + y + 5)\\), because the order of terms does not change a sum.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(n\\) is an odd whole number, and the next odd number is \\(n + 2\\). Which ONE statement about the sum of their squares must be true for every such \\(n\\)?",
    "options": [
      {
        "text": "It is a perfect square",
        "correct": false,
        "feedback": "Chose It is a perfect square. Treated the sum of two squares as a square, as happens for some right-angled triangles, but \\(n = 1\\) gives \\(1 + 9 = 10\\), and \\(10\\) is not a square.",
        "misconceptionId": "G8-PERIMEXPR:r9-A"
      },
      {
        "text": "It is twice an odd number",
        "correct": true,
        "feedback": "Correct. The sum is \\(n^{2} + (n + 2)^{2} = n^{2} + n^{2} + 4n + 4 = 2n^{2} + 4n + 4 = 2(n^{2} + 2n + 2)\\). For odd \\(n\\), \\(n^{2}\\) is odd while \\(2n\\) and \\(2\\) are even, so \\(n^{2} + 2n + 2\\) is odd, and the sum is twice an odd number."
      },
      {
        "text": "It is an odd number",
        "correct": false,
        "feedback": "Chose It is an odd number. Took the sum of two odd squares to be odd, but \\(n = 3\\) gives \\(9 + 25 = 34\\), which is even, because two odd numbers add to an even number.",
        "misconceptionId": "G8-OTHER:r9-C"
      },
      {
        "text": "It equals \\((2n + 2)^{2}\\)",
        "correct": false,
        "feedback": "Chose It equals \\((2n + 2)^{2}\\). Added the two numbers \\(n\\) and \\(n + 2\\) first and then squared that total, but \\(n = 1\\) gives \\(1 + 9 = 10\\), while \\((2 + 2)^{2} = 16\\).",
        "misconceptionId": "G8-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for settling a claim by an identity.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:r9-A",
        "description": "Chose It is a perfect square",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Treated the sum of two squares as a square, as happens for some right-angled triangles, but \\(n = 1\\) gives \\(1 + 9 = 10\\), and \\(10\\) is not a square.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G8-OTHER:r9-C",
        "description": "Chose It is an odd number",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the sum of two odd squares to be odd, but \\(n = 3\\) gives \\(9 + 25 = 34\\), which is even, because two odd numbers add to an even number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r9-D",
        "description": "Chose It equals \\((2n + 2)^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two numbers \\(n\\) and \\(n + 2\\) first and then squared that total, but \\(n = 1\\) gives \\(1 + 9 = 10\\), while \\((2 + 2)^{2} = 16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Each whole number \\(n\\) from \\(−15\\) to \\(15\\) is tried in \\(x^{2} + nx + 24\\), to see whether it can be written as \\((x + p)(x + q)\\) with \\(p\\) and \\(q\\) integers, positive or negative. In how many cases can it?",
    "options": [
      {
        "text": "\\(31\\) cases",
        "correct": false,
        "feedback": "Chose \\(31\\) cases. Counted every whole number from \\(−15\\) to \\(15\\) as a case without testing any of them, but \\(x^{2} + nx + 24\\) factorises only when \\(n\\) is the sum of two integers with product \\(24\\).",
        "misconceptionId": "G8-NUMSET:r10-A"
      },
      {
        "text": "\\(3\\) cases",
        "correct": false,
        "feedback": "Chose \\(3\\) cases. Listed only the positive pairs \\(2 × 12\\), \\(3 × 8\\) and \\(4 × 6\\) inside the range, but negative pairs also multiply to \\(24\\), as \\((−2)(−12) = 24\\), and they give the negative values of \\(n\\).",
        "misconceptionId": "G8-SIGN:r10-B"
      },
      {
        "text": "\\(6\\) cases",
        "correct": true,
        "feedback": "Correct. Integers \\(p\\) and \\(q\\) with product \\(24\\) are \\(1 × 24\\), \\(2 × 12\\), \\(3 × 8\\) and \\(4 × 6\\), and the same pairs with both numbers negative, so \\(p + q\\) gives \\(n\\) as \\(25\\), \\(14\\), \\(11\\) and \\(10\\), and as \\(−25\\), \\(−14\\), \\(−11\\) and \\(−10\\). Inside the range from \\(−15\\) to \\(15\\) these leave \\(14\\), \\(11\\), \\(10\\), \\(−14\\), \\(−11\\) and \\(−10\\), so \\(6\\) cases."
      },
      {
        "text": "\\(8\\) cases",
        "correct": false,
        "feedback": "Chose \\(8\\) cases. Counted all four factor pairs of \\(24\\) in each sign and did not apply the limit, but \\(1 × 24\\) gives \\(n = 25\\) and \\((−1)(−24)\\) gives \\(n = −25\\), both outside the range from \\(−15\\) to \\(15\\).",
        "misconceptionId": "G8-SIGN:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting factor pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NUMSET:r10-A",
        "description": "Chose \\(31\\) cases",
        "rootCause": "Number Set Classification Confused — Counted every whole number from \\(−15\\) to \\(15\\) as a case without testing any of them, but \\(x^{2} + nx + 24\\) factorises only when \\(n\\) is the sum of two integers with product \\(24\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G8-SIGN:r10-B",
        "description": "Chose \\(3\\) cases",
        "rootCause": "Sign Error (Negative Numbers) — Listed only the positive pairs \\(2 × 12\\), \\(3 × 8\\) and \\(4 × 6\\) inside the range, but negative pairs also multiply to \\(24\\), as \\((−2)(−12) = 24\\), and they give the negative values of \\(n\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-SIGN:r10-D",
        "description": "Chose \\(8\\) cases",
        "rootCause": "Sign Error (Negative Numbers) — Counted all four factor pairs of \\(24\\) in each sign and did not apply the limit, but \\(1 × 24\\) gives \\(n = 25\\) and \\((−1)(−24)\\) gives \\(n = −25\\), both outside the range from \\(−15\\) to \\(15\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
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
  title: "Identities and Factorisation — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every identities and factorisation cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet finding the first mistake in a worked expansion or factorisation; and deciding whether an equation or claim is true for every value. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. ≡ means identically equal: true for every value of the letters. Powers are written with ² and ³. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 10,201. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
