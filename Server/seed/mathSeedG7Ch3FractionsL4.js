// Fractions — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-fractions-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch3FractionsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-3-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Equivalent fractions, mixed numbers and rational numbers",
  "C2": "Comparing and ordering fractions",
  "C3": "Recurring decimals and fractions",
  "C4": "Adding and subtracting fractions and mixed numbers",
  "C5": "Multiplying fractions",
  "C6": "Dividing fractions, laws and order"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "tier": "C",
    "question": "Which is \\(−\\frac{43}{8}\\) as a mixed number?",
    "options": [
      {
        "text": "\\(−5\\) \\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(43 ÷ 8 = 5\\) remainder \\(3\\), so the whole part is \\(5\\) and the fraction \\(\\frac{3}{8}\\), with the minus sign: \\(−5\\) \\(\\frac{3}{8}\\)."
      },
      {
        "text": "\\(5\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{8}\\). Divided \\(43\\) by \\(8\\) to get \\(5\\) remainder \\(3\\) correctly but dropped the minus sign. The number is negative: \\(−5\\) \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-MIXED:w1-B"
      },
      {
        "text": "\\(−3\\) \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\) \\(\\frac{5}{8}\\). Divided \\(43\\) by \\(8\\) to get quotient \\(5\\) and remainder \\(3\\), then swapped them, writing \\(3\\) as the whole part. The quotient is the whole part: \\(−5\\) \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-MIXED:w1-C"
      },
      {
        "text": "\\(−6\\) \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\) \\(\\frac{3}{8}\\). Divided \\(43\\) by \\(8\\) to get \\(5.375\\) and rounded the quotient up to \\(6\\) for the whole part. Only \\(5 × 8 = 40\\) fits in \\(43\\), leaving \\(3\\): \\(−5\\) \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-MIXED:w1-D"
      }
    ],
    "retryHint": "Find how many whole eights fit into \\(43\\) and what is left, then give it a sign.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:w1-B",
        "description": "Chose \\(5\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(43\\) by \\(8\\) to get \\(5\\) remainder \\(3\\) correctly but dropped the minus sign.",
        "remediation": "The number is negative: \\(−5\\) \\(\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w1-C",
        "description": "Chose \\(−3\\) \\(\\frac{5}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(43\\) by \\(8\\) to get quotient \\(5\\) and remainder \\(3\\), then swapped them, writing \\(3\\) as the whole part.",
        "remediation": "The quotient is the whole part: \\(−5\\) \\(\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w1-D",
        "description": "Chose \\(−6\\) \\(\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(43\\) by \\(8\\) to get \\(5.375\\) and rounded the quotient up to \\(6\\) for the whole part.",
        "remediation": "Only \\(5 × 8 = 40\\) fits in \\(43\\), leaving \\(3\\): \\(−5\\) \\(\\frac{3}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "tier": "H",
    "question": "Find ☐ + \\(\\frac{1}{6}\\) if ☐ − \\(\\frac{2}{3} = \\frac{3}{4}\\).",
    "options": [
      {
        "text": "\\(1\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{12}\\). Found ☐ = \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\) correctly but stopped there, although the question asks for ☐ + \\(\\frac{1}{6}\\). \\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\).",
        "misconceptionId": "G7-WRONGQ:w2-A"
      },
      {
        "text": "\\(1\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12}\\). Then ☐ + \\(\\frac{1}{6} = \\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\)."
      },
      {
        "text": "\\(1\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{4}\\). Found ☐ = \\(\\frac{17}{12}\\) but then subtracted, \\(\\frac{17}{12} − \\frac{2}{12} = \\frac{15}{12} = 1\\frac{1}{4}\\). The question asks for ☐ + \\(\\frac{1}{6}\\): \\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12}\\).",
        "misconceptionId": "G7-WRONGQ:w2-C"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Subtracted to find ☐, \\(\\frac{3}{4} − \\frac{2}{3} = \\frac{1}{12}\\), instead of adding \\(\\frac{2}{3}\\) back, then \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\). ☐ = \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{17}{12}\\), and \\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\).",
        "misconceptionId": "G7-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Undo the subtraction first: add \\(\\frac{2}{3}\\) back to \\(\\frac{3}{4}\\) to find ☐, then deal with the \\(\\frac{1}{6}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w2-A",
        "description": "Chose \\(1\\frac{5}{12}\\)",
        "rootCause": "Wrong Value Reported — Found ☐ = \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\) correctly but stopped there, although the question asks for ☐ + \\(\\frac{1}{6}\\).",
        "remediation": "\\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:w2-C",
        "description": "Chose \\(1\\frac{1}{4}\\)",
        "rootCause": "Wrong Value Reported — Found ☐ = \\(\\frac{17}{12}\\) but then subtracted, \\(\\frac{17}{12} − \\frac{2}{12} = \\frac{15}{12} = 1\\frac{1}{4}\\).",
        "remediation": "The question asks for ☐ + \\(\\frac{1}{6}\\): \\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-D",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted to find ☐, \\(\\frac{3}{4} − \\frac{2}{3} = \\frac{1}{12}\\), instead of adding \\(\\frac{2}{3}\\) back, then \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\). ☐ = \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{17}{12}\\), and \\(\\frac{17}{12} + \\frac{2}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "H",
    "question": "Which chain is true?",
    "options": [
      {
        "text": "\\(−0.5 &lt; −\\frac{3}{5} &lt; \\frac{3}{8} &lt; 0.4\\)",
        "correct": false,
        "feedback": "Chose \\(−0.5 &lt; −\\frac{3}{5} &lt; \\frac{3}{8} &lt; 0.4\\). Ordered the negatives by size alone, putting \\(−0.5\\) before \\(−\\frac{3}{5}\\); but \\(−0.6 &lt; −0.5\\), so \\(−\\frac{3}{5}\\) comes first.",
        "misconceptionId": "G7-UNEQUAL:w3-A"
      },
      {
        "text": "\\(\\frac{3}{8} &lt; 0.4 &lt; −0.5 &lt; −\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8} &lt; 0.4 &lt; −0.5 &lt; −\\frac{3}{5}\\). Ignored the minus signs and ordered \\(0.375\\), \\(0.4\\), \\(0.5\\), \\(0.6\\) from the smallest; but every negative number is less than every positive number.",
        "misconceptionId": "G7-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(−\\frac{3}{5} &lt; −0.5 &lt; \\frac{3}{8} &lt; 0.4\\)",
        "correct": true,
        "feedback": "Correct. As decimals \\(−\\frac{3}{5} = −0.6\\) and \\(\\frac{3}{8} = 0.375\\), so from the smallest the values are \\(−0.6\\), \\(−0.5\\), \\(0.375\\), \\(0.4\\), and \\(−\\frac{3}{5} &lt; −0.5 &lt; \\frac{3}{8} &lt; 0.4\\)."
      },
      {
        "text": "\\(0.4 &lt; \\frac{3}{8} &lt; −0.5 &lt; −\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(0.4 &lt; \\frac{3}{8} &lt; −0.5 &lt; −\\frac{3}{5}\\). Wrote the numbers from largest to smallest; a chain of \\(&lt;\\) signs must climb from the smallest, which is \\(−\\frac{3}{5} = −0.6\\).",
        "misconceptionId": "G7-OTHER:w3-D"
      }
    ],
    "retryHint": "Turn every number into a decimal first, then place the negatives to the left of the positives.",
    "backward": "No Stage 7 source covers ordering fractions with a negative; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:w3-A",
        "description": "Chose \\(−0.5 &lt; −\\frac{3}{5} &lt; \\frac{3}{8} &lt; 0.4\\)",
        "rootCause": "Parts Not Checked for Equal Size — Ordered the negatives by size alone, putting \\(−0.5\\) before \\(−\\frac{3}{5}\\); but \\(−0.6 &lt; −0.5\\), so \\(−\\frac{3}{5}\\) comes first.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-B",
        "description": "Chose \\(\\frac{3}{8} &lt; 0.4 &lt; −0.5 &lt; −\\frac{3}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the minus signs and ordered \\(0.375\\), \\(0.4\\), \\(0.5\\), \\(0.6\\) from the smallest; but every negative number is less than every positive number.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:w3-D",
        "description": "Chose \\(0.4 &lt; \\frac{3}{8} &lt; −0.5 &lt; −\\frac{3}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Wrote the numbers from largest to smallest; a chain of \\(&lt;\\) signs must climb from the smallest, which is \\(−\\frac{3}{5} = −0.6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "tier": "H",
    "question": "Tia spends \\(\\frac{5}{8}\\) of her ₹\\(48\\). How much does she have left?",
    "options": [
      {
        "text": "₹\\(30\\)",
        "correct": false,
        "feedback": "Chose ₹\\(30\\). Found \\(\\frac{5}{8}\\) of ₹\\(48\\), \\(48 ÷ 8 = 6\\) and \\(6 × 5 = 30\\), which is the amount spent. The amount left is \\(48 − 30 = 18\\) rupees.",
        "misconceptionId": "G7-OTHER:w4-A"
      },
      {
        "text": "₹\\(6\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6\\). Divided \\(48\\) by \\(8\\) to get one eighth, \\(48 ÷ 8 = 6\\), and stopped. She spends \\(5\\) eighths, \\(6 × 5 = 30\\), so \\(48 − 30 = 18\\) rupees are left.",
        "misconceptionId": "G7-FRACQTY:w4-B"
      },
      {
        "text": "₹\\(43\\)",
        "correct": false,
        "feedback": "Chose ₹\\(43\\). Subtracted the numerator from the money, \\(48 − 5 = 43\\), treating \\(\\frac{5}{8}\\) as \\(5\\) rupees. One eighth is \\(48 ÷ 8 = 6\\), so \\(\\frac{5}{8}\\) is \\(30\\) and \\(48 − 30 = 18\\) rupees are left.",
        "misconceptionId": "G7-FRACQTY:w4-C"
      },
      {
        "text": "₹\\(18\\)",
        "correct": true,
        "feedback": "Correct. One eighth of \\(48\\) is \\(48 ÷ 8 = 6\\), so \\(\\frac{5}{8}\\) is \\(6 × 5 = 30\\) spent, and \\(48 − 30 = 18\\) rupees are left."
      }
    ],
    "retryHint": "Find one eighth of ₹\\(48\\) first, then use it to find the amount spent.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w4-A",
        "description": "Chose ₹\\(30\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found \\(\\frac{5}{8}\\) of ₹\\(48\\), \\(48 ÷ 8 = 6\\) and \\(6 × 5 = 30\\), which is the amount spent.",
        "remediation": "The amount left is \\(48 − 30 = 18\\) rupees."
      },
      {
        "misconceptionId": "G7-FRACQTY:w4-B",
        "description": "Chose ₹\\(6\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided \\(48\\) by \\(8\\) to get one eighth, \\(48 ÷ 8 = 6\\), and stopped.",
        "remediation": "She spends \\(5\\) eighths, \\(6 × 5 = 30\\), so \\(48 − 30 = 18\\) rupees are left."
      },
      {
        "misconceptionId": "G7-FRACQTY:w4-C",
        "description": "Chose ₹\\(43\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted the numerator from the money, \\(48 − 5 = 43\\), treating \\(\\frac{5}{8}\\) as \\(5\\) rupees.",
        "remediation": "One eighth is \\(48 ÷ 8 = 6\\), so \\(\\frac{5}{8}\\) is \\(30\\) and \\(48 − 30 = 18\\) rupees are left."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "tier": "C",
    "question": "In \\(0.3636\\)… (\\(36\\) repeating), what is the 17th digit after the point?",
    "options": [
      {
        "text": "digit \\(6\\)",
        "correct": false,
        "feedback": "Chose digit \\(6\\). Took the second digit of the block \\(36\\) for place \\(17\\). Odd places \\(1\\), \\(3\\), \\(5\\), …, \\(17\\) hold the first digit of the block, \\(3\\).",
        "misconceptionId": "G7-RECUR:w5-A"
      },
      {
        "text": "digit \\(8\\)",
        "correct": false,
        "feedback": "Chose digit \\(8\\). Divided \\(17 ÷ 2 = 8\\) remainder \\(1\\) and took the quotient \\(8\\) as the digit. The digits can only come from the block \\(36\\).",
        "misconceptionId": "G7-MIXED:w5-B"
      },
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Divided \\(17 ÷ 2 = 8\\) remainder \\(1\\) and took the remainder \\(1\\) as the digit. The remainder only says which digit of the block, here the first, which is \\(3\\).",
        "misconceptionId": "G7-MIXED:w5-C"
      },
      {
        "text": "digit \\(3\\)",
        "correct": true,
        "feedback": "Correct. The block \\(36\\) has \\(2\\) digits and \\(17 = 8 × 2 + 1\\), so place \\(17\\) is the first digit of the next block: \\(3\\)."
      }
    ],
    "retryHint": "Write out the first six digits and see which digit sits at the odd places.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:w5-A",
        "description": "Chose digit \\(6\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Took the second digit of the block \\(36\\) for place \\(17\\).",
        "remediation": "Odd places \\(1\\), \\(3\\), \\(5\\), …, \\(17\\) hold the first digit of the block, \\(3\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w5-B",
        "description": "Chose digit \\(8\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(17 ÷ 2 = 8\\) remainder \\(1\\) and took the quotient \\(8\\) as the digit.",
        "remediation": "The digits can only come from the block \\(36\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w5-C",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(17 ÷ 2 = 8\\) remainder \\(1\\) and took the remainder \\(1\\) as the digit.",
        "remediation": "The remainder only says which digit of the block, here the first, which is \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "tier": "C",
    "question": "Which divisor makes \\(14\\) ÷ ☐ exceed \\(14\\)?",
    "options": [
      {
        "text": "\\(\\frac{9}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{8}\\). Divided \\(14\\) by \\(\\frac{9}{8}\\) expecting a larger answer, but \\(\\frac{9}{8}\\) is above \\(1\\): \\(14 ÷ \\frac{9}{8} = 14 × \\frac{8}{9} = \\frac{112}{9} = 12\\frac{4}{9}\\), which is less than \\(14\\).",
        "misconceptionId": "G7-COMPARE:w6-A"
      },
      {
        "text": "\\(\\frac{3}{13}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{13}\\) is below \\(1\\), so it fits into \\(14\\) more than \\(14\\) times: \\(14 ÷ \\frac{3}{13} = 14 × \\frac{13}{3} = \\frac{182}{3} = 60\\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\). Divided \\(14\\) by \\(\\frac{5}{4}\\) expecting a larger answer, but \\(\\frac{5}{4}\\) is above \\(1\\): \\(14 ÷ \\frac{5}{4} = 14 × \\frac{4}{5} = \\frac{56}{5} = 11\\frac{1}{5}\\), which is less than \\(14\\).",
        "misconceptionId": "G7-COMPARE:w6-C"
      },
      {
        "text": "\\(\\frac{7}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{4}\\). Divided \\(14\\) by the largest fraction \\(\\frac{7}{4}\\) hoping for the largest quotient: \\(14 ÷ \\frac{7}{4} = 14 × \\frac{4}{7} = 8\\), the smallest of the four.",
        "misconceptionId": "G7-MIXED:w6-D"
      }
    ],
    "retryHint": "Try \\(14 ÷ \\frac{1}{2}\\) and \\(14 ÷ 2\\) to see which way the answer moves.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w6-A",
        "description": "Chose \\(\\frac{9}{8}\\)",
        "rootCause": "Values Not Actually Compared — Divided \\(14\\) by \\(\\frac{9}{8}\\) expecting a larger answer, but \\(\\frac{9}{8}\\) is above \\(1\\): \\(14 ÷ \\frac{9}{8} = 14 × \\frac{8}{9} = \\frac{112}{9} = 12\\frac{4}{9}\\), which is less than \\(14\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:w6-C",
        "description": "Chose \\(\\frac{5}{4}\\)",
        "rootCause": "Values Not Actually Compared — Divided \\(14\\) by \\(\\frac{5}{4}\\) expecting a larger answer, but \\(\\frac{5}{4}\\) is above \\(1\\): \\(14 ÷ \\frac{5}{4} = 14 × \\frac{4}{5} = \\frac{56}{5} = 11\\frac{1}{5}\\), which is less than \\(14\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-MIXED:w6-D",
        "description": "Chose \\(\\frac{7}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(14\\) by the largest fraction \\(\\frac{7}{4}\\) hoping for the largest quotient: \\(14 ÷ \\frac{7}{4} = 14 × \\frac{4}{7} = 8\\), the smallest of the four.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "H",
    "question": "How many of \\(\\frac{5}{16}\\); \\(\\frac{7}{16}\\); \\(\\frac{9}{16}\\); \\(\\frac{11}{16}\\); \\(\\frac{13}{16}\\) lie between \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(3\\) fractions",
        "correct": true,
        "feedback": "Correct. In sixteenths \\(\\frac{3}{8} = \\frac{6}{16}\\) and \\(\\frac{3}{4} = \\frac{12}{16}\\), so \\(\\frac{7}{16}\\), \\(\\frac{9}{16}\\) and \\(\\frac{11}{16}\\) lie between: \\(3\\) fractions."
      },
      {
        "text": "\\(4\\) fractions",
        "correct": false,
        "feedback": "Chose \\(4\\) fractions. Doubled only the denominator of \\(\\frac{3}{8}\\) to get \\(\\frac{3}{16}\\), so \\(\\frac{5}{16}\\) looked above it. \\(\\frac{3}{8}\\) is \\(\\frac{6}{16}\\), which puts \\(\\frac{5}{16}\\) below: \\(3\\) fractions.",
        "misconceptionId": "G7-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(0\\) fractions",
        "correct": false,
        "feedback": "Chose \\(0\\) fractions. Took the larger denominator \\(16\\) as meaning a larger fraction, so every sixteenth looked bigger than \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\). In sixteenths \\(\\frac{3}{8} = \\frac{6}{16}\\) and \\(\\frac{3}{4} = \\frac{12}{16}\\), and \\(\\frac{7}{16}\\), \\(\\frac{9}{16}\\), \\(\\frac{11}{16}\\) lie between.",
        "misconceptionId": "G7-COMPARE:w7-C"
      },
      {
        "text": "\\(5\\) fractions",
        "correct": false,
        "feedback": "Chose \\(5\\) fractions. Compared each listed fraction with \\(1\\) instead of with \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\), and all five are below \\(1\\). In sixteenths \\(\\frac{5}{16}\\) is under \\(\\frac{6}{16}\\) and \\(\\frac{13}{16}\\) is over \\(\\frac{12}{16}\\): \\(3\\) fractions.",
        "misconceptionId": "G7-WRONGOP:w7-D"
      }
    ],
    "retryHint": "Write \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\) in sixteenths, then check each listed fraction against both.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w7-B",
        "description": "Chose \\(4\\) fractions",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only the denominator of \\(\\frac{3}{8}\\) to get \\(\\frac{3}{16}\\), so \\(\\frac{5}{16}\\) looked above it.",
        "remediation": "\\(\\frac{3}{8}\\) is \\(\\frac{6}{16}\\), which puts \\(\\frac{5}{16}\\) below: \\(3\\) fractions."
      },
      {
        "misconceptionId": "G7-COMPARE:w7-C",
        "description": "Chose \\(0\\) fractions",
        "rootCause": "Values Not Actually Compared — Took the larger denominator \\(16\\) as meaning a larger fraction, so every sixteenth looked bigger than \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\).",
        "remediation": "In sixteenths \\(\\frac{3}{8} = \\frac{6}{16}\\) and \\(\\frac{3}{4} = \\frac{12}{16}\\), and \\(\\frac{7}{16}\\), \\(\\frac{9}{16}\\), \\(\\frac{11}{16}\\) lie between."
      },
      {
        "misconceptionId": "G7-WRONGOP:w7-D",
        "description": "Chose \\(5\\) fractions",
        "rootCause": "Wrong Operation Substituted — Compared each listed fraction with \\(1\\) instead of with \\(\\frac{3}{8}\\) and \\(\\frac{3}{4}\\), and all five are below \\(1\\).",
        "remediation": "In sixteenths \\(\\frac{5}{16}\\) is under \\(\\frac{6}{16}\\) and \\(\\frac{13}{16}\\) is over \\(\\frac{12}{16}\\): \\(3\\) fractions."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "tier": "C",
    "question": "How much more than \\(21\\) is \\(21 ÷ \\frac{3}{7}\\)?",
    "options": [
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Gave the quotient itself: \\(21 × \\frac{7}{3} = 49\\) is the value of \\(21 ÷ \\frac{3}{7}\\), but the question asks how much more than \\(21\\) it is: \\(49 − 21 = 28\\).",
        "misconceptionId": "G7-MIXED:w8-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Multiplied \\(21\\) by \\(\\frac{3}{7}\\) instead of dividing: \\(21 × \\frac{3}{7} = 9\\), and \\(21 − 9 = 12\\). Dividing by \\(\\frac{3}{7}\\) gives \\(21 × \\frac{7}{3} = 49\\), which is \\(28\\) more than \\(21\\).",
        "misconceptionId": "G7-FRACQTY:w8-B"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(21 ÷ \\frac{3}{7} = 21 × \\frac{7}{3} = 49\\), and \\(49 − 21 = 28\\)."
      },
      {
        "text": "\\(126\\)",
        "correct": false,
        "feedback": "Chose \\(126\\). Multiplied \\(21\\) by the denominator \\(7\\) only: \\(21 × 7 = 147\\), and \\(147 − 21 = 126\\). Dividing by \\(\\frac{3}{7}\\) means multiplying by \\(\\frac{7}{3}\\): \\(21 × \\frac{7}{3} = 49\\), and \\(49 − 21 = 28\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "First find \\(21 ÷ \\frac{3}{7}\\), then compare it with \\(21\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:w8-A",
        "description": "Chose \\(49\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Gave the quotient itself: \\(21 × \\frac{7}{3} = 49\\) is the value of \\(21 ÷ \\frac{3}{7}\\), but the question asks how much more than \\(21\\) it is: \\(49 − 21 = 28\\).",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G7-FRACQTY:w8-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(21\\) by \\(\\frac{3}{7}\\) instead of dividing: \\(21 × \\frac{3}{7} = 9\\), and \\(21 − 9 = 12\\).",
        "remediation": "Dividing by \\(\\frac{3}{7}\\) gives \\(21 × \\frac{7}{3} = 49\\), which is \\(28\\) more than \\(21\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose \\(126\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(21\\) by the denominator \\(7\\) only: \\(21 × 7 = 147\\), and \\(147 − 21 = 126\\).",
        "remediation": "Dividing by \\(\\frac{3}{7}\\) means multiplying by \\(\\frac{7}{3}\\): \\(21 × \\frac{7}{3} = 49\\), and \\(49 − 21 = 28\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "tier": "S",
    "question": "Find the missing number: \\(\\frac{7}{16} = 35\\)/☐.",
    "options": [
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Took the scale factor from \\(7\\) to \\(35\\) as \\(6\\) instead of \\(5\\), so \\(16 × 6 = 96\\). Since \\(35 ÷ 7 = 5\\), the denominator is \\(16 × 5 = 80\\).",
        "misconceptionId": "G7-WRONGOP:d1-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Copied the numerator \\(35\\) into the denominator, so the fraction reads \\(\\frac{35}{35}\\), which equals \\(1\\). The denominator must be scaled by \\(5\\): \\(16 × 5 = 80\\).",
        "misconceptionId": "G7-OTHER:d1-B"
      },
      {
        "text": "\\(560\\)",
        "correct": false,
        "feedback": "Chose \\(560\\). Multiplied the denominator by the new numerator, \\(16 × 35 = 560\\), instead of by the scale factor \\(5\\). The denominator becomes \\(16 × 5 = 80\\).",
        "misconceptionId": "G7-WRONGOP:d1-C"
      },
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 5 = 35\\), so multiply the denominator by \\(5\\) as well: \\(16 × 5 = 80\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d1-A",
        "description": "Chose \\(96\\)",
        "rootCause": "Wrong Operation Substituted — Took the scale factor from \\(7\\) to \\(35\\) as \\(6\\) instead of \\(5\\), so \\(16 × 6 = 96\\).",
        "remediation": "Since \\(35 ÷ 7 = 5\\), the denominator is \\(16 × 5 = 80\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d1-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Copied the numerator \\(35\\) into the denominator, so the fraction reads \\(\\frac{35}{35}\\), which equals \\(1\\).",
        "remediation": "The denominator must be scaled by \\(5\\): \\(16 × 5 = 80\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d1-C",
        "description": "Chose \\(560\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the denominator by the new numerator, \\(16 × 35 = 560\\), instead of by the scale factor \\(5\\).",
        "remediation": "The denominator becomes \\(16 × 5 = 80\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "tier": "S",
    "question": "Which is closest to \\(8\\frac{11}{12} + 7\\frac{1}{9}\\)?",
    "options": [
      {
        "text": "about \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\frac{11}{12}\\) is about \\(9\\) and \\(7\\frac{1}{9}\\) is about \\(7\\), and \\(9 + 7 = 16\\)."
      },
      {
        "text": "about \\(2\\)",
        "correct": false,
        "feedback": "Chose about \\(2\\). Subtracted the rounded numbers, \\(9 − 7 = 2\\), but the sign is plus. \\(9 + 7 = 16\\).",
        "misconceptionId": "G7-FRACOPS:d2-B"
      },
      {
        "text": "about \\(15\\)",
        "correct": false,
        "feedback": "Chose about \\(15\\). Dropped the fractions, \\(8 + 7 = 15\\), so \\(\\frac{11}{12}\\) was never rounded up. \\(\\frac{11}{12}\\) is nearly \\(1\\), so \\(8\\frac{11}{12}\\) is about \\(9\\), and \\(9 + 7 = 16\\).",
        "misconceptionId": "G7-INCOMPLETE:d2-C"
      },
      {
        "text": "about \\(17\\)",
        "correct": false,
        "feedback": "Chose about \\(17\\). Rounded \\(8\\frac{11}{12}\\) up to \\(9\\) and \\(7\\frac{1}{9}\\) up to \\(8\\), then \\(9 + 8 = 17\\). \\(\\frac{1}{9}\\) is much less than half, so \\(7\\frac{1}{9}\\) is about \\(7\\): \\(9 + 7 = 16\\).",
        "misconceptionId": "G7-ROUND:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers estimating with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACOPS:d2-B",
        "description": "Chose about \\(2\\)",
        "rootCause": "Wrong Operation on the Numerators — Subtracted the rounded numbers, \\(9 − 7 = 2\\), but the sign is plus.",
        "remediation": "\\(9 + 7 = 16\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d2-C",
        "description": "Chose about \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the fractions, \\(8 + 7 = 15\\), so \\(\\frac{11}{12}\\) was never rounded up.",
        "remediation": "\\(\\frac{11}{12}\\) is nearly \\(1\\), so \\(8\\frac{11}{12}\\) is about \\(9\\), and \\(9 + 7 = 16\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d2-D",
        "description": "Chose about \\(17\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(8\\frac{11}{12}\\) up to \\(9\\) and \\(7\\frac{1}{9}\\) up to \\(8\\), then \\(9 + 8 = 17\\).",
        "remediation": "\\(\\frac{1}{9}\\) is much less than half, so \\(7\\frac{1}{9}\\) is about \\(7\\): \\(9 + 7 = 16\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "T",
    "question": "Which is closest to \\(\\frac{1}{2}\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{9}\\). Counted the pieces away from half, \\(10 − 9 = 1\\) for \\(\\frac{5}{9}\\) against \\(20 − 18 = 2\\) for \\(\\frac{9}{20}\\), ignoring that ninths are bigger than twentieths; but \\(\\frac{5}{9} − \\frac{1}{2} = \\frac{1}{18}\\), and \\(\\frac{1}{18} &gt; \\frac{1}{20}\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(\\frac{9}{20}\\)",
        "correct": true,
        "feedback": "Correct. The gaps from \\(\\frac{1}{2}\\) are \\(\\frac{1}{2} − \\frac{9}{20} = \\frac{1}{20}\\), \\(\\frac{5}{9} − \\frac{1}{2} = \\frac{1}{18}\\), \\(\\frac{13}{20} − \\frac{1}{2} = \\frac{3}{20}\\) and \\(\\frac{7}{10} − \\frac{1}{2} = \\frac{1}{5}\\), and \\(\\frac{1}{20} &lt; \\frac{1}{18} &lt; \\frac{3}{20} &lt; \\frac{1}{5}\\), so \\(\\frac{9}{20}\\) is closest."
      },
      {
        "text": "\\(\\frac{13}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{20}\\). Took the largest numerator, \\(13\\), as the sign of being closest to half; but \\(\\frac{13}{20} − \\frac{1}{2} = \\frac{3}{20}\\), and \\(\\frac{3}{20} &gt; \\frac{1}{20}\\).",
        "misconceptionId": "G7-OTHER:d3-C"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Took the greatest value, \\(\\frac{7}{10}\\), as the closest because it is the biggest of the four; but \\(\\frac{7}{10} − \\frac{1}{2} = \\frac{1}{5}\\), and \\(\\frac{1}{5} &gt; \\frac{1}{20}\\).",
        "misconceptionId": "G7-COMPARE:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the fraction closest to a benchmark; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(\\frac{5}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the pieces away from half, \\(10 − 9 = 1\\) for \\(\\frac{5}{9}\\) against \\(20 − 18 = 2\\) for \\(\\frac{9}{20}\\), ignoring that ninths are bigger than twentieths; but \\(\\frac{5}{9} − \\frac{1}{2} = \\frac{1}{18}\\), and \\(\\frac{1}{18} &gt; \\frac{1}{20}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:d3-C",
        "description": "Chose \\(\\frac{13}{20}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the largest numerator, \\(13\\), as the sign of being closest to half; but \\(\\frac{13}{20} − \\frac{1}{2} = \\frac{3}{20}\\), and \\(\\frac{3}{20} &gt; \\frac{1}{20}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-D",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Values Not Actually Compared — Took the greatest value, \\(\\frac{7}{10}\\), as the closest because it is the biggest of the four; but \\(\\frac{7}{10} − \\frac{1}{2} = \\frac{1}{5}\\), and \\(\\frac{1}{5} &gt; \\frac{1}{20}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "tier": "H",
    "question": "Which step is first wrong? Working for \\(8 × 1\\frac{5}{6}\\): Step 1: \\(1\\frac{5}{6} = \\frac{11}{6}\\) Step 2: \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\) Step 3: \\(4 × \\frac{11}{3} = \\frac{44}{3}\\) Step 4: \\(\\frac{44}{3} = 14\\frac{1}{3}\\)",
    "options": [
      {
        "text": "Step 1: \\(1\\frac{5}{6} = \\frac{11}{6}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(1\\frac{5}{6} = \\frac{11}{6}\\). Doubted \\(1\\frac{5}{6} = \\frac{11}{6}\\), but \\(1 × 6 + 5 = 11\\), so the conversion holds. The error is in the last line.",
        "misconceptionId": "G7-STEP:d4-A"
      },
      {
        "text": "Step 2: \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\). Distrusted cancelling \\(8\\) with \\(6\\), but \\(\\frac{8}{6} = \\frac{4}{3}\\), so \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\) holds. The error is in the last line.",
        "misconceptionId": "G7-FRACMULT:d4-B"
      },
      {
        "text": "Step 4: \\(\\frac{44}{3} = 14\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(44 = 14 × 3 + 2\\), so \\(\\frac{44}{3} = 14\\frac{2}{3}\\), not \\(14\\frac{1}{3}\\). Steps \\(1\\) to \\(3\\) are right."
      },
      {
        "text": "Step 3: \\(4 × \\frac{11}{3} = \\frac{44}{3}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(4 × \\frac{11}{3} = \\frac{44}{3}\\). Doubted \\(4 × \\frac{11}{3} = \\frac{44}{3}\\), but \\(4 × 11 = 44\\), so the product holds. The error is in the last line.",
        "misconceptionId": "G7-STEP:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d4-A",
        "description": "Chose Step 1: \\(1\\frac{5}{6} = \\frac{11}{6}\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(1\\frac{5}{6} = \\frac{11}{6}\\), but \\(1 × 6 + 5 = 11\\), so the conversion holds.",
        "remediation": "The error is in the last line."
      },
      {
        "misconceptionId": "G7-FRACMULT:d4-B",
        "description": "Chose Step 2: \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Distrusted cancelling \\(8\\) with \\(6\\), but \\(\\frac{8}{6} = \\frac{4}{3}\\), so \\(8 × \\frac{11}{6} = 4 × \\frac{11}{3}\\) holds.",
        "remediation": "The error is in the last line."
      },
      {
        "misconceptionId": "G7-STEP:d4-D",
        "description": "Chose Step 3: \\(4 × \\frac{11}{3} = \\frac{44}{3}\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(4 × \\frac{11}{3} = \\frac{44}{3}\\), but \\(4 × 11 = 44\\), so the product holds.",
        "remediation": "The error is in the last line."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "tier": "C",
    "question": "Compare \\(\\frac{7}{15}\\) with \\(0.47\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{15}\\) is larger",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{15}\\) is larger. Wrote \\(\\frac{7}{15}\\) as \\(0.715\\) by putting \\(7\\) and \\(15\\) side by side after the point. But \\(7 × 2 = 14\\) is less than \\(15\\), so \\(\\frac{7}{15}\\) is below \\(\\frac{1}{2}\\) and cannot be \\(0.715\\).",
        "misconceptionId": "G7-FRACDEC:d5-A"
      },
      {
        "text": "\\(\\frac{7}{15}\\) is smaller",
        "correct": true,
        "feedback": "Correct. \\(70 ÷ 15 = 4\\) remainder \\(10\\) and \\(100 ÷ 15 = 6\\) remainder \\(10\\), so \\(\\frac{7}{15} = 0.4666\\)… (\\(6\\) repeating). Hundredths: \\(6 &lt; 7\\), so \\(\\frac{7}{15}\\) is smaller than \\(0.47\\)."
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Rounded \\(0.4666\\)… to two places as \\(0.47\\) and called the two equal. Rounding is not equality: the hundredths digit of \\(0.4666\\)… is \\(6\\), below the \\(7\\) of \\(0.47\\).",
        "misconceptionId": "G7-ROUND:d5-C"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Decided a decimal that never ends has no exact size to set against \\(0.47\\). But \\(\\frac{7}{15} = 0.4666\\)… has a definite size, and its hundredths digit \\(6\\) is below \\(7\\).",
        "misconceptionId": "G7-UNEQUAL:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing a recurring decimal with a terminating one; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACDEC:d5-A",
        "description": "Chose \\(\\frac{7}{15}\\) is larger",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Wrote \\(\\frac{7}{15}\\) as \\(0.715\\) by putting \\(7\\) and \\(15\\) side by side after the point.",
        "remediation": "But \\(7 × 2 = 14\\) is less than \\(15\\), so \\(\\frac{7}{15}\\) is below \\(\\frac{1}{2}\\) and cannot be \\(0.715\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d5-C",
        "description": "Chose They are equal",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.4666\\)… to two places as \\(0.47\\) and called the two equal.",
        "remediation": "Rounding is not equality: the hundredths digit of \\(0.4666\\)… is \\(6\\), below the \\(7\\) of \\(0.47\\)."
      },
      {
        "misconceptionId": "G7-UNEQUAL:d5-D",
        "description": "Chose They cannot be compared",
        "rootCause": "Parts Not Checked for Equal Size — Decided a decimal that never ends has no exact size to set against \\(0.47\\).",
        "remediation": "But \\(\\frac{7}{15} = 0.4666\\)… has a definite size, and its hundredths digit \\(6\\) is below \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "tier": "T",
    "question": "Find \\((\\frac{1}{2} + \\frac{1}{4}) ÷ \\frac{1}{20} × \\frac{4}{5}\\).",
    "options": [
      {
        "text": "\\(18\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(18\\frac{3}{4}\\). Multiplied \\(\\frac{1}{20} × \\frac{4}{5}\\) first: \\(\\frac{1}{20} × \\frac{4}{5} = \\frac{4}{100} = \\frac{1}{25}\\), then \\(\\frac{3}{4} ÷ \\frac{1}{25} = \\frac{3}{4} × 25 = \\frac{75}{4} = 18\\frac{3}{4}\\). Division and multiplication go left to right, so \\(\\frac{3}{4} ÷ \\frac{1}{20} = 15\\) comes first and \\(15 × \\frac{4}{5} = 12\\).",
        "misconceptionId": "G7-OPORDER:d6-A"
      },
      {
        "text": "\\(4\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{2}\\). Ignored the bracket and divided \\(\\frac{1}{4}\\) by \\(\\frac{1}{20}\\) first: \\(\\frac{1}{4} × 20 = 5\\), then \\(5 × \\frac{4}{5} = 4\\), and \\(\\frac{1}{2} + 4 = \\frac{9}{2} = 4\\frac{1}{2}\\). The bracket forces \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\) first, and \\(\\frac{3}{4} ÷ \\frac{1}{20} × \\frac{4}{5} = 12\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(21\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(21\\frac{1}{3}\\). Turned the bracket value \\(\\frac{3}{4}\\) upside down and then divided by \\(\\frac{1}{20}\\): \\(\\frac{4}{3} × 20 = \\frac{80}{3}\\), and \\(\\frac{80}{3} × \\frac{4}{5} = \\frac{64}{3} = 21\\frac{1}{3}\\). The divisor is the one to flip: \\(\\frac{3}{4} × 20 = 15\\) and \\(15 × \\frac{4}{5} = 12\\).",
        "misconceptionId": "G7-FRACFLIP:d6-C"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\). Then left to right: \\(\\frac{3}{4} ÷ \\frac{1}{20} = \\frac{3}{4} × 20 = 15\\), and \\(15 × \\frac{4}{5} = 12\\)."
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d6-A",
        "description": "Chose \\(18\\frac{3}{4}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied \\(\\frac{1}{20} × \\frac{4}{5}\\) first: \\(\\frac{1}{20} × \\frac{4}{5} = \\frac{4}{100} = \\frac{1}{25}\\), then \\(\\frac{3}{4} ÷ \\frac{1}{25} = \\frac{3}{4} × 25 = \\frac{75}{4} = 18\\frac{3}{4}\\).",
        "remediation": "Division and multiplication go left to right, so \\(\\frac{3}{4} ÷ \\frac{1}{20} = 15\\) comes first and \\(15 × \\frac{4}{5} = 12\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-B",
        "description": "Chose \\(4\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the bracket and divided \\(\\frac{1}{4}\\) by \\(\\frac{1}{20}\\) first: \\(\\frac{1}{4} × 20 = 5\\), then \\(5 × \\frac{4}{5} = 4\\), and \\(\\frac{1}{2} + 4 = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "remediation": "The bracket forces \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\) first, and \\(\\frac{3}{4} ÷ \\frac{1}{20} × \\frac{4}{5} = 12\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:d6-C",
        "description": "Chose \\(21\\frac{1}{3}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned the bracket value \\(\\frac{3}{4}\\) upside down and then divided by \\(\\frac{1}{20}\\): \\(\\frac{4}{3} × 20 = \\frac{80}{3}\\), and \\(\\frac{80}{3} × \\frac{4}{5} = \\frac{64}{3} = 21\\frac{1}{3}\\).",
        "remediation": "The divisor is the one to flip: \\(\\frac{3}{4} × 20 = 15\\) and \\(15 × \\frac{4}{5} = 12\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "tier": "S",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "Every integer is a rational number",
        "correct": true,
        "feedback": "Correct. Any integer \\(n\\) can be written as the fraction \\(\\frac{n}{1}\\), so every integer is a rational number."
      },
      {
        "text": "Every rational number is an integer",
        "correct": false,
        "feedback": "Chose Every rational number is an integer. Reversed the containment: \\(\\frac{1}{2}\\) is a rational number but is not an integer. Integers sit inside the rational numbers, not the other way round.",
        "misconceptionId": "G7-ROUND:d7-B"
      },
      {
        "text": "Every integer is a natural number",
        "correct": false,
        "feedback": "Chose Every integer is a natural number. Counted only \\(0\\), \\(1\\), \\(2\\), and so on as integers and left out the negatives: \\(−3\\) is an integer but not a natural number.",
        "misconceptionId": "G7-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(0.5\\) is not a rational number",
        "correct": false,
        "feedback": "Chose \\(0.5\\) is not a rational number. Treated a decimal as outside the fractions, but \\(0.5 = \\frac{1}{2}\\) is a fraction of two integers, so it is rational.",
        "misconceptionId": "G7-OTHER:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the hierarchy of natural numbers, integers and rational numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d7-B",
        "description": "Chose Every rational number is an integer",
        "rootCause": "Rounding or Significant Figures Error — Reversed the containment: \\(\\frac{1}{2}\\) is a rational number but is not an integer.",
        "remediation": "Integers sit inside the rational numbers, not the other way round."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-C",
        "description": "Chose Every integer is a natural number",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only \\(0\\), \\(1\\), \\(2\\), and so on as integers and left out the negatives: \\(−3\\) is an integer but not a natural number.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:d7-D",
        "description": "Chose \\(0.5\\) is not a rational number",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated a decimal as outside the fractions, but \\(0.5 = \\frac{1}{2}\\) is a fraction of two integers, so it is rational.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "tier": "C",
    "question": "Find ☐ in ☐ − \\(3\\frac{1}{4} = 2\\frac{5}{6}\\).",
    "options": [
      {
        "text": "\\(5\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{1}{12}\\). Found the wholes \\(3 + 2 = 5\\) and the fractions \\(\\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12}\\), then kept just the \\(\\frac{1}{12}\\) and dropped the whole hidden in \\(\\frac{13}{12}\\). \\(\\frac{13}{12} = 1\\frac{1}{12}\\), so \\(5 + 1\\frac{1}{12} = 6\\frac{1}{12}\\).",
        "misconceptionId": "G7-OTHER:d8-A"
      },
      {
        "text": "\\(5\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{5}\\). Added the wholes, \\(3 + 2 = 5\\), then the tops and the bottoms, \\(1 + 5 = 6\\) and \\(4 + 6 = 10\\), so \\(\\frac{6}{10} = \\frac{3}{5}\\). A common denominator is needed: \\(\\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12} = 1\\frac{1}{12}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d8-B"
      },
      {
        "text": "\\(6\\frac{1}{12}\\)",
        "correct": true,
        "feedback": "Correct. Undo the subtraction by adding: ☐ = \\(3\\frac{1}{4} + 2\\frac{5}{6} = 3\\frac{3}{12} + 2\\frac{10}{12} = 5\\frac{13}{12} = 6\\frac{1}{12}\\)."
      },
      {
        "text": "\\(−\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{12}\\). Subtracted the numbers in the order written, \\(2\\frac{5}{6} − 3\\frac{1}{4} = 2\\frac{10}{12} − 3\\frac{3}{12} = −\\frac{5}{12}\\). The missing number is bigger than \\(3\\frac{1}{4}\\), so add: \\(6\\frac{1}{12}\\).",
        "misconceptionId": "G7-COMPARE:d8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d8-A",
        "description": "Chose \\(5\\frac{1}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the wholes \\(3 + 2 = 5\\) and the fractions \\(\\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12}\\), then kept just the \\(\\frac{1}{12}\\) and dropped the whole hidden in \\(\\frac{13}{12}\\).",
        "remediation": "\\(\\frac{13}{12} = 1\\frac{1}{12}\\), so \\(5 + 1\\frac{1}{12} = 6\\frac{1}{12}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:d8-B",
        "description": "Chose \\(5\\frac{3}{5}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(3 + 2 = 5\\), then the tops and the bottoms, \\(1 + 5 = 6\\) and \\(4 + 6 = 10\\), so \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "A common denominator is needed: \\(\\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12} = 1\\frac{1}{12}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d8-D",
        "description": "Chose \\(−\\frac{5}{12}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the numbers in the order written, \\(2\\frac{5}{6} − 3\\frac{1}{4} = 2\\frac{10}{12} − 3\\frac{3}{12} = −\\frac{5}{12}\\).",
        "remediation": "The missing number is bigger than \\(3\\frac{1}{4}\\), so add: \\(6\\frac{1}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "H",
    "question": "Smallest to largest: \\(0.4\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{20}\\); \\(0.37\\)",
    "options": [
      {
        "text": "\\(0.4\\); \\(\\frac{3}{8}\\); \\(0.37\\); \\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\); \\(\\frac{3}{8}\\); \\(0.37\\); \\(\\frac{7}{20}\\). Ordered the values from largest to smallest; the question asks for smallest first, and \\(0.35 &lt; 0.4\\), so \\(\\frac{7}{20}\\) comes first.",
        "misconceptionId": "G7-WRONGQ:d9-A"
      },
      {
        "text": "\\(\\frac{7}{20}\\); \\(0.37\\); \\(\\frac{3}{8}\\); \\(0.4\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{8} = 0.375\\) and \\(\\frac{7}{20} = 0.35\\), so the values are \\(0.4\\), \\(0.375\\), \\(0.35\\) and \\(0.37\\), and \\(0.35 &lt; 0.37 &lt; 0.375 &lt; 0.4\\), giving \\(\\frac{7}{20}\\); \\(0.37\\); \\(\\frac{3}{8}\\); \\(0.4\\)."
      },
      {
        "text": "\\(0.4\\); \\(\\frac{7}{20}\\); \\(0.37\\); \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\); \\(\\frac{7}{20}\\); \\(0.37\\); \\(\\frac{3}{8}\\). Compared the decimals \\(0.4\\) and \\(0.37\\) as whole numbers, \\(4\\) against \\(37\\), and read \\(0.4\\) as \\(0.04\\); but \\(0.4 = 0.40\\) and \\(0.40 &gt; 0.37\\), so \\(0.4\\) is the largest.",
        "misconceptionId": "G7-COMPARE:d9-C"
      },
      {
        "text": "\\(0.37\\); \\(0.4\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(0.37\\); \\(0.4\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{20}\\). Read \\(\\frac{3}{8}\\) as the decimal \\(3.8\\) and \\(\\frac{7}{20}\\) as \\(7.2\\), which put both fractions last; but \\(3 ÷ 8 = 0.375\\) and \\(7 ÷ 20 = 0.35\\), and both are less than \\(0.4\\).",
        "misconceptionId": "G7-FRACDEC:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers ordering a fraction with decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d9-A",
        "description": "Chose \\(0.4\\); \\(\\frac{3}{8}\\); \\(0.37\\); \\(\\frac{7}{20}\\)",
        "rootCause": "Wrong Value Reported — Ordered the values from largest to smallest; the question asks for smallest first, and \\(0.35 &lt; 0.4\\), so \\(\\frac{7}{20}\\) comes first.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPARE:d9-C",
        "description": "Chose \\(0.4\\); \\(\\frac{7}{20}\\); \\(0.37\\); \\(\\frac{3}{8}\\)",
        "rootCause": "Values Not Actually Compared — Compared the decimals \\(0.4\\) and \\(0.37\\) as whole numbers, \\(4\\) against \\(37\\), and read \\(0.4\\) as \\(0.04\\); but \\(0.4 = 0.40\\) and \\(0.40 &gt; 0.37\\), so \\(0.4\\) is the largest.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-FRACDEC:d9-D",
        "description": "Chose \\(0.37\\); \\(0.4\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{20}\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Read \\(\\frac{3}{8}\\) as the decimal \\(3.8\\) and \\(\\frac{7}{20}\\) as \\(7.2\\), which put both fractions last; but \\(3 ÷ 8 = 0.375\\) and \\(7 ÷ 20 = 0.35\\), and both are less than \\(0.4\\).",
        "remediation": "A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "tier": "T",
    "question": "Which expression is less than \\(7\\)?",
    "options": [
      {
        "text": "\\(7 × \\frac{8}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{8}{9}\\) is less than \\(1\\), so \\(7 × \\frac{8}{9} = \\frac{56}{9} = 6\\frac{2}{9}\\), which is less than \\(7\\)."
      },
      {
        "text": "\\(7 × 1\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 1\\frac{1}{9}\\). Read \\(1\\frac{1}{9}\\) as only its fraction \\(\\frac{1}{9}\\) and dropped the whole part. But \\(1\\frac{1}{9} = \\frac{10}{9}\\) is above \\(1\\), so \\(7 × \\frac{10}{9} = \\frac{70}{9} = 7\\frac{7}{9}\\), which is more than \\(7\\).",
        "misconceptionId": "G7-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(7 × \\frac{9}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × \\frac{9}{8}\\). Treated \\(\\frac{9}{8}\\) as a fraction below \\(1\\) because it is written as a fraction. But \\(\\frac{9}{8} = 1\\frac{1}{8}\\) is above \\(1\\), so \\(7 × \\frac{9}{8} = \\frac{63}{8} = 7\\frac{7}{8}\\), which is more than \\(7\\).",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(7 × \\frac{11}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × \\frac{11}{10}\\). Assumed multiplying by any fraction makes the product smaller. But \\(\\frac{11}{10}\\) is above \\(1\\), so \\(7 × \\frac{11}{10} = \\frac{77}{10} = 7\\frac{7}{10}\\), which is more than \\(7\\).",
        "misconceptionId": "G7-COMPARE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing a product with its factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d10-B",
        "description": "Chose \\(7 × 1\\frac{1}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(1\\frac{1}{9}\\) as only its fraction \\(\\frac{1}{9}\\) and dropped the whole part.",
        "remediation": "But \\(1\\frac{1}{9} = \\frac{10}{9}\\) is above \\(1\\), so \\(7 × \\frac{10}{9} = \\frac{70}{9} = 7\\frac{7}{9}\\), which is more than \\(7\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(7 × \\frac{9}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated \\(\\frac{9}{8}\\) as a fraction below \\(1\\) because it is written as a fraction.",
        "remediation": "But \\(\\frac{9}{8} = 1\\frac{1}{8}\\) is above \\(1\\), so \\(7 × \\frac{9}{8} = \\frac{63}{8} = 7\\frac{7}{8}\\), which is more than \\(7\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d10-D",
        "description": "Chose \\(7 × \\frac{11}{10}\\)",
        "rootCause": "Values Not Actually Compared — Assumed multiplying by any fraction makes the product smaller.",
        "remediation": "But \\(\\frac{11}{10}\\) is above \\(1\\), so \\(7 × \\frac{11}{10} = \\frac{77}{10} = 7\\frac{7}{10}\\), which is more than \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "tier": "C",
    "question": "Write \\(\\frac{7}{6}\\) as a decimal.",
    "options": [
      {
        "text": "\\(1.16\\)",
        "correct": false,
        "feedback": "Chose \\(1.16\\). Divided \\(7\\) by \\(6\\) for two places and wrote the answer as ending. But the remainder is still \\(4\\) after those digits, since \\(40 ÷ 6 = 6\\) remainder \\(4\\), so 6s follow.",
        "misconceptionId": "G7-MIXED:d11-A"
      },
      {
        "text": "\\(1.1616\\)… (\\(16\\) repeating)",
        "correct": false,
        "feedback": "Chose \\(1.1616\\)… (\\(16\\) repeating). Repeated the digits \\(16\\) after the point instead of just the \\(6\\). The remainder \\(4\\) first appears after the digit \\(1\\), so only the \\(6\\) repeats: \\(10 ÷ 6 = 1\\) remainder \\(4\\) and \\(40 ÷ 6 = 6\\) remainder \\(4\\).",
        "misconceptionId": "G7-WRONGOP:d11-B"
      },
      {
        "text": "\\(1.666\\)… (\\(6\\) repeating)",
        "correct": false,
        "feedback": "Chose \\(1.666\\)… (\\(6\\) repeating). Took \\(\\frac{1}{6}\\) to be \\(0.666\\)… and added the \\(1\\). But \\(0.666\\)… is \\(\\frac{2}{3}\\), and \\(\\frac{1}{6} = 0.1666\\)…, so \\(\\frac{7}{6} = 1.1666\\)….",
        "misconceptionId": "G7-RECUR:d11-C"
      },
      {
        "text": "\\(1.1666\\)… (\\(6\\) repeating)",
        "correct": true,
        "feedback": "Correct. \\(7 ÷ 6 = 1\\) remainder \\(1\\), \\(10 ÷ 6 = 1\\) remainder \\(4\\) and \\(40 ÷ 6 = 6\\) remainder \\(4\\), so \\(4\\) returns and only the \\(6\\) repeats: \\(\\frac{7}{6} = 1.1666\\)… (\\(6\\) repeating)."
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d11-A",
        "description": "Chose \\(1.16\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(7\\) by \\(6\\) for two places and wrote the answer as ending.",
        "remediation": "But the remainder is still \\(4\\) after those digits, since \\(40 ÷ 6 = 6\\) remainder \\(4\\), so 6s follow."
      },
      {
        "misconceptionId": "G7-WRONGOP:d11-B",
        "description": "Chose \\(1.1616\\)… (\\(16\\) repeating)",
        "rootCause": "Wrong Operation Substituted — Repeated the digits \\(16\\) after the point instead of just the \\(6\\).",
        "remediation": "The remainder \\(4\\) first appears after the digit \\(1\\), so only the \\(6\\) repeats: \\(10 ÷ 6 = 1\\) remainder \\(4\\) and \\(40 ÷ 6 = 6\\) remainder \\(4\\)."
      },
      {
        "misconceptionId": "G7-RECUR:d11-C",
        "description": "Chose \\(1.666\\)… (\\(6\\) repeating)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Took \\(\\frac{1}{6}\\) to be \\(0.666\\)… and added the \\(1\\).",
        "remediation": "But \\(0.666\\)… is \\(\\frac{2}{3}\\), and \\(\\frac{1}{6} = 0.1666\\)…, so \\(\\frac{7}{6} = 1.1666\\)…."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "tier": "S",
    "question": "Find \\(\\frac{7}{13} ÷ 5\\).",
    "options": [
      {
        "text": "\\(2\\frac{9}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{9}{13}\\). Multiplied \\(\\frac{7}{13}\\) by \\(5\\) instead of dividing: \\(\\frac{7}{13} × 5 = \\frac{35}{13} = 2\\frac{9}{13}\\), which is larger than \\(\\frac{7}{13}\\). Dividing by \\(5\\) gives \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\).",
        "misconceptionId": "G7-FRACQTY:d12-A"
      },
      {
        "text": "\\(\\frac{13}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{35}\\). Flipped both numbers, \\(\\frac{7}{13}\\) to \\(\\frac{13}{7}\\) and \\(5\\) to \\(\\frac{1}{5}\\), then multiplied: \\(\\frac{13}{7} × \\frac{1}{5} = \\frac{13}{35}\\). Only the divisor is turned over: \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\).",
        "misconceptionId": "G7-EQUIV:d12-B"
      },
      {
        "text": "\\(\\frac{7}{65}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(5\\) is multiplying by \\(\\frac{1}{5}\\): \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\)."
      },
      {
        "text": "\\(\\frac{35}{65}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{35}{65}\\). Multiplied both the numerator and the denominator of \\(\\frac{7}{13}\\) by \\(5\\): \\(7 × 5 = 35\\) and \\(13 × 5 = 65\\). That only rewrites \\(\\frac{7}{13}\\) and does not divide it. Dividing by \\(5\\) changes the denominator only: \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:d12-A",
        "description": "Chose \\(2\\frac{9}{13}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(\\frac{7}{13}\\) by \\(5\\) instead of dividing: \\(\\frac{7}{13} × 5 = \\frac{35}{13} = 2\\frac{9}{13}\\), which is larger than \\(\\frac{7}{13}\\).",
        "remediation": "Dividing by \\(5\\) gives \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\)."
      },
      {
        "misconceptionId": "G7-EQUIV:d12-B",
        "description": "Chose \\(\\frac{13}{35}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Flipped both numbers, \\(\\frac{7}{13}\\) to \\(\\frac{13}{7}\\) and \\(5\\) to \\(\\frac{1}{5}\\), then multiplied: \\(\\frac{13}{7} × \\frac{1}{5} = \\frac{13}{35}\\).",
        "remediation": "Only the divisor is turned over: \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-D",
        "description": "Chose \\(\\frac{35}{65}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied both the numerator and the denominator of \\(\\frac{7}{13}\\) by \\(5\\): \\(7 × 5 = 35\\) and \\(13 × 5 = 65\\).",
        "remediation": "That only rewrites \\(\\frac{7}{13}\\) and does not divide it. Dividing by \\(5\\) changes the denominator only: \\(\\frac{7}{13} × \\frac{1}{5} = \\frac{7}{65}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "tier": "H",
    "question": "Write \\(\\frac{54}{32}\\) as a simplest-form mixed number and place it between two integers.",
    "options": [
      {
        "text": "\\(1\\frac{22}{32}\\), between \\(1\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{22}{32}\\), between \\(1\\) and \\(2\\). Divided \\(54\\) by \\(32\\) to get \\(1\\) remainder \\(22\\) and wrote \\(\\frac{22}{32}\\) without simplifying. Dividing \\(22\\) and \\(32\\) by \\(2\\) gives \\(\\frac{11}{16}\\), so \\(1\\frac{11}{16}\\).",
        "misconceptionId": "G7-MIXED:d13-A"
      },
      {
        "text": "\\(\\frac{27}{32}\\), between \\(0\\) and \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{32}\\), between \\(0\\) and \\(1\\). Halved only the numerator \\((54 ÷ 2 = 27)\\) and left the denominator \\(32\\), so the value dropped below \\(1\\). Both need halving: \\(\\frac{27}{16} = 1\\frac{11}{16}\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(1\\frac{11}{16}\\), between \\(1\\) and \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{54}{32} = \\frac{27}{16}\\) (divide both by \\(2\\)); \\(27 ÷ 16 = 1\\) remainder \\(11\\), so \\(1\\frac{11}{16}\\), which lies between \\(1\\) and \\(2\\)."
      },
      {
        "text": "\\(1\\frac{11}{16}\\), between \\(0\\) and \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{11}{16}\\), between \\(0\\) and \\(1\\). Converted \\(\\frac{54}{32}\\) correctly to \\(1\\frac{11}{16}\\) but placed it using the fraction \\(\\frac{11}{16}\\) alone, ignoring the whole part \\(1\\). The number is \\(1\\) and \\(\\frac{11}{16}\\), between \\(1\\) and \\(2\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d13-A",
        "description": "Chose \\(1\\frac{22}{32}\\), between \\(1\\) and \\(2\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(54\\) by \\(32\\) to get \\(1\\) remainder \\(22\\) and wrote \\(\\frac{22}{32}\\) without simplifying.",
        "remediation": "Dividing \\(22\\) and \\(32\\) by \\(2\\) gives \\(\\frac{11}{16}\\), so \\(1\\frac{11}{16}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(\\frac{27}{32}\\), between \\(0\\) and \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved only the numerator \\((54 ÷ 2 = 27)\\) and left the denominator \\(32\\), so the value dropped below \\(1\\).",
        "remediation": "Both need halving: \\(\\frac{27}{16} = 1\\frac{11}{16}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-D",
        "description": "Chose \\(1\\frac{11}{16}\\), between \\(0\\) and \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted \\(\\frac{54}{32}\\) correctly to \\(1\\frac{11}{16}\\) but placed it using the fraction \\(\\frac{11}{16}\\) alone, ignoring the whole part \\(1\\).",
        "remediation": "The number is \\(1\\) and \\(\\frac{11}{16}\\), between \\(1\\) and \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "tier": "T",
    "question": "Which step is first wrong in working out \\(7\\frac{1}{4} − 3\\frac{5}{6}\\)? Step 1: \\(7\\frac{4}{12} − 3\\frac{10}{12}\\). Step 2: \\(6\\frac{16}{12} − 3\\frac{10}{12}\\). Step 3: \\(3\\frac{6}{12}\\). Step 4: \\(3\\frac{1}{2}\\).",
    "options": [
      {
        "text": "Step 1: \\(7\\frac{4}{12} − 3\\frac{10}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4} = \\frac{3}{12}\\), not \\(\\frac{4}{12}\\), so \\(7\\frac{1}{4}\\) is \\(7\\frac{3}{12}\\). Every later line follows from that slip; the right working is \\(6\\frac{15}{12} − 3\\frac{10}{12} = 3\\frac{5}{12}\\)."
      },
      {
        "text": "Step 2: \\(6\\frac{16}{12} − 3\\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(6\\frac{16}{12} − 3\\frac{10}{12}\\). Checked \\(7\\frac{4}{12} = 6\\frac{16}{12}\\) because \\(6 + \\frac{12}{12} + \\frac{4}{12}\\), which is a correct borrow for the line above; the first wrong line comes earlier.",
        "misconceptionId": "G7-STEP:d14-B"
      },
      {
        "text": "Step 3: \\(3\\frac{6}{12}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(3\\frac{6}{12}\\). Checked \\(6 − 3 = 3\\) and \\(16 − 10 = 6\\) against the line above, and they are right for that line; the first wrong line comes earlier.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 4: \\(3\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(3\\frac{1}{2}\\). Checked \\(\\frac{6}{12} = \\frac{1}{2}\\), a correct simplification, so step \\(4\\) is right for the line above; the first wrong line comes earlier.",
        "misconceptionId": "G7-FRACLINE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-B",
        "description": "Chose Step 2: \\(6\\frac{16}{12} − 3\\frac{10}{12}\\)",
        "rootCause": "Error Location Misidentified — Checked \\(7\\frac{4}{12} = 6\\frac{16}{12}\\) because \\(6 + \\frac{12}{12} + \\frac{4}{12}\\), which is a correct borrow for the line above; the first wrong line comes earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: \\(3\\frac{6}{12}\\)",
        "rootCause": "Error Location Misidentified — Checked \\(6 − 3 = 3\\) and \\(16 − 10 = 6\\) against the line above, and they are right for that line; the first wrong line comes earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-FRACLINE:d14-D",
        "description": "Chose Step 4: \\(3\\frac{1}{2}\\)",
        "rootCause": "Number Line Steps Miscounted — Checked \\(\\frac{6}{12} = \\frac{1}{2}\\), a correct simplification, so step \\(4\\) is right for the line above; the first wrong line comes earlier.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "C",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(−\\frac{5}{8} &gt; −\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{8} &gt; −\\frac{7}{12}\\). Compared the sizes without the minus signs, saw that \\(\\frac{5}{8}\\) is more than \\(\\frac{7}{12}\\), and took \\(−\\frac{5}{8}\\) as the greater number; but \\(−\\frac{5}{8} = −\\frac{15}{24}\\) and \\(−\\frac{7}{12} = −\\frac{14}{24}\\), so \\(−\\frac{5}{8} &lt; −\\frac{7}{12}\\).",
        "misconceptionId": "G7-UNEQUAL:d15-A"
      },
      {
        "text": "\\(−\\frac{3}{4} &gt; \\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{4} &gt; \\frac{1}{5}\\). Dropped the minus sign of \\(−\\frac{3}{4}\\) and compared \\(\\frac{3}{4}\\) with \\(\\frac{1}{5}\\); but \\(\\frac{3}{4} &gt; \\frac{1}{5}\\) only for the positive number, and \\(−\\frac{3}{4} &lt; 0 &lt; \\frac{1}{5}\\), so \\(−\\frac{3}{4}\\) is less.",
        "misconceptionId": "G7-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(−\\frac{3}{5} = −\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{5} = −\\frac{5}{7}\\). Raised both the top and the bottom of \\(−\\frac{3}{5}\\) by \\(2\\) to write \\(−\\frac{5}{7}\\), assuming the fraction kept its size; but \\(−\\frac{3}{5} = −\\frac{21}{35}\\) and \\(−\\frac{5}{7} = −\\frac{25}{35}\\), which differ.",
        "misconceptionId": "G7-UNEQUAL:d15-C"
      },
      {
        "text": "\\(−\\frac{7}{12} &gt; −\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{7}{12} = −\\frac{35}{60}\\) and \\(−\\frac{3}{5} = −\\frac{36}{60}\\), and \\(−35 &gt; −36\\), so \\(−\\frac{7}{12} &gt; −\\frac{3}{5}\\)."
      }
    ],
    "backward": "No Stage 7 source covers comparing negative fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:d15-A",
        "description": "Chose \\(−\\frac{5}{8} &gt; −\\frac{7}{12}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Compared the sizes without the minus signs, saw that \\(\\frac{5}{8}\\) is more than \\(\\frac{7}{12}\\), and took \\(−\\frac{5}{8}\\) as the greater number; but \\(−\\frac{5}{8} = −\\frac{15}{24}\\) and \\(−\\frac{7}{12} = −\\frac{14}{24}\\), so \\(−\\frac{5}{8} &lt; −\\frac{7}{12}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-B",
        "description": "Chose \\(−\\frac{3}{4} &gt; \\frac{1}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the minus sign of \\(−\\frac{3}{4}\\) and compared \\(\\frac{3}{4}\\) with \\(\\frac{1}{5}\\); but \\(\\frac{3}{4} &gt; \\frac{1}{5}\\) only for the positive number, and \\(−\\frac{3}{4} &lt; 0 &lt; \\frac{1}{5}\\), so \\(−\\frac{3}{4}\\) is less.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-UNEQUAL:d15-C",
        "description": "Chose \\(−\\frac{3}{5} = −\\frac{5}{7}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Raised both the top and the bottom of \\(−\\frac{3}{5}\\) by \\(2\\) to write \\(−\\frac{5}{7}\\), assuming the fraction kept its size; but \\(−\\frac{3}{5} = −\\frac{21}{35}\\) and \\(−\\frac{5}{7} = −\\frac{25}{35}\\), which differ.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "tier": "S",
    "question": "Find \\(15 × 2\\frac{3}{20}\\).",
    "options": [
      {
        "text": "\\(30\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(30\\frac{3}{20}\\). Multiplied only the whole part, \\(15 × 2 = 30\\), and left \\(\\frac{3}{20}\\) as it was. The fraction is multiplied too: \\(15 × \\frac{3}{20} = \\frac{45}{20} = 2\\frac{1}{4}\\), so \\(30 + 2\\frac{1}{4} = 32\\frac{1}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(32\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{3}{20} = \\frac{43}{20}\\), so \\(15 × \\frac{43}{20} = \\frac{645}{20} = \\frac{129}{4} = 32\\frac{1}{4}\\)."
      },
      {
        "text": "\\(2\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{4}\\). Left out the whole part and multiplied only the fraction, \\(15 × \\frac{3}{20} = \\frac{45}{20} = 2\\frac{1}{4}\\). The \\(2\\) counts too: \\(15 × 2 = 30\\), so \\(30 + 2\\frac{1}{4} = 32\\frac{1}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(3\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{4}\\). Changed \\(2\\frac{3}{20}\\) into \\(\\frac{5}{20}\\) by adding the whole \\(2\\) to the numerator \\(3\\), so \\(15 × \\frac{5}{20} = \\frac{75}{20} = 3\\frac{3}{4}\\). Two wholes are \\(\\frac{40}{20}\\), so \\(2\\frac{3}{20} = \\frac{43}{20}\\).",
        "misconceptionId": "G7-OTHER:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose \\(30\\frac{3}{20}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part, \\(15 × 2 = 30\\), and left \\(\\frac{3}{20}\\) as it was.",
        "remediation": "The fraction is multiplied too: \\(15 × \\frac{3}{20} = \\frac{45}{20} = 2\\frac{1}{4}\\), so \\(30 + 2\\frac{1}{4} = 32\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-C",
        "description": "Chose \\(2\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the whole part and multiplied only the fraction, \\(15 × \\frac{3}{20} = \\frac{45}{20} = 2\\frac{1}{4}\\).",
        "remediation": "The \\(2\\) counts too: \\(15 × 2 = 30\\), so \\(30 + 2\\frac{1}{4} = 32\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d16-D",
        "description": "Chose \\(3\\frac{3}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed \\(2\\frac{3}{20}\\) into \\(\\frac{5}{20}\\) by adding the whole \\(2\\) to the numerator \\(3\\), so \\(15 × \\frac{5}{20} = \\frac{75}{20} = 3\\frac{3}{4}\\).",
        "remediation": "Two wholes are \\(\\frac{40}{20}\\), so \\(2\\frac{3}{20} = \\frac{43}{20}\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "tier": "H",
    "question": "Which line is first wrong? Converting \\(\\frac{11}{15}\\) to a decimal: Line \\(1\\): \\(110 ÷ 15 = 7\\) remainder \\(5\\), so the first digit is \\(7\\). Line \\(2\\): \\(50 ÷ 15 = 3\\) remainder \\(5\\), so the next digit is \\(3\\). Line \\(3\\): The remainder \\(5\\) has come back, so the digits \\(7\\) and \\(3\\) repeat. Line \\(4\\): So \\(\\frac{11}{15} = 0.7373\\)… (\\(73\\) repeating).",
    "options": [
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are right. In Line \\(3\\) the remainder \\(5\\) first appeared after the digit \\(7\\), so only the digits after the \\(7\\) repeat: \\(3\\). \\(\\frac{11}{15} = 0.7333\\)… (\\(3\\) repeating), not \\(0.7373\\)…."
      },
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted that \\(7\\) is the first digit of \\(\\frac{11}{15}\\). But \\(7 × 15 = 105\\) and \\(110 − 105 = 5\\), so Line \\(1\\) is right.",
        "misconceptionId": "G7-OTHER:d17-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Checked the final line against \\(\\frac{11}{15}\\) and blamed it. Line \\(4\\) does follow from Line \\(3\\); the slip is the claim in Line \\(3\\) that the \\(7\\) repeats too.",
        "misconceptionId": "G7-ARITH:d17-C"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Thought a remainder of \\(5\\) twice in a row must be a slip. But \\(3 × 15 = 45\\) and \\(50 − 45 = 5\\), so Line \\(2\\) is right.",
        "misconceptionId": "G7-MIXED:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d17-B",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubted that \\(7\\) is the first digit of \\(\\frac{11}{15}\\).",
        "remediation": "But \\(7 × 15 = 105\\) and \\(110 − 105 = 5\\), so Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G7-ARITH:d17-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Computation Error — Checked the final line against \\(\\frac{11}{15}\\) and blamed it.",
        "remediation": "Line \\(4\\) does follow from Line \\(3\\); the slip is the claim in Line \\(3\\) that the \\(7\\) repeats too."
      },
      {
        "misconceptionId": "G7-MIXED:d17-D",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Thought a remainder of \\(5\\) twice in a row must be a slip.",
        "remediation": "But \\(3 × 15 = 45\\) and \\(50 − 45 = 5\\), so Line \\(2\\) is right."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "tier": "H",
    "question": "Which step is first wrong? Step 1: \\(\\frac{5}{6} ÷ \\frac{5}{9} = \\frac{5}{6} × \\frac{9}{5}\\). Step 2: = \\(\\frac{9}{6} = \\frac{3}{2}\\). Step 3: \\(\\frac{3}{2} ÷ \\frac{3}{4}\\) becomes \\(\\frac{2}{3} × \\frac{3}{4}\\). Step 4: = \\(\\frac{1}{2}\\).",
    "options": [
      {
        "text": "Step 2: = \\(\\frac{9}{6} = \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose Step 2: = \\(\\frac{9}{6} = \\frac{3}{2}\\). Doubted the cancelling and did not test it: \\(\\frac{5}{6} × \\frac{9}{5} = \\frac{9}{6}\\), and \\(9 ÷ 3 = 3\\) with \\(6 ÷ 3 = 2\\) gives \\(\\frac{9}{6} = \\frac{3}{2}\\), so the step is right. The first wrong step is the third.",
        "misconceptionId": "G7-FRACLINE:d18-A"
      },
      {
        "text": "Step 4: = \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Step 4: = \\(\\frac{1}{2}\\). Blamed the last line because it is the answer, but \\(\\frac{2}{3} × \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}\\) is correct arithmetic for what step \\(3\\) wrote. The error is earlier, where step \\(3\\) flips \\(\\frac{3}{2}\\) and not \\(\\frac{3}{4}\\).",
        "misconceptionId": "G7-FRACLINE:d18-B"
      },
      {
        "text": "Step 3: \\(\\frac{3}{2} ÷ \\frac{3}{4}\\) becomes \\(\\frac{2}{3} × \\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Step 3 turns the dividend \\(\\frac{3}{2}\\) upside down instead of the divisor \\(\\frac{3}{4}\\); it should be \\(\\frac{3}{2} × \\frac{4}{3} = \\frac{12}{6} = 2\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line without redoing step \\(3\\): \\(\\frac{3}{2} ÷ \\frac{3}{4} = \\frac{3}{2} × \\frac{4}{3} = 2\\), not \\(\\frac{2}{3} × \\frac{3}{4} = \\frac{1}{2}\\), so step \\(3\\) is wrong.",
        "misconceptionId": "G7-FRACLINE:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a chain of fraction divisions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACLINE:d18-A",
        "description": "Chose Step 2: = \\(\\frac{9}{6} = \\frac{3}{2}\\)",
        "rootCause": "Number Line Steps Miscounted — Doubted the cancelling and did not test it: \\(\\frac{5}{6} × \\frac{9}{5} = \\frac{9}{6}\\), and \\(9 ÷ 3 = 3\\) with \\(6 ÷ 3 = 2\\) gives \\(\\frac{9}{6} = \\frac{3}{2}\\), so the step is right.",
        "remediation": "The first wrong step is the third."
      },
      {
        "misconceptionId": "G7-FRACLINE:d18-B",
        "description": "Chose Step 4: = \\(\\frac{1}{2}\\)",
        "rootCause": "Number Line Steps Miscounted — Blamed the last line because it is the answer, but \\(\\frac{2}{3} × \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}\\) is correct arithmetic for what step \\(3\\) wrote.",
        "remediation": "The error is earlier, where step \\(3\\) flips \\(\\frac{3}{2}\\) and not \\(\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-FRACLINE:d18-D",
        "description": "Chose No step is wrong",
        "rootCause": "Number Line Steps Miscounted — Accepted every line without redoing step \\(3\\): \\(\\frac{3}{2} ÷ \\frac{3}{4} = \\frac{3}{2} × \\frac{4}{3} = 2\\), not \\(\\frac{2}{3} × \\frac{3}{4} = \\frac{1}{2}\\), so step \\(3\\) is wrong.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "tier": "H",
    "question": "Which step is first wrong when comparing \\(−\\frac{5}{6}\\) and \\(−\\frac{7}{9}\\)? Step 1: Common denominator \\(18\\). Step 2: \\(−\\frac{5}{6} = −\\frac{15}{18}\\) and \\(−\\frac{7}{9} = −\\frac{14}{18}\\). Step 3: \\(15 &gt; 14\\), so \\(−\\frac{15}{18} &gt; −\\frac{14}{18}\\). Step 4: So \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\).",
    "options": [
      {
        "text": "Step 2: \\(−\\frac{5}{6} = −\\frac{15}{18}\\) and \\(−\\frac{7}{9} = −\\frac{14}{18}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(−\\frac{5}{6} = −\\frac{15}{18}\\) and \\(−\\frac{7}{9} = −\\frac{14}{18}\\). Scaled \\(−\\frac{7}{9}\\) by \\(3\\), the factor used for \\(−\\frac{5}{6}\\), to get \\(7 × 3 = 21\\) over \\(18\\); but \\(18 ÷ 9 = 2\\) and \\(7 × 2 = 14\\), so \\(−\\frac{7}{9} = −\\frac{14}{18}\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:d19-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that \\(15 &gt; 14\\) is true and read every line as correct; but for negatives \\(−\\frac{15}{18} &lt; −\\frac{14}{18}\\), so Step 3 reverses the truth.",
        "misconceptionId": "G7-STEP:d19-B"
      },
      {
        "text": "Step 4: So \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose Step 4: So \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\). Rejected the final claim \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\) as false and blamed the last line; but Step 4 only repeats Step 3, so the first wrong line is Step 3, where \\(−\\frac{15}{18} &gt; −\\frac{14}{18}\\) is false.",
        "misconceptionId": "G7-STEP:d19-C"
      },
      {
        "text": "Step 3: \\(15 &gt; 14\\), so \\(−\\frac{15}{18} &gt; −\\frac{14}{18}\\)",
        "correct": true,
        "feedback": "Correct. Step 3 is wrong: \\(15 &gt; 14\\), but for negatives the order reverses, so \\(−\\frac{15}{18} &lt; −\\frac{14}{18}\\) and \\(−\\frac{5}{6} &lt; −\\frac{7}{9}\\)."
      }
    ],
    "backward": "No Stage 7 source covers comparing negative fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d19-A",
        "description": "Chose Step 2: \\(−\\frac{5}{6} = −\\frac{15}{18}\\) and \\(−\\frac{7}{9} = −\\frac{14}{18}\\)",
        "rootCause": "Error Location Misidentified — Scaled \\(−\\frac{7}{9}\\) by \\(3\\), the factor used for \\(−\\frac{5}{6}\\), to get \\(7 × 3 = 21\\) over \\(18\\); but \\(18 ÷ 9 = 2\\) and \\(7 × 2 = 14\\), so \\(−\\frac{7}{9} = −\\frac{14}{18}\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d19-B",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that \\(15 &gt; 14\\) is true and read every line as correct; but for negatives \\(−\\frac{15}{18} &lt; −\\frac{14}{18}\\), so Step 3 reverses the truth.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d19-C",
        "description": "Chose Step 4: So \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\)",
        "rootCause": "Error Location Misidentified — Rejected the final claim \\(−\\frac{5}{6} &gt; −\\frac{7}{9}\\) as false and blamed the last line; but Step 4 only repeats Step 3, so the first wrong line is Step 3, where \\(−\\frac{15}{18} &gt; −\\frac{14}{18}\\) is false.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "tier": "H",
    "question": "P is \\(\\frac{5}{9}\\) of \\(12\\) m. Q is \\(2\\frac{1}{4}\\) × P. Find Q.",
    "options": [
      {
        "text": "\\(6\\frac{2}{3}\\) m",
        "correct": false,
        "feedback": "Chose \\(6\\frac{2}{3}\\) m. Found P, \\(\\frac{5}{9} × 12 = \\frac{20}{3} = 6\\frac{2}{3}\\), and stopped. Q is \\(2\\frac{1}{4}\\) times P: \\(\\frac{9}{4} × \\frac{20}{3} = 15\\).",
        "misconceptionId": "G7-MULTISTEP:d20-A"
      },
      {
        "text": "\\(15\\) m",
        "correct": true,
        "feedback": "Correct. P = \\(\\frac{5}{9} × 12 = \\frac{20}{3}\\), so Q = \\(2\\frac{1}{4} × \\frac{20}{3} = \\frac{9}{4} × \\frac{20}{3} = 15\\) m."
      },
      {
        "text": "\\(27\\) m",
        "correct": false,
        "feedback": "Chose \\(27\\) m. Multiplied \\(2\\frac{1}{4}\\) by \\(12\\) instead of by P, \\(\\frac{9}{4} × 12 = 27\\), skipping the \\(\\frac{5}{9}\\). P = \\(\\frac{5}{9} × 12 = \\frac{20}{3}\\) comes first: \\(\\frac{9}{4} × \\frac{20}{3} = 15\\).",
        "misconceptionId": "G7-WRONGOP:d20-C"
      },
      {
        "text": "\\(13\\frac{1}{3}\\) m",
        "correct": false,
        "feedback": "Chose \\(13\\frac{1}{3}\\) m. Multiplied P by the whole part \\(2\\) only, \\(2 × \\frac{20}{3} = \\frac{40}{3} = 13\\frac{1}{3}\\), and left out the \\(\\frac{1}{4}\\). Use \\(2\\frac{1}{4} = \\frac{9}{4}\\): \\(\\frac{9}{4} × \\frac{20}{3} = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:d20-A",
        "description": "Chose \\(6\\frac{2}{3}\\) m",
        "rootCause": "Multi-Step Problem Stopped Early — Found P, \\(\\frac{5}{9} × 12 = \\frac{20}{3} = 6\\frac{2}{3}\\), and stopped.",
        "remediation": "Q is \\(2\\frac{1}{4}\\) times P: \\(\\frac{9}{4} × \\frac{20}{3} = 15\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d20-C",
        "description": "Chose \\(27\\) m",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(2\\frac{1}{4}\\) by \\(12\\) instead of by P, \\(\\frac{9}{4} × 12 = 27\\), skipping the \\(\\frac{5}{9}\\).",
        "remediation": "P = \\(\\frac{5}{9} × 12 = \\frac{20}{3}\\) comes first: \\(\\frac{9}{4} × \\frac{20}{3} = 15\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose \\(13\\frac{1}{3}\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied P by the whole part \\(2\\) only, \\(2 × \\frac{20}{3} = \\frac{40}{3} = 13\\frac{1}{3}\\), and left out the \\(\\frac{1}{4}\\).",
        "remediation": "Use \\(2\\frac{1}{4} = \\frac{9}{4}\\): \\(\\frac{9}{4} × \\frac{20}{3} = 15\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which line is first wrong? Converting \\(\\frac{8}{15}\\) to a decimal: Line \\(1\\): \\(80 ÷ 15 = 5\\) remainder \\(5\\), so the first digit is \\(5\\). Line \\(2\\): \\(50 ÷ 15 = 3\\) remainder \\(6\\), so the next digit is \\(3\\). Line \\(3\\): The remainder \\(6\\) is new, so go on: \\(60 ÷ 15 = 4\\) remainder \\(0\\), so the next digit is \\(4\\). Line \\(4\\): So \\(\\frac{8}{15} = 0.534\\), which ends.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Took the digit \\(5\\) and the remainder \\(5\\) to look too alike to be right. But \\(5 × 15 = 75\\) and \\(80 − 75 = 5\\), so Line \\(1\\) is right.",
        "misconceptionId": "G7-MIXED:r1-A"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Doubted that \\(0.534\\) ends and blamed the last line. Line \\(4\\) follows from Line \\(3\\) as written; the wrong remainder \\(6\\) came in Line \\(2\\).",
        "misconceptionId": "G7-RECUR:r1-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. In Line \\(2\\), \\(3 × 15 = 45\\) and \\(50 − 45 = 5\\), so the remainder is \\(5\\), not \\(6\\). With the remainder \\(5\\) the digit \\(3\\) repeats, so \\(\\frac{8}{15} = 0.5333\\)… (\\(3\\) repeating)."
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Took \\(60 ÷ 15 = 4\\) remainder \\(0\\) as the slip. But \\(4 × 15 = 60\\), so Line \\(3\\) is right for the remainder \\(6\\) it was given; the remainder itself was wrong in Line \\(2\\).",
        "misconceptionId": "G7-MIXED:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in converting a fraction to a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:r1-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the digit \\(5\\) and the remainder \\(5\\) to look too alike to be right.",
        "remediation": "But \\(5 × 15 = 75\\) and \\(80 − 75 = 5\\), so Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G7-RECUR:r1-B",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Doubted that \\(0.534\\) ends and blamed the last line.",
        "remediation": "Line \\(4\\) follows from Line \\(3\\) as written; the wrong remainder \\(6\\) came in Line \\(2\\)."
      },
      {
        "misconceptionId": "G7-MIXED:r1-D",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took \\(60 ÷ 15 = 4\\) remainder \\(0\\) as the slip.",
        "remediation": "But \\(4 × 15 = 60\\), so Line \\(3\\) is right for the remainder \\(6\\) it was given; the remainder itself was wrong in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Finding \\(\\frac{1}{2} + \\frac{3}{4} ÷ \\frac{3}{8}\\). Which step is first wrong? Step 1: \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\). Step 2: = \\(\\frac{24}{12} = 2\\). Step 3: \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\).",
    "options": [
      {
        "text": "Step 3: \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\). Added the \\(2\\) to the numerator of \\(\\frac{1}{2}\\): \\(1 + 2 = 3\\), giving \\(\\frac{3}{2}\\). The \\(2\\) is two whole ones, so \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\) and the step is right.",
        "misconceptionId": "G7-FRACQTY:r2-A"
      },
      {
        "text": "Step 1: \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\). Added first: \\(\\frac{1}{2} + \\frac{3}{4} = \\frac{5}{4}\\), which would break the order. Division comes before addition, so starting with \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\) is right.",
        "misconceptionId": "G7-STEP:r2-B"
      },
      {
        "text": "Step 2: = \\(\\frac{24}{12} = 2\\)",
        "correct": false,
        "feedback": "Chose Step 2: = \\(\\frac{24}{12} = 2\\). Distrusted the size of the numbers in \\(\\frac{24}{12} = 2\\) without checking them: \\(3 × 8 = 24\\), \\(4 × 3 = 12\\), and \\(24 ÷ 12 = 2\\), so the step is right.",
        "misconceptionId": "G7-FRACLINE:r2-C"
      },
      {
        "text": "No step is wrong",
        "correct": true,
        "feedback": "Correct. Division comes before addition: \\(\\frac{3}{4} × \\frac{8}{3} = \\frac{24}{12} = 2\\), and then \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\), so every line is right."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in working with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:r2-A",
        "description": "Chose Step 3: \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(2\\) to the numerator of \\(\\frac{1}{2}\\): \\(1 + 2 = 3\\), giving \\(\\frac{3}{2}\\).",
        "remediation": "The \\(2\\) is two whole ones, so \\(\\frac{1}{2} + 2 = 2\\frac{1}{2}\\) and the step is right."
      },
      {
        "misconceptionId": "G7-STEP:r2-B",
        "description": "Chose Step 1: \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\)",
        "rootCause": "Error Location Misidentified — Added first: \\(\\frac{1}{2} + \\frac{3}{4} = \\frac{5}{4}\\), which would break the order.",
        "remediation": "Division comes before addition, so starting with \\(\\frac{3}{4} ÷ \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3}\\) is right."
      },
      {
        "misconceptionId": "G7-FRACLINE:r2-C",
        "description": "Chose Step 2: = \\(\\frac{24}{12} = 2\\)",
        "rootCause": "Number Line Steps Miscounted — Distrusted the size of the numbers in \\(\\frac{24}{12} = 2\\) without checking them: \\(3 × 8 = 24\\), \\(4 × 3 = 12\\), and \\(24 ÷ 12 = 2\\), so the step is right.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which step is first wrong when comparing \\(−\\frac{3}{5}\\) and \\(−\\frac{2}{3}\\)? Step 1: Common denominator \\(15\\). Step 2: \\(−\\frac{3}{5} = −\\frac{9}{15}\\) and \\(−\\frac{2}{3} = −\\frac{2}{15}\\). Step 3: \\(−9 &lt; −2\\), so \\(−\\frac{9}{15} &lt; −\\frac{2}{15}\\). Step 4: So \\(−\\frac{3}{5} &lt; −\\frac{2}{3}\\).",
    "options": [
      {
        "text": "Step 2: \\(−\\frac{3}{5} = −\\frac{9}{15}\\) and \\(−\\frac{2}{3} = −\\frac{2}{15}\\)",
        "correct": true,
        "feedback": "Correct. Step 2 scales only the denominator of \\(−\\frac{2}{3}\\); \\(15 ÷ 3 = 5\\) and \\(2 × 5 = 10\\), so \\(−\\frac{2}{3} = −\\frac{10}{15}\\), not \\(−\\frac{2}{15}\\)."
      },
      {
        "text": "Step 1: Common denominator \\(15\\)",
        "correct": false,
        "feedback": "Chose Step 1: Common denominator \\(15\\). Expected the common denominator to be the larger denominator \\(5\\) and so rejected \\(15\\); but \\(15 ÷ 5 = 3\\) and \\(15 ÷ 3 = 5\\), so \\(15\\) works and Step 1 is right.",
        "misconceptionId": "G7-STEP:r3-B"
      },
      {
        "text": "Step 3: \\(−9 &lt; −2\\), so \\(−\\frac{9}{15} &lt; −\\frac{2}{15}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(−9 &lt; −2\\), so \\(−\\frac{9}{15} &lt; −\\frac{2}{15}\\). Believed \\(−9 &lt; −2\\) is wrong because \\(9\\) is more than \\(2\\); but \\(−9\\) lies left of \\(−2\\) on the number line, so \\(−9 &lt; −2\\) and Step 3 follows from Step 2.",
        "misconceptionId": "G7-STEP:r3-C"
      },
      {
        "text": "Step 4: So \\(−\\frac{3}{5} &lt; −\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Step 4: So \\(−\\frac{3}{5} &lt; −\\frac{2}{3}\\). Applied the negative flip only at the last line, so took the \\(&lt;\\) of Step 4 as the first slip; but Step 4 repeats Step 3, and the first wrong line is Step 2, where \\(−\\frac{2}{3}\\) was scaled wrongly.",
        "misconceptionId": "G7-STEP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r3-B",
        "description": "Chose Step 1: Common denominator \\(15\\)",
        "rootCause": "Error Location Misidentified — Expected the common denominator to be the larger denominator \\(5\\) and so rejected \\(15\\); but \\(15 ÷ 5 = 3\\) and \\(15 ÷ 3 = 5\\), so \\(15\\) works and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r3-C",
        "description": "Chose Step 3: \\(−9 &lt; −2\\), so \\(−\\frac{9}{15} &lt; −\\frac{2}{15}\\)",
        "rootCause": "Error Location Misidentified — Believed \\(−9 &lt; −2\\) is wrong because \\(9\\) is more than \\(2\\); but \\(−9\\) lies left of \\(−2\\) on the number line, so \\(−9 &lt; −2\\) and Step 3 follows from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r3-D",
        "description": "Chose Step 4: So \\(−\\frac{3}{5} &lt; −\\frac{2}{3}\\)",
        "rootCause": "Error Location Misidentified — Applied the negative flip only at the last line, so took the \\(&lt;\\) of Step 4 as the first slip; but Step 4 repeats Step 3, and the first wrong line is Step 2, where \\(−\\frac{2}{3}\\) was scaled wrongly.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which fraction is nearest to \\(0.25\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Took the smallest difference between cross-products, \\(4 − 3 = 1\\) for \\(\\frac{1}{3}\\) against \\(12 − 10 = 2\\) for \\(\\frac{3}{10}\\); but a cross-product difference is not the gap, and \\(\\frac{1}{3} − \\frac{1}{4} = \\frac{1}{12}\\), which is more than \\(\\frac{1}{20}\\).",
        "misconceptionId": "G7-OTHER:r4-A"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.25 = \\frac{1}{4}\\), and the gaps from \\(\\frac{1}{4}\\) are \\(\\frac{3}{10} − \\frac{1}{4} = \\frac{1}{20}\\), \\(\\frac{1}{3} − \\frac{1}{4} = \\frac{1}{12}\\), \\(\\frac{1}{4} − \\frac{1}{10} = \\frac{3}{20}\\) and \\(\\frac{7}{17} − \\frac{1}{4} = \\frac{11}{68}\\), and \\(\\frac{1}{20} &lt; \\frac{1}{12} &lt; \\frac{3}{20} &lt; \\frac{11}{68}\\), so \\(\\frac{3}{10}\\) is nearest."
      },
      {
        "text": "\\(\\frac{7}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{17}\\). Took the largest denominator, \\(17\\), expecting finer pieces to land closer to \\(0.25\\); but \\(\\frac{7}{17} − \\frac{1}{4} = \\frac{11}{68}\\), and \\(\\frac{11}{68} &gt; \\frac{1}{20}\\).",
        "misconceptionId": "G7-OTHER:r4-C"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\). Took the smallest value, \\(\\frac{1}{10}\\), as closest to the small number \\(0.25\\); but \\(\\frac{1}{4} − \\frac{1}{10} = \\frac{3}{20}\\), and \\(\\frac{3}{20} &gt; \\frac{1}{20}\\).",
        "misconceptionId": "G7-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fraction closest to a benchmark.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r4-A",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the smallest difference between cross-products, \\(4 − 3 = 1\\) for \\(\\frac{1}{3}\\) against \\(12 − 10 = 2\\) for \\(\\frac{3}{10}\\); but a cross-product difference is not the gap, and \\(\\frac{1}{3} − \\frac{1}{4} = \\frac{1}{12}\\), which is more than \\(\\frac{1}{20}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:r4-C",
        "description": "Chose \\(\\frac{7}{17}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the largest denominator, \\(17\\), expecting finer pieces to land closer to \\(0.25\\); but \\(\\frac{7}{17} − \\frac{1}{4} = \\frac{11}{68}\\), and \\(\\frac{11}{68} &gt; \\frac{1}{20}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:r4-D",
        "description": "Chose \\(\\frac{1}{10}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the smallest value, \\(\\frac{1}{10}\\), as closest to the small number \\(0.25\\); but \\(\\frac{1}{4} − \\frac{1}{10} = \\frac{3}{20}\\), and \\(\\frac{3}{20} &gt; \\frac{1}{20}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Which step is first wrong? Working for \\(6 × 2\\frac{3}{8}\\): Step 1: \\(2\\frac{3}{8} = \\frac{19}{8}\\) Step 2: \\(6 × \\frac{19}{8} = 3 × \\frac{19}{8}\\) Step 3: \\(3 × \\frac{19}{8} = \\frac{57}{8}\\) Step 4: \\(\\frac{57}{8} = 7\\frac{1}{8}\\)",
    "options": [
      {
        "text": "Step 1: \\(2\\frac{3}{8} = \\frac{19}{8}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(2\\frac{3}{8} = \\frac{19}{8}\\). Doubted \\(2\\frac{3}{8} = \\frac{19}{8}\\), but \\(2 × 8 + 3 = 19\\), so the conversion holds. The first wrong line comes after it.",
        "misconceptionId": "G7-STEP:r5-A"
      },
      {
        "text": "Step 4: \\(\\frac{57}{8} = 7\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(\\frac{57}{8} = 7\\frac{1}{8}\\). Distrusted \\(\\frac{57}{8} = 7\\frac{1}{8}\\), but \\(7 × 8 + 1 = 57\\), so the conversion holds. The first wrong line is earlier.",
        "misconceptionId": "G7-STEP:r5-B"
      },
      {
        "text": "Step 3: \\(3 × \\frac{19}{8} = \\frac{57}{8}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(3 × \\frac{19}{8} = \\frac{57}{8}\\). Doubted \\(3 × \\frac{19}{8} = \\frac{57}{8}\\), but \\(3 × 19 = 57\\), so the product follows the line above. Step 2 is what changed the problem.",
        "misconceptionId": "G7-STEP:r5-C"
      },
      {
        "text": "Step 2: \\(6 × \\frac{19}{8} = 3 × \\frac{19}{8}\\)",
        "correct": true,
        "feedback": "Correct. Cancelling \\(6\\) with \\(8\\) halves both, so \\(6 × \\frac{19}{8} = 3 × \\frac{19}{4} = \\frac{57}{4}\\); Step 2 halved only the \\(6\\). Steps \\(3\\) and \\(4\\) follow from it."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying with a mixed number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r5-A",
        "description": "Chose Step 1: \\(2\\frac{3}{8} = \\frac{19}{8}\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(2\\frac{3}{8} = \\frac{19}{8}\\), but \\(2 × 8 + 3 = 19\\), so the conversion holds.",
        "remediation": "The first wrong line comes after it."
      },
      {
        "misconceptionId": "G7-STEP:r5-B",
        "description": "Chose Step 4: \\(\\frac{57}{8} = 7\\frac{1}{8}\\)",
        "rootCause": "Error Location Misidentified — Distrusted \\(\\frac{57}{8} = 7\\frac{1}{8}\\), but \\(7 × 8 + 1 = 57\\), so the conversion holds.",
        "remediation": "The first wrong line is earlier."
      },
      {
        "misconceptionId": "G7-STEP:r5-C",
        "description": "Chose Step 3: \\(3 × \\frac{19}{8} = \\frac{57}{8}\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(3 × \\frac{19}{8} = \\frac{57}{8}\\), but \\(3 × 19 = 57\\), so the product follows the line above.",
        "remediation": "Step 2 is what changed the problem."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "\\((\\frac{5}{6} − \\frac{1}{3}) ÷ \\frac{1}{9} × \\frac{4}{5}\\) = ☐",
    "options": [
      {
        "text": "\\(5\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{5}{8}\\). Did the bracket and the division correctly, \\(\\frac{1}{2} ÷ \\frac{1}{9} = \\frac{9}{2}\\), then divided by \\(\\frac{4}{5}\\) instead of multiplying: \\(\\frac{9}{2} × \\frac{5}{4} = \\frac{45}{8} = 5\\frac{5}{8}\\). The last sign is ×, so \\(\\frac{9}{2} × \\frac{4}{5} = \\frac{18}{5}\\).",
        "misconceptionId": "G7-OPSWAP:r6-A"
      },
      {
        "text": "\\(3\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(\\frac{5}{6} − \\frac{1}{3} = \\frac{5}{6} − \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}\\). Then left to right: \\(\\frac{1}{2} ÷ \\frac{1}{9} = \\frac{1}{2} × 9 = \\frac{9}{2}\\), and \\(\\frac{9}{2} × \\frac{4}{5} = \\frac{36}{10} = \\frac{18}{5} = 3\\frac{3}{5}\\)."
      },
      {
        "text": "\\(9\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(9\\frac{3}{5}\\). Subtracted tops and bottoms in the bracket, \\(5 − 1 = 4\\) and \\(6 − 3 = 3\\), which gives \\(\\frac{4}{3}\\) instead of \\(\\frac{1}{2}\\). Then \\(\\frac{4}{3} ÷ \\frac{1}{9} = 12\\) and \\(12 × \\frac{4}{5} = \\frac{48}{5} = 9\\frac{3}{5}\\). Over a common denominator \\(\\frac{5}{6} − \\frac{2}{6} = \\frac{1}{2}\\).",
        "misconceptionId": "G7-WRONGOP:r6-C"
      },
      {
        "text": "\\(\\frac{2}{45}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{45}\\). Multiplied by \\(\\frac{1}{9}\\) instead of dividing by it: \\(\\frac{1}{2} × \\frac{1}{9} = \\frac{1}{18}\\), and \\(\\frac{1}{18} × \\frac{4}{5} = \\frac{4}{90} = \\frac{2}{45}\\). Dividing by \\(\\frac{1}{9}\\) means multiplying by \\(9\\), so \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\).",
        "misconceptionId": "G7-FRACQTY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r6-A",
        "description": "Chose \\(5\\frac{5}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Did the bracket and the division correctly, \\(\\frac{1}{2} ÷ \\frac{1}{9} = \\frac{9}{2}\\), then divided by \\(\\frac{4}{5}\\) instead of multiplying: \\(\\frac{9}{2} × \\frac{5}{4} = \\frac{45}{8} = 5\\frac{5}{8}\\).",
        "remediation": "The last sign is ×, so \\(\\frac{9}{2} × \\frac{4}{5} = \\frac{18}{5}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r6-C",
        "description": "Chose \\(9\\frac{3}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted tops and bottoms in the bracket, \\(5 − 1 = 4\\) and \\(6 − 3 = 3\\), which gives \\(\\frac{4}{3}\\) instead of \\(\\frac{1}{2}\\).",
        "remediation": "Then \\(\\frac{4}{3} ÷ \\frac{1}{9} = 12\\) and \\(12 × \\frac{4}{5} = \\frac{48}{5} = 9\\frac{3}{5}\\). Over a common denominator \\(\\frac{5}{6} − \\frac{2}{6} = \\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:r6-D",
        "description": "Chose \\(\\frac{2}{45}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied by \\(\\frac{1}{9}\\) instead of dividing by it: \\(\\frac{1}{2} × \\frac{1}{9} = \\frac{1}{18}\\), and \\(\\frac{1}{18} × \\frac{4}{5} = \\frac{4}{90} = \\frac{2}{45}\\).",
        "remediation": "Dividing by \\(\\frac{1}{9}\\) means multiplying by \\(9\\), so \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Put in order, smallest first: \\(0.62\\); \\(\\frac{3}{5}\\); \\(0.65\\); \\(\\frac{5}{8}\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\); \\(0.62\\); \\(\\frac{5}{8}\\); \\(0.65\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{5} = 0.6\\) and \\(\\frac{5}{8} = 0.625\\), so the values are \\(0.62\\), \\(0.6\\), \\(0.65\\) and \\(0.625\\), and \\(0.6 &lt; 0.62 &lt; 0.625 &lt; 0.65\\), giving \\(\\frac{3}{5}\\); \\(0.62\\); \\(\\frac{5}{8}\\); \\(0.65\\)."
      },
      {
        "text": "\\(0.62\\); \\(0.65\\); \\(\\frac{5}{8}\\); \\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(0.62\\); \\(0.65\\); \\(\\frac{5}{8}\\); \\(\\frac{3}{5}\\). Worked out each fraction as the denominator divided by the numerator, \\(8 ÷ 5 = 1.6\\) for \\(\\frac{5}{8}\\), and did the same for \\(\\frac{3}{5}\\), which made both fractions bigger than \\(1\\); but \\(5 ÷ 8 = 0.625\\) and \\(3 ÷ 5 = 0.6\\), so both are less than \\(0.65\\).",
        "misconceptionId": "G7-COMPARE:r7-B"
      },
      {
        "text": "\\(0.65\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(0.65\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(\\frac{3}{5}\\). Listed the values from the largest down, but the question asks for the smallest first, and \\(\\frac{3}{5} = 0.6\\) is the smallest of the four.",
        "misconceptionId": "G7-WRONGQ:r7-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(0.65\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(0.65\\). Read the numerator of each fraction as tenths, \\(\\frac{5}{8}\\) as \\(0.5\\) and \\(\\frac{3}{5}\\) as \\(0.3\\); but \\(5 ÷ 8 = 0.625\\) and \\(3 ÷ 5 = 0.6\\), so neither is that small.",
        "misconceptionId": "G7-FRACDEC:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering a fraction with decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r7-B",
        "description": "Chose \\(0.62\\); \\(0.65\\); \\(\\frac{5}{8}\\); \\(\\frac{3}{5}\\)",
        "rootCause": "Values Not Actually Compared — Worked out each fraction as the denominator divided by the numerator, \\(8 ÷ 5 = 1.6\\) for \\(\\frac{5}{8}\\), and did the same for \\(\\frac{3}{5}\\), which made both fractions bigger than \\(1\\); but \\(5 ÷ 8 = 0.625\\) and \\(3 ÷ 5 = 0.6\\), so both are less than \\(0.65\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-WRONGQ:r7-C",
        "description": "Chose \\(0.65\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(\\frac{3}{5}\\)",
        "rootCause": "Wrong Value Reported — Listed the values from the largest down, but the question asks for the smallest first, and \\(\\frac{3}{5} = 0.6\\) is the smallest of the four.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-FRACDEC:r7-D",
        "description": "Chose \\(\\frac{3}{5}\\); \\(\\frac{5}{8}\\); \\(0.62\\); \\(0.65\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Read the numerator of each fraction as tenths, \\(\\frac{5}{8}\\) as \\(0.5\\) and \\(\\frac{3}{5}\\) as \\(0.3\\); but \\(5 ÷ 8 = 0.625\\) and \\(3 ÷ 5 = 0.6\\), so neither is that small.",
        "remediation": "A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(9 × \\frac{7}{8} &gt; 9\\)",
        "correct": false,
        "feedback": "Chose \\(9 × \\frac{7}{8} &gt; 9\\). Believed multiplication always makes the product bigger, but \\(9 × \\frac{7}{8} = \\frac{63}{8} = 7\\frac{7}{8}\\), which is less than \\(9\\).",
        "misconceptionId": "G7-COMPARE:r8-A"
      },
      {
        "text": "\\(9 × \\frac{8}{8} &lt; 9\\)",
        "correct": false,
        "feedback": "Chose \\(9 × \\frac{8}{8} &lt; 9\\). Took \\(\\frac{8}{8}\\) as a fraction smaller than \\(1\\), yet \\(\\frac{8}{8} = 1\\), so \\(9 × \\frac{8}{8} = 9\\), which is not less than \\(9\\).",
        "misconceptionId": "G7-COMPARE:r8-B"
      },
      {
        "text": "\\(9 × \\frac{7}{8} &lt; 9\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{7}{8}\\) is less than \\(1\\), so \\(9 × \\frac{7}{8} = \\frac{63}{8} = 7\\frac{7}{8}\\), which is less than \\(9\\)."
      },
      {
        "text": "\\(9 × 1\\frac{7}{8} &lt; 9\\)",
        "correct": false,
        "feedback": "Chose \\(9 × 1\\frac{7}{8} &lt; 9\\). Read \\(1\\frac{7}{8}\\) as just \\(\\frac{7}{8}\\) and dropped the whole part. But \\(1\\frac{7}{8} = \\frac{15}{8}\\), so \\(9 × \\frac{15}{8} = \\frac{135}{8} = 16\\frac{7}{8}\\), which is more than \\(9\\).",
        "misconceptionId": "G7-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a product with its factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r8-A",
        "description": "Chose \\(9 × \\frac{7}{8} &gt; 9\\)",
        "rootCause": "Values Not Actually Compared — Believed multiplication always makes the product bigger, but \\(9 × \\frac{7}{8} = \\frac{63}{8} = 7\\frac{7}{8}\\), which is less than \\(9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:r8-B",
        "description": "Chose \\(9 × \\frac{8}{8} &lt; 9\\)",
        "rootCause": "Values Not Actually Compared — Took \\(\\frac{8}{8}\\) as a fraction smaller than \\(1\\), yet \\(\\frac{8}{8} = 1\\), so \\(9 × \\frac{8}{8} = 9\\), which is not less than \\(9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-OTHER:r8-D",
        "description": "Chose \\(9 × 1\\frac{7}{8} &lt; 9\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Read \\(1\\frac{7}{8}\\) as just \\(\\frac{7}{8}\\) and dropped the whole part.",
        "remediation": "But \\(1\\frac{7}{8} = \\frac{15}{8}\\), so \\(9 × \\frac{15}{8} = \\frac{135}{8} = 16\\frac{7}{8}\\), which is more than \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(−\\frac{42}{16}\\) as a simplest-form mixed number and place it between two integers.",
    "options": [
      {
        "text": "\\(−2\\) \\(\\frac{5}{8}\\), between \\(−2\\) and \\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\) \\(\\frac{5}{8}\\), between \\(−2\\) and \\(−1\\). Simplified and converted to \\(−2\\) \\(\\frac{5}{8}\\) correctly, then took the whole part \\(−2\\) as the lower end and moved toward zero. A negative mixed number is further from zero than \\(−2\\), so it lies between \\(−3\\) and \\(−2\\).",
        "misconceptionId": "G7-NEGNUM:r9-A"
      },
      {
        "text": "\\(−2\\) \\(\\frac{5}{8}\\), between \\(−3\\) and \\(−2\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{42}{16} = −\\frac{21}{8}\\) (divide both by \\(2\\)); \\(21 ÷ 8 = 2\\) remainder \\(5\\), so \\(−2\\) \\(\\frac{5}{8}\\), past \\(−2\\) towards \\(−3\\): between \\(−3\\) and \\(−2\\)."
      },
      {
        "text": "\\(2\\frac{5}{8}\\), between \\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{8}\\), between \\(2\\) and \\(3\\). Simplified and converted correctly to \\(2\\frac{5}{8}\\) but dropped the minus sign. The number is negative, between \\(−3\\) and \\(−2\\).",
        "misconceptionId": "G7-NEGNUM:r9-C"
      },
      {
        "text": "\\(−2\\) \\(\\frac{10}{16}\\), between \\(−3\\) and \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\) \\(\\frac{10}{16}\\), between \\(−3\\) and \\(−2\\). Divided \\(42\\) by \\(16\\) to get \\(2\\) remainder \\(10\\) and wrote \\(\\frac{10}{16}\\) without simplifying. Dividing \\(10\\) and \\(16\\) by \\(2\\) gives \\(\\frac{5}{8}\\), so \\(−2\\) \\(\\frac{5}{8}\\).",
        "misconceptionId": "G7-MIXED:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying and placing an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGNUM:r9-A",
        "description": "Chose \\(−2\\) \\(\\frac{5}{8}\\), between \\(−2\\) and \\(−1\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Simplified and converted to \\(−2\\) \\(\\frac{5}{8}\\) correctly, then took the whole part \\(−2\\) as the lower end and moved toward zero.",
        "remediation": "A negative mixed number is further from zero than \\(−2\\), so it lies between \\(−3\\) and \\(−2\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:r9-C",
        "description": "Chose \\(2\\frac{5}{8}\\), between \\(2\\) and \\(3\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Simplified and converted correctly to \\(2\\frac{5}{8}\\) but dropped the minus sign.",
        "remediation": "The number is negative, between \\(−3\\) and \\(−2\\)."
      },
      {
        "misconceptionId": "G7-MIXED:r9-D",
        "description": "Chose \\(−2\\) \\(\\frac{10}{16}\\), between \\(−3\\) and \\(−2\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(42\\) by \\(16\\) to get \\(2\\) remainder \\(10\\) and wrote \\(\\frac{10}{16}\\) without simplifying.",
        "remediation": "Dividing \\(10\\) and \\(16\\) by \\(2\\) gives \\(\\frac{5}{8}\\), so \\(−2\\) \\(\\frac{5}{8}\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Which step is first wrong in working out \\(6\\frac{1}{6} − 1\\frac{5}{12}\\)? Step 1: \\(6\\frac{2}{12} − 1\\frac{5}{12}\\). Step 2: \\(4\\frac{14}{12} − 1\\frac{5}{12}\\). Step 3: \\(3\\frac{9}{12}\\). Step 4: \\(3\\frac{3}{4}\\).",
    "options": [
      {
        "text": "Step 1: \\(6\\frac{2}{12} − 1\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6\\frac{2}{12} − 1\\frac{5}{12}\\). Checked \\(\\frac{1}{6} = \\frac{2}{12}\\) and left \\(\\frac{5}{12}\\) as it is, and both are right, so the conversion in step \\(1\\) is correct.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 3: \\(3\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(3\\frac{9}{12}\\). Worked \\(4 − 1 = 3\\) and \\(14 − 5 = 9\\) and got the numbers shown, so step \\(3\\) is right for the line above; the slip is one line earlier.",
        "misconceptionId": "G7-FRACLINE:r10-B"
      },
      {
        "text": "Step 2: \\(4\\frac{14}{12} − 1\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. Borrowing \\(\\frac{12}{12}\\) takes only \\(1\\) off the whole, \\(6\\) becomes \\(5\\), not \\(4\\). The right line is \\(5\\frac{14}{12} − 1\\frac{5}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\)."
      },
      {
        "text": "Step 4: \\(3\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(3\\frac{3}{4}\\). Reduced \\(\\frac{9}{12}\\) by dividing top and bottom by \\(3\\) to get \\(\\frac{3}{4}\\), which is a correct simplification, so the error sits earlier.",
        "misconceptionId": "G7-STEP:r10-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 1: \\(6\\frac{2}{12} − 1\\frac{5}{12}\\)",
        "rootCause": "Error Location Misidentified — Checked \\(\\frac{1}{6} = \\frac{2}{12}\\) and left \\(\\frac{5}{12}\\) as it is, and both are right, so the conversion in step \\(1\\) is correct.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-FRACLINE:r10-B",
        "description": "Chose Step 3: \\(3\\frac{9}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Worked \\(4 − 1 = 3\\) and \\(14 − 5 = 9\\) and got the numbers shown, so step \\(3\\) is right for the line above; the slip is one line earlier.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G7-STEP:r10-D",
        "description": "Chose Step 4: \\(3\\frac{3}{4}\\)",
        "rootCause": "Error Location Misidentified — Reduced \\(\\frac{9}{12}\\) by dividing top and bottom by \\(3\\) to get \\(\\frac{3}{4}\\), which is a correct simplification, so the error sits earlier.",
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
  title: "Fractions — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every fractions cluster.",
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
