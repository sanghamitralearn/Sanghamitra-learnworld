// Decimals — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-decimals-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch2DecimalsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-2-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Place value and powers of ten",
  "C2": "Comparing, ordering and rounding",
  "C3": "Multiplying decimals",
  "C4": "Dividing decimals",
  "C5": "Adding, subtracting and simplifying",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "tier": "H",
    "question": "How many paise in \\(0.1\\) of ₹\\(3.40\\), plus \\(10\\) paise?",
    "options": [
      {
        "text": "\\(44\\) paise",
        "correct": true,
        "feedback": "Correct. \\(0.1 × 3.40 = 0.34\\), so \\(0.34\\) rupees is \\(34\\) paise, and \\(34 + 10 = 44\\) paise."
      },
      {
        "text": "\\(35\\) paise",
        "correct": false,
        "feedback": "Chose \\(35\\) paise. Added \\(10\\) paise to \\(340\\) paise first and then took \\(0.1\\) of the total, \\(0.1 × 350 = 35\\). The \\(10\\) paise is added after taking \\(0.1\\) of the money: \\(34 + 10 = 44\\) paise.",
        "misconceptionId": "G7-UNITCONV:w1-B"
      },
      {
        "text": "\\(350\\) paise",
        "correct": false,
        "feedback": "Chose \\(350\\) paise. Skipped taking \\(0.1\\) of the money and converted the whole ₹\\(3.40\\) to \\(340\\) paise, then added \\(10\\). \\(340 + 10 = 350\\) is ten times too much for the first part; \\(34 + 10 = 44\\) paise.",
        "misconceptionId": "G7-UNITCONV:w1-C"
      },
      {
        "text": "\\(13.4\\) paise",
        "correct": false,
        "feedback": "Chose \\(13.4\\) paise. Converted ₹\\(0.34\\) with × \\(10\\) in place of × \\(100\\), \\(0.34 × 10 = 3.4\\), then added \\(10\\). A rupee is \\(100\\) paise, so \\(0.34 × 100 = 34\\) and \\(34 + 10 = 44\\) paise.",
        "misconceptionId": "G7-UNITCONV:w1-D"
      }
    ],
    "retryHint": "Take \\(0.1\\) of the money first, change it to paise, and only then add the paise.",
    "backward": "No Stage 7 source covers taking \\(0.1\\) of an amount; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:w1-B",
        "description": "Chose \\(35\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Added \\(10\\) paise to \\(340\\) paise first and then took \\(0.1\\) of the total, \\(0.1 × 350 = 35\\).",
        "remediation": "The \\(10\\) paise is added after taking \\(0.1\\) of the money: \\(34 + 10 = 44\\) paise."
      },
      {
        "misconceptionId": "G7-UNITCONV:w1-C",
        "description": "Chose \\(350\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Skipped taking \\(0.1\\) of the money and converted the whole ₹\\(3.40\\) to \\(340\\) paise, then added \\(10\\).",
        "remediation": "\\(340 + 10 = 350\\) is ten times too much for the first part; \\(34 + 10 = 44\\) paise."
      },
      {
        "misconceptionId": "G7-UNITCONV:w1-D",
        "description": "Chose \\(13.4\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Converted ₹\\(0.34\\) with × \\(10\\) in place of × \\(100\\), \\(0.34 × 10 = 3.4\\), then added \\(10\\).",
        "remediation": "A rupee is \\(100\\) paise, so \\(0.34 × 100 = 34\\) and \\(34 + 10 = 44\\) paise."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "tier": "C",
    "question": "Rice, \\(3.6\\) kg, costs ₹\\(86.40\\). Price per kg?",
    "options": [
      {
        "text": "₹\\(240.00\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240.00\\). Moved the point in the dividend only, \\(864 ÷ 3.6 = 240\\), so ₹\\(240.00\\) per kg.",
        "misconceptionId": "G7-SHIFT10:w2-A"
      },
      {
        "text": "₹\\(24.00\\)",
        "correct": true,
        "feedback": "Correct. \\(86.4 ÷ 3.6\\) gives \\(864 ÷ 36 = 24\\), so the price is ₹\\(24.00\\) per kg."
      },
      {
        "text": "₹\\(311.04\\)",
        "correct": false,
        "feedback": "Chose ₹\\(311.04\\). Multiplied \\(86.4 × 3.6 = 311.04\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:w2-C"
      },
      {
        "text": "₹\\(82.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(82.80\\). Subtracted \\(86.40 − 3.6 = 82.80\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Price per kilogram shares the cost over the kilograms; scale both numbers by ten first.",
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w2-A",
        "description": "Chose ₹\\(240.00\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(864 ÷ 3.6 = 240\\), so ₹\\(240.00\\) per kg.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-C",
        "description": "Chose ₹\\(311.04\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(86.4 × 3.6 = 311.04\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-D",
        "description": "Chose ₹\\(82.80\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(86.40 − 3.6 = 82.80\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "Which of these rounds to \\(0.9\\) to \\(1\\) s.\\(f\\).?",
    "options": [
      {
        "text": "\\(0.95\\)",
        "correct": false,
        "feedback": "Chose \\(0.95\\). Rounded the halfway case \\(0.95\\) down to \\(0.9\\). A halfway digit rounds up, so \\(0.95\\) rounds to \\(1.0\\).",
        "misconceptionId": "G7-ROUND:w3-A"
      },
      {
        "text": "\\(0.847\\)",
        "correct": false,
        "feedback": "Chose \\(0.847\\). Rounded \\(0.847\\) in two stages, first to \\(0.85\\) and then to \\(0.9\\). Rounding in stages is wrong: the digit after the \\(8\\) is \\(4\\), so \\(0.847\\) rounds to \\(0.8\\).",
        "misconceptionId": "G7-ROUND:w3-B"
      },
      {
        "text": "\\(0.862\\)",
        "correct": true,
        "feedback": "Correct. \\(0.862\\) lies between \\(0.85\\) and \\(0.95\\), where \\(1\\) significant figure gives \\(0.9\\); the digit after the \\(8\\) is \\(6\\), so it rounds up to \\(0.9\\)."
      },
      {
        "text": "\\(0.0862\\)",
        "correct": false,
        "feedback": "Chose \\(0.0862\\). Dropped the zero after the point and read \\(0.0862\\) as \\(0.862\\). The zero holds the place, so the first figure is \\(8\\) hundredths and \\(0.0862\\) rounds to \\(0.09\\).",
        "misconceptionId": "G7-DECCOMPARE:w3-D"
      }
    ],
    "retryHint": "Find the two halfway values either side of \\(0.9\\) at one significant figure, then see which option lies between them.",
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w3-A",
        "description": "Chose \\(0.95\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(0.95\\) down to \\(0.9\\).",
        "remediation": "A halfway digit rounds up, so \\(0.95\\) rounds to \\(1.0\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w3-B",
        "description": "Chose \\(0.847\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.847\\) in two stages, first to \\(0.85\\) and then to \\(0.9\\).",
        "remediation": "Rounding in stages is wrong: the digit after the \\(8\\) is \\(4\\), so \\(0.847\\) rounds to \\(0.8\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:w3-D",
        "description": "Chose \\(0.0862\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero after the point and read \\(0.0862\\) as \\(0.862\\).",
        "remediation": "The zero holds the place, so the first figure is \\(8\\) hundredths and \\(0.0862\\) rounds to \\(0.09\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "tier": "C",
    "question": "Find \\(3.47 × 5.9 + 0.1 × 3.47\\).",
    "options": [
      {
        "text": "\\(20.573\\)",
        "correct": false,
        "feedback": "Chose \\(20.573\\). Multiplied only the first product, \\(3.47 × 5.9 = 20.473\\), and added the \\(0.1\\) without multiplying it by \\(3.47\\). Both terms are multiplied: \\(20.473 + 0.347 = 20.82\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(2.082\\)",
        "correct": false,
        "feedback": "Chose \\(2.082\\). Multiplied the digits of \\(3.47\\) by \\(6\\) and counted three decimal places from the right, giving \\(2.082\\). There are two places in \\(3.47\\), so \\(3.47 × 6 = 20.82\\).",
        "misconceptionId": "G7-ROUND:w4-B"
      },
      {
        "text": "\\(9.47\\)",
        "correct": false,
        "feedback": "Chose \\(9.47\\). Took \\(3.47\\) out as a common factor but then added it, \\(3.47 + 5.9 + 0.1 = 9.47\\), instead of multiplying by the sum. The sum \\(5.9 + 0.1 = 6\\) is multiplied: \\(3.47 × 6 = 20.82\\).",
        "misconceptionId": "G7-RATIO:w4-C"
      },
      {
        "text": "\\(20.82\\)",
        "correct": true,
        "feedback": "Correct. \\(5.9 + 0.1 = 6\\), and \\(3.47 × 6 = 20.82\\)."
      }
    ],
    "retryHint": "Spot which number appears in both products, then see whether the other two numbers combine into something simple.",
    "backward": "No Stage 7 source covers the laws of arithmetic with decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w4-A",
        "description": "Chose \\(20.573\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first product, \\(3.47 × 5.9 = 20.473\\), and added the \\(0.1\\) without multiplying it by \\(3.47\\).",
        "remediation": "Both terms are multiplied: \\(20.473 + 0.347 = 20.82\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w4-B",
        "description": "Chose \\(2.082\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the digits of \\(3.47\\) by \\(6\\) and counted three decimal places from the right, giving \\(2.082\\).",
        "remediation": "There are two places in \\(3.47\\), so \\(3.47 × 6 = 20.82\\)."
      },
      {
        "misconceptionId": "G7-RATIO:w4-C",
        "description": "Chose \\(9.47\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(3.47\\) out as a common factor but then added it, \\(3.47 + 5.9 + 0.1 = 9.47\\), instead of multiplying by the sum.",
        "remediation": "The sum \\(5.9 + 0.1 = 6\\) is multiplied: \\(3.47 × 6 = 20.82\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "tier": "C",
    "question": "\\(0.7\\) × ☐ = \\(0.35\\). Which is true of the missing number?",
    "options": [
      {
        "text": "It is less than \\(0.35\\), because a product is bigger than its factors",
        "correct": false,
        "feedback": "Chose It is less than \\(0.35\\), because a product is bigger than its factors. Assumed multiplying always makes a number bigger, so the product \\(0.35\\) must exceed the missing number. But \\(0.7\\) is below \\(1\\), so the missing number is the larger one: \\(0.35 ÷ 0.7 = 0.5\\).",
        "misconceptionId": "G7-COMPARE:w5-A"
      },
      {
        "text": "It is more than \\(0.35\\), because \\(0.7\\) is more than \\(0.35\\)",
        "correct": false,
        "feedback": "Chose It is more than \\(0.35\\), because \\(0.7\\) is more than \\(0.35\\). Compared the two printed numbers, \\(0.7\\) and \\(0.35\\), instead of the missing number with \\(0.35\\). The missing number is \\(0.35 ÷ 0.7 = 0.5\\), and the reason is that \\(0.7\\) is below \\(1\\).",
        "misconceptionId": "G7-WRONGOP:w5-B"
      },
      {
        "text": "It is equal to \\(0.35\\), because multiplying by \\(0.7\\) keeps the value",
        "correct": false,
        "feedback": "Chose It is equal to \\(0.35\\), because multiplying by \\(0.7\\) keeps the value. Treated \\(0.7\\) like \\(1\\), which leaves a number unchanged. Multiplying by \\(0.7\\) gives \\(0.7 × 0.5 = 0.35\\), so the missing number is \\(0.5\\), not \\(0.35\\).",
        "misconceptionId": "G7-OTHER:w5-C"
      },
      {
        "text": "It is more than \\(0.35\\), because \\(0.7\\) is below \\(1\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(0.35 ÷ 0.7 = 0.5\\), which is more than \\(0.35\\), because multiplying by \\(0.7\\), a number below \\(1\\), makes ☐ smaller."
      }
    ],
    "retryHint": "Divide \\(0.35\\) by \\(0.7\\) to find the missing number, then compare it with \\(0.35\\).",
    "backward": "No Stage 7 source covers a missing decimal factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w5-A",
        "description": "Chose It is less than \\(0.35\\), because a product is bigger than its factors",
        "rootCause": "Values Not Actually Compared — Assumed multiplying always makes a number bigger, so the product \\(0.35\\) must exceed the missing number.",
        "remediation": "But \\(0.7\\) is below \\(1\\), so the missing number is the larger one: \\(0.35 ÷ 0.7 = 0.5\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w5-B",
        "description": "Chose It is more than \\(0.35\\), because \\(0.7\\) is more than \\(0.35\\)",
        "rootCause": "Wrong Operation Substituted — Compared the two printed numbers, \\(0.7\\) and \\(0.35\\), instead of the missing number with \\(0.35\\).",
        "remediation": "The missing number is \\(0.35 ÷ 0.7 = 0.5\\), and the reason is that \\(0.7\\) is below \\(1\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w5-C",
        "description": "Chose It is equal to \\(0.35\\), because multiplying by \\(0.7\\) keeps the value",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated \\(0.7\\) like \\(1\\), which leaves a number unchanged.",
        "remediation": "Multiplying by \\(0.7\\) gives \\(0.7 × 0.5 = 0.35\\), so the missing number is \\(0.5\\), not \\(0.35\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Which lists ALL \\(2\\)-place decimals between \\(0.3\\) and \\(0.4\\) that round to \\(0.4\\) (\\(1\\) \\(d\\).\\(p\\).)?",
    "options": [
      {
        "text": "\\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\)",
        "correct": false,
        "feedback": "Chose \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\). Rounded the halfway case \\(0.35\\) down to \\(0.3\\); a hundredths digit of \\(5\\) rounds the tenths digit up, so \\(0.35\\) belongs on the list.",
        "misconceptionId": "G7-ROUND:w6-A"
      },
      {
        "text": "\\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\)",
        "correct": true,
        "feedback": "Correct. The \\(2\\)-place decimals between \\(0.3\\) and \\(0.4\\) are \\(0.31\\) to \\(0.39\\); those from \\(0.35\\) up round to \\(0.4\\), so the list is \\(0.35\\) to \\(0.39\\)."
      },
      {
        "text": "\\(0.31\\); \\(0.32\\); \\(0.33\\); \\(0.34\\); \\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\)",
        "correct": false,
        "feedback": "Chose \\(0.31\\); \\(0.32\\); \\(0.33\\); \\(0.34\\); \\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\). Rounded every number with a non-zero hundredths digit up to the next tenth, so \\(0.31\\) became \\(0.4\\); \\(0.31\\) to \\(0.34\\) round down to \\(0.3\\).",
        "misconceptionId": "G7-ROUND:w6-C"
      },
      {
        "text": "\\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\); \\(0.40\\)",
        "correct": false,
        "feedback": "Chose \\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\); \\(0.40\\). Added \\(0.40\\) because it rounds to \\(0.4\\), forgetting that between \\(0.3\\) and \\(0.4\\) excludes the end \\(0.4\\), and \\(0.40\\) equals \\(0.4\\).",
        "misconceptionId": "G7-ROUND:w6-D"
      }
    ],
    "retryHint": "List the \\(2\\)-place decimals in the range, round each to \\(1\\) \\(d\\).\\(p\\)., and keep those that give \\(0.4\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w6-A",
        "description": "Chose \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(0.35\\) down to \\(0.3\\); a hundredths digit of \\(5\\) rounds the tenths digit up, so \\(0.35\\) belongs on the list.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:w6-C",
        "description": "Chose \\(0.31\\); \\(0.32\\); \\(0.33\\); \\(0.34\\); \\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded every number with a non-zero hundredths digit up to the next tenth, so \\(0.31\\) became \\(0.4\\); \\(0.31\\) to \\(0.34\\) round down to \\(0.3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:w6-D",
        "description": "Chose \\(0.35\\); \\(0.36\\); \\(0.37\\); \\(0.38\\); \\(0.39\\); \\(0.40\\)",
        "rootCause": "Rounding or Significant Figures Error — Added \\(0.40\\) because it rounds to \\(0.4\\), forgetting that between \\(0.3\\) and \\(0.4\\) excludes the end \\(0.4\\), and \\(0.40\\) equals \\(0.4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "tier": "H",
    "question": "Order \\(3.4 × 10^{-2}\\); \\(0.4\\) and \\(2.9 × 10^{-3}\\) from largest to smallest.",
    "options": [
      {
        "text": "\\(0.4\\); \\(3.4 × 10^{-2}\\); \\(2.9 × 10^{-3}\\)",
        "correct": true,
        "feedback": "Correct. \\(3.4 × 10^{-2} = 0.034\\) and \\(2.9 × 10^{-3} = 0.0029\\), so the order is \\(0.4\\); \\(0.034\\); \\(0.0029\\)."
      },
      {
        "text": "\\(3.4 × 10^{-2}\\); \\(2.9 × 10^{-3}\\); \\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(3.4 × 10^{-2}\\); \\(2.9 × 10^{-3}\\); \\(0.4\\). Ordered by the coefficients alone, \\(3.4\\), \\(2.9\\) and \\(0.4\\), and ignored the powers of ten. The powers matter: \\(3.4 × 10^{-2} = 0.034\\) and \\(2.9 × 10^{-3} = 0.0029\\), both below \\(0.4\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\); \\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\); \\(0.4\\). Dropped the minus signs in the indices, so \\(3.4 × 10^{2}\\) and \\(2.9 × 10^{3}\\) looked far larger than \\(0.4\\). The minus makes each number small, so \\(0.4\\) is the largest of the three.",
        "misconceptionId": "G7-COMPARE:w7-C"
      },
      {
        "text": "\\(0.4\\); \\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\); \\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\). Swapped the two indices, so \\(3.4 × 10^{-2}\\) became \\(3.4 × 10^{-3} = 0.0034\\) and \\(2.9 × 10^{-3}\\) became \\(2.9 × 10^{-2} = 0.029\\). Each number keeps its own index: \\(3.4 × 10^{-2} = 0.034\\) is larger than \\(2.9 × 10^{-3} = 0.0029\\).",
        "misconceptionId": "G7-COMPARE:w7-D"
      }
    ],
    "retryHint": "Change each standard form number to an ordinary decimal, then compare the decimals place by place.",
    "backward": "No Stage 7 source covers negative powers of \\(10\\) and standard form; extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w7-B",
        "description": "Chose \\(3.4 × 10^{-2}\\); \\(2.9 × 10^{-3}\\); \\(0.4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the coefficients alone, \\(3.4\\), \\(2.9\\) and \\(0.4\\), and ignored the powers of ten.",
        "remediation": "The powers matter: \\(3.4 × 10^{-2} = 0.034\\) and \\(2.9 × 10^{-3} = 0.0029\\), both below \\(0.4\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w7-C",
        "description": "Chose \\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\); \\(0.4\\)",
        "rootCause": "Values Not Actually Compared — Dropped the minus signs in the indices, so \\(3.4 × 10^{2}\\) and \\(2.9 × 10^{3}\\) looked far larger than \\(0.4\\).",
        "remediation": "The minus makes each number small, so \\(0.4\\) is the largest of the three."
      },
      {
        "misconceptionId": "G7-COMPARE:w7-D",
        "description": "Chose \\(0.4\\); \\(2.9 × 10^{-3}\\); \\(3.4 × 10^{-2}\\)",
        "rootCause": "Values Not Actually Compared — Swapped the two indices, so \\(3.4 × 10^{-2}\\) became \\(3.4 × 10^{-3} = 0.0034\\) and \\(2.9 × 10^{-3}\\) became \\(2.9 × 10^{-2} = 0.029\\).",
        "remediation": "Each number keeps its own index: \\(3.4 × 10^{-2} = 0.034\\) is larger than \\(2.9 × 10^{-3} = 0.0029\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Check: \\(−1.8 − (−0.5) = −2.3\\) and \\(0.04 × 100 = 4\\). Which verdict is right?",
    "options": [
      {
        "text": "Both are true",
        "correct": false,
        "feedback": "Chose Both are true. Took away \\(0.5\\) from \\(−1.8\\), \\(−1.8 − 0.5 = −2.3\\), which matches the claim; subtracting a negative adds: \\(−1.8 − (−0.5) = −1.8 + 0.5 = −1.3\\).",
        "misconceptionId": "G7-WRONGOP:w8-A"
      },
      {
        "text": "Both are false; they equal \\(−1.3\\) and \\(0.4\\)",
        "correct": false,
        "feedback": "Chose Both are false; they equal \\(−1.3\\) and \\(0.4\\). Moved the point one place for × \\(100\\), \\(0.4\\), but × \\(100\\) moves it two places: \\(0.04 × 100 = 4\\).",
        "misconceptionId": "G7-SHIFT10:w8-B"
      },
      {
        "text": "Only the first is false; it equals \\(−1.3\\)",
        "correct": true,
        "feedback": "Correct. \\(−1.8 − (−0.5) = −1.8 + 0.5 = −1.3\\), not \\(−2.3\\), so the first claim is false; \\(0.04 × 100 = 4\\), so the second is true."
      },
      {
        "text": "Only the first is false; it equals \\(1.3\\)",
        "correct": false,
        "feedback": "Chose Only the first is false; it equals \\(1.3\\). Subtracted the sizes, \\(1.8 − 0.5 = 1.3\\), and lost the minus sign; the result stays negative: \\(−1.8 + 0.5 = −1.3\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Rewrite the subtraction of a negative as an addition and work it out, then check the second claim by moving the point.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w8-A",
        "description": "Chose Both are true",
        "rootCause": "Wrong Operation Substituted — Took away \\(0.5\\) from \\(−1.8\\), \\(−1.8 − 0.5 = −2.3\\), which matches the claim; subtracting a negative adds: \\(−1.8 − (−0.5) = −1.8 + 0.5 = −1.3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SHIFT10:w8-B",
        "description": "Chose Both are false; they equal \\(−1.3\\) and \\(0.4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place for × \\(100\\), \\(0.4\\), but × \\(100\\) moves it two places: \\(0.04 × 100 = 4\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose Only the first is false; it equals \\(1.3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the sizes, \\(1.8 − 0.5 = 1.3\\), and lost the minus sign; the result stays negative: \\(−1.8 + 0.5 = −1.3\\).",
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
    "clusterName": "Place value and powers of ten",
    "tier": "S",
    "question": "Find the missing part: \\(40\\) + ☐ + \\(0.005 = 40.085\\).",
    "options": [
      {
        "text": "\\(0.8\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\). Put the \\(8\\) in the tenths place, as the first non-zero digit after the point. The tenths digit is \\(0\\) and the \\(8\\) is in hundredths: \\(40 + 0.08 + 0.005 = 40.085\\).",
        "misconceptionId": "G7-DECPLACE:d1-A"
      },
      {
        "text": "\\(0.09\\)",
        "correct": false,
        "feedback": "Chose \\(0.09\\). Added the \\(0.005\\) to the \\(0.085\\) instead of subtracting it, giving \\(0.09\\). The \\(0.005\\) is already in the total, so it is taken away: \\(0.085 − 0.005 = 0.08\\).",
        "misconceptionId": "G7-OPSWAP:d1-B"
      },
      {
        "text": "\\(0.085\\)",
        "correct": false,
        "feedback": "Chose \\(0.085\\). Subtracted only the \\(40\\), \\(40.085 − 40 = 0.085\\), and forgot to take away the \\(0.005\\). The \\(0.005\\) is a part too, so \\(0.085 − 0.005 = 0.08\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(0.08\\)",
        "correct": true,
        "feedback": "Correct. \\(40.085 − 40 = 0.085\\), and \\(0.085 − 0.005 = 0.08\\), so \\(40 + 0.08 + 0.005 = 40.085\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d1-A",
        "description": "Chose \\(0.8\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the \\(8\\) in the tenths place, as the first non-zero digit after the point.",
        "remediation": "The tenths digit is \\(0\\) and the \\(8\\) is in hundredths: \\(40 + 0.08 + 0.005 = 40.085\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d1-B",
        "description": "Chose \\(0.09\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(0.005\\) to the \\(0.085\\) instead of subtracting it, giving \\(0.09\\).",
        "remediation": "The \\(0.005\\) is already in the total, so it is taken away: \\(0.085 − 0.005 = 0.08\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose \\(0.085\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the \\(40\\), \\(40.085 − 40 = 0.085\\), and forgot to take away the \\(0.005\\).",
        "remediation": "The \\(0.005\\) is a part too, so \\(0.085 − 0.005 = 0.08\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "tier": "S",
    "question": "☐ ÷ \\(0.4 = 1.65\\). Find ☐.",
    "options": [
      {
        "text": "\\(0.66\\)",
        "correct": true,
        "feedback": "Correct. Undo the division: ☐ = \\(1.65 × 0.4 = 0.66\\); check \\(0.66 ÷ 0.4 = 1.65\\)."
      },
      {
        "text": "\\(4.125\\)",
        "correct": false,
        "feedback": "Chose \\(4.125\\). Divided \\(1.65 ÷ 0.4 = 4.125\\) instead of multiplying to undo the division.",
        "misconceptionId": "G7-SHIFT10:d2-B"
      },
      {
        "text": "\\(6.6\\)",
        "correct": false,
        "feedback": "Chose \\(6.6\\). Multiplied \\(16.5 × 0.4 = 6.6\\), using \\(16.5\\) for \\(1.65\\) so the point sits one place too far right.",
        "misconceptionId": "G7-SHIFT10:d2-C"
      },
      {
        "text": "\\(1.25\\)",
        "correct": false,
        "feedback": "Chose \\(1.25\\). Subtracted \\(1.65 − 0.4 = 1.25\\) instead of multiplying.",
        "misconceptionId": "G7-SHIFT10:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a missing dividend when dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d2-B",
        "description": "Chose \\(4.125\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(1.65 ÷ 0.4 = 4.125\\) instead of multiplying to undo the division.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:d2-C",
        "description": "Chose \\(6.6\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(16.5 × 0.4 = 6.6\\), using \\(16.5\\) for \\(1.65\\) so the point sits one place too far right.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:d2-D",
        "description": "Chose \\(1.25\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Subtracted \\(1.65 − 0.4 = 1.25\\) instead of multiplying.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "T",
    "question": "Round \\(39.96\\) to \\(3\\) significant figures.",
    "options": [
      {
        "text": "\\(39.9\\)",
        "correct": false,
        "feedback": "Chose \\(39.9\\). Cut the number off after three figures and kept \\(39.9\\) without rounding. The next digit is \\(6\\), so \\(39.9\\) rounds up, and the \\(9\\) carries: \\(40.0\\).",
        "misconceptionId": "G7-ROUND:d3-A"
      },
      {
        "text": "\\(40.0\\)",
        "correct": true,
        "feedback": "Correct. The figures \\(3\\), \\(9\\) and \\(9\\) are followed by \\(6\\), so round up: \\(39.9 + 0.1 = 40.0\\), and the zero stays to show \\(3\\) figures."
      },
      {
        "text": "\\(39.0\\)",
        "correct": false,
        "feedback": "Chose \\(39.0\\). Rounded the last \\(9\\) up to \\(0\\) but did not carry the \\(1\\) into the \\(9\\) before it. That \\(9 + 1 = 10\\) as well, so the carry reaches the \\(3\\) and gives \\(40.0\\).",
        "misconceptionId": "G7-ROUND:d3-C"
      },
      {
        "text": "\\(39.960\\)",
        "correct": false,
        "feedback": "Chose \\(39.960\\). Rounded to \\(3\\) decimal places, \\(39.960\\), instead of \\(3\\) significant figures. The three figures are \\(3\\), \\(9\\) and \\(9\\), so the rounding stops after the first decimal place.",
        "misconceptionId": "G7-ROUND:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d3-A",
        "description": "Chose \\(39.9\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut the number off after three figures and kept \\(39.9\\) without rounding.",
        "remediation": "The next digit is \\(6\\), so \\(39.9\\) rounds up, and the \\(9\\) carries: \\(40.0\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d3-C",
        "description": "Chose \\(39.0\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the last \\(9\\) up to \\(0\\) but did not carry the \\(1\\) into the \\(9\\) before it.",
        "remediation": "That \\(9 + 1 = 10\\) as well, so the carry reaches the \\(3\\) and gives \\(40.0\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d3-D",
        "description": "Chose \\(39.960\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to \\(3\\) decimal places, \\(39.960\\), instead of \\(3\\) significant figures.",
        "remediation": "The three figures are \\(3\\), \\(9\\) and \\(9\\), so the rounding stops after the first decimal place."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "tier": "H",
    "question": "Calculate \\(−2.5 + 1.4 × (0.75 − 2.35)\\).",
    "options": [
      {
        "text": "\\(1.76\\)",
        "correct": false,
        "feedback": "Chose \\(1.76\\). Worked from left to right, \\(−2.5 + 1.4 = −1.1\\), then multiplied by the bracket, \\((−1.1) × (−1.6) = 1.76\\). The multiplication comes before the addition: \\(1.4 × (−1.6) = −2.24\\) and \\(−2.5 + (−2.24) = −4.74\\).",
        "misconceptionId": "G7-OTHER:d4-A"
      },
      {
        "text": "\\(−0.26\\)",
        "correct": false,
        "feedback": "Chose \\(−0.26\\). Took the bracket as \\(2.35 − 0.75 = 1.6\\), losing its minus sign, so \\(1.4 × 1.6 = 2.24\\) and \\(−2.5 + 2.24 = −0.26\\). The bracket is \\(0.75 − 2.35 = −1.6\\), so the product is negative.",
        "misconceptionId": "G7-OTHER:d4-B"
      },
      {
        "text": "\\(−4.74\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(0.75 − 2.35 = −1.6\\). Then \\(1.4 × (−1.6) = −2.24\\), and \\(−2.5 + (−2.24) = −4.74\\)."
      },
      {
        "text": "\\(−3.8\\)",
        "correct": false,
        "feedback": "Chose \\(−3.8\\). Ignored the bracket, so \\(1.4 × 0.75 = 1.05\\), then \\(−2.5 + 1.05 = −1.45\\) and \\(−1.45 − 2.35 = −3.8\\). The bracket is worked first: \\(0.75 − 2.35 = −1.6\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d4-A",
        "description": "Chose \\(1.76\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Worked from left to right, \\(−2.5 + 1.4 = −1.1\\), then multiplied by the bracket, \\((−1.1) × (−1.6) = 1.76\\).",
        "remediation": "The multiplication comes before the addition: \\(1.4 × (−1.6) = −2.24\\) and \\(−2.5 + (−2.24) = −4.74\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d4-B",
        "description": "Chose \\(−0.26\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the bracket as \\(2.35 − 0.75 = 1.6\\), losing its minus sign, so \\(1.4 × 1.6 = 2.24\\) and \\(−2.5 + 2.24 = −0.26\\).",
        "remediation": "The bracket is \\(0.75 − 2.35 = −1.6\\), so the product is negative."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-D",
        "description": "Chose \\(−3.8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the bracket, so \\(1.4 × 0.75 = 1.05\\), then \\(−2.5 + 1.05 = −1.45\\) and \\(−1.45 − 2.35 = −3.8\\).",
        "remediation": "The bracket is worked first: \\(0.75 − 2.35 = −1.6\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "tier": "C",
    "question": "Is \\(4.8 × 0.99\\) less than \\(4.8 × 0.9\\), and why?",
    "options": [
      {
        "text": "Yes: \\(0.99\\) has more places, so it is the smaller number",
        "correct": false,
        "feedback": "Chose Yes: \\(0.99\\) has more places, so it is the smaller number. Compared the number of places instead of the value, taking hundredths as smaller than tenths. \\(0.99\\) is \\(9\\) tenths and \\(9\\) hundredths, so it is more than \\(0.9\\), and \\(4.8 × 0.99 = 4.752\\) is more than \\(4.8 × 0.9 = 4.32\\).",
        "misconceptionId": "G7-DECCOMPARE:d5-A"
      },
      {
        "text": "No: \\(0.99\\) is more than \\(0.9\\), so its product is more",
        "correct": true,
        "feedback": "Correct. \\(0.99\\) is more than \\(0.9\\), so \\(4.8 × 0.99 = 4.752\\) is more than \\(4.8 × 0.9 = 4.32\\), and the claim \"less than\" is false."
      },
      {
        "text": "Yes: the bigger factor takes more off \\(4.8\\)",
        "correct": false,
        "feedback": "Chose Yes: the bigger factor takes more off \\(4.8\\). Treated multiplying by \\(0.99\\) as taking an amount away, so the bigger factor seemed to remove more. A factor below \\(1\\) keeps that share of \\(4.8\\): \\(4.8 × 0.99 = 4.752\\) keeps almost all of it, while \\(4.8 × 0.9 = 4.32\\) keeps less.",
        "misconceptionId": "G7-RATIO:d5-C"
      },
      {
        "text": "No: both factors are below \\(1\\), so the products are equal",
        "correct": false,
        "feedback": "Chose No: both factors are below \\(1\\), so the products are equal. Thought every factor below \\(1\\) shrinks \\(4.8\\) by the same amount, so both products agree. They shrink it by different amounts: \\(4.8 × 0.99 = 4.752\\) and \\(4.8 × 0.9 = 4.32\\).",
        "misconceptionId": "G7-RATIO:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing a product with its factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d5-A",
        "description": "Chose Yes: \\(0.99\\) has more places, so it is the smaller number",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the number of places instead of the value, taking hundredths as smaller than tenths.",
        "remediation": "\\(0.99\\) is \\(9\\) tenths and \\(9\\) hundredths, so it is more than \\(0.9\\), and \\(4.8 × 0.99 = 4.752\\) is more than \\(4.8 × 0.9 = 4.32\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d5-C",
        "description": "Chose Yes: the bigger factor takes more off \\(4.8\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Treated multiplying by \\(0.99\\) as taking an amount away, so the bigger factor seemed to remove more.",
        "remediation": "A factor below \\(1\\) keeps that share of \\(4.8\\): \\(4.8 × 0.99 = 4.752\\) keeps almost all of it, while \\(4.8 × 0.9 = 4.32\\) keeps less."
      },
      {
        "misconceptionId": "G7-RATIO:d5-D",
        "description": "Chose No: both factors are below \\(1\\), so the products are equal",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Thought every factor below \\(1\\) shrinks \\(4.8\\) by the same amount, so both products agree.",
        "remediation": "They shrink it by different amounts: \\(4.8 × 0.99 = 4.752\\) and \\(4.8 × 0.9 = 4.32\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "Round \\(6.37\\) to \\(1\\) \\(d\\).\\(p\\)., then × \\(0.07\\), answer to \\(1\\) \\(d\\).\\(p\\). First wrong step? Working: Step 1: \\(6.37 ≈ 6.4\\). Step 2: \\(6.4 × 0.07 = 4.48\\). Step 3: \\(4.48 ≈ 4.5\\).",
    "options": [
      {
        "text": "Step 1: \\(6.37 ≈ 6.4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6.37 ≈ 6.4\\). Rounded \\(6.37\\) down to \\(6.3\\) by cutting off the \\(7\\), but \\(7\\) is above \\(5\\) so the \\(3\\) rounds up, and \\(6.37\\) is \\(6.4\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-ROUND:d6-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Multiplied \\(64 × 7 = 448\\) and was satisfied that the digits matched; but \\(6.4 × 0.07\\) has \\(1 + 2 = 3\\) places, so the product is \\(0.448\\), not \\(4.48\\).",
        "misconceptionId": "G7-OTHER:d6-B"
      },
      {
        "text": "Step 3: \\(4.48 ≈ 4.5\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(4.48 ≈ 4.5\\). Rounded \\(4.48\\) down to \\(4.4\\) by cutting off the \\(8\\); \\(8\\) is above \\(5\\), so \\(4.48\\) rounds to \\(4.5\\) and the step is correct.",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "Step 2: \\(6.4 × 0.07 = 4.48\\)",
        "correct": true,
        "feedback": "Correct. \\(64 × 7 = 448\\) and the factors have \\(1 + 2 = 3\\) places, so \\(6.4 × 0.07 = 0.448\\), not \\(4.48\\); Step 1 and Step 3 round correctly."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d6-A",
        "description": "Chose Step 1: \\(6.37 ≈ 6.4\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(6.37\\) down to \\(6.3\\) by cutting off the \\(7\\), but \\(7\\) is above \\(5\\) so the \\(3\\) rounds up, and \\(6.37\\) is \\(6.4\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-OTHER:d6-B",
        "description": "Chose No step is wrong",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(64 × 7 = 448\\) and was satisfied that the digits matched; but \\(6.4 × 0.07\\) has \\(1 + 2 = 3\\) places, so the product is \\(0.448\\), not \\(4.48\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose Step 3: \\(4.48 ≈ 4.5\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.48\\) down to \\(4.4\\) by cutting off the \\(8\\); \\(8\\) is above \\(5\\), so \\(4.48\\) rounds to \\(4.5\\) and the step is correct.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "tier": "S",
    "question": "Write \\(0.00607\\) in standard form.",
    "options": [
      {
        "text": "\\(6.07 × 10^{-3}\\)",
        "correct": true,
        "feedback": "Correct. The point moves three places right to give \\(6.07\\), so \\(0.00607 = 6.07 × 10^{-3}\\)."
      },
      {
        "text": "\\(6.7 × 10^{-3}\\)",
        "correct": false,
        "feedback": "Chose \\(6.7 × 10^{-3}\\). Dropped the zero inside the coefficient and wrote \\(6.7\\) in place of \\(6.07\\). The zero is a digit of the number: \\(6.07 × 10^{-3} = 0.00607\\).",
        "misconceptionId": "G7-DECCOMPARE:d7-B"
      },
      {
        "text": "\\(6.07 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(6.07 × 10^{3}\\). Wrote a positive index, ignoring that the number is smaller than \\(1\\). A number below \\(1\\) needs a negative index, and \\(6.07 × 10^{-3} = 0.00607\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(6.07 × 10^{-2}\\)",
        "correct": false,
        "feedback": "Chose \\(6.07 × 10^{-2}\\). Counted two places from the point to the \\(6\\), one place fewer than needed. The \\(6\\) is in the thousandths place, three places along, and \\(6.07 × 10^{-3} = 0.00607\\).",
        "misconceptionId": "G7-SHIFT10:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers standard form of a small number; extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d7-B",
        "description": "Chose \\(6.7 × 10^{-3}\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero inside the coefficient and wrote \\(6.7\\) in place of \\(6.07\\).",
        "remediation": "The zero is a digit of the number: \\(6.07 × 10^{-3} = 0.00607\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-C",
        "description": "Chose \\(6.07 × 10^{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote a positive index, ignoring that the number is smaller than \\(1\\).",
        "remediation": "A number below \\(1\\) needs a negative index, and \\(6.07 × 10^{-3} = 0.00607\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d7-D",
        "description": "Chose \\(6.07 × 10^{-2}\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Counted two places from the point to the \\(6\\), one place fewer than needed.",
        "remediation": "The \\(6\\) is in the thousandths place, three places along, and \\(6.07 × 10^{-3} = 0.00607\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "tier": "C",
    "question": "Which step is first wrong? Step 1: \\(0.756 ÷ 0.9 = 7.56 ÷ 9\\); Step 2: the digits \\(756 ÷ 9\\) give \\(84\\); Step 3: so \\(0.756 ÷ 0.9 = 8.4\\).",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Rejected Step 2, thinking the point may not be dropped from \\(7.56\\), yet \\(9 × 84 = 756\\) is true.",
        "misconceptionId": "G7-STEP:d8-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Judged Step 1 wrong, thinking both points must move two places; one place each keeps the quotient, and \\(7.56 ÷ 9 = 0.84\\) as \\(0.756 ÷ 0.9 = 0.84\\).",
        "misconceptionId": "G7-STEP:d8-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right, but \\(7.56 ÷ 9 = 0.84\\), so \\(8.4\\) has the point misplaced; \\(0.756\\) is below \\(0.9\\), so the quotient is below \\(1\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted all lines after matching the digits \\(84\\), and never noticed that \\(0.756\\) is smaller than \\(0.9\\), so the quotient is below \\(1\\).",
        "misconceptionId": "G7-COMPARE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d8-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Rejected Step 2, thinking the point may not be dropped from \\(7.56\\), yet \\(9 × 84 = 756\\) is true.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d8-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Judged Step 1 wrong, thinking both points must move two places; one place each keeps the quotient, and \\(7.56 ÷ 9 = 0.84\\) as \\(0.756 ÷ 0.9 = 0.84\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-COMPARE:d8-D",
        "description": "Chose No step is wrong",
        "rootCause": "Values Not Actually Compared — Accepted all lines after matching the digits \\(84\\), and never noticed that \\(0.756\\) is smaller than \\(0.9\\), so the quotient is below \\(1\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "Which step is first wrong? Round \\(0.04583\\) to \\(2\\) s.\\(f\\). Step 1: The zeros before the \\(4\\) do not count, so the first figure is \\(4\\). Step 2: The second figure is \\(5\\), so the digit to check is \\(8\\). Step 3: \\(8\\) is \\(5\\) or more, so the \\(4\\) rounds up to \\(5\\). Step 4: The answer is \\(0.055\\).",
    "options": [
      {
        "text": "Step 1: where the figures start",
        "correct": false,
        "feedback": "Chose Step 1: where the figures start. Counted the zeros after the point as figures, so doubted that the first figure is \\(4\\). Leading zeros only hold the place, so the first figure is the \\(4\\).",
        "misconceptionId": "G7-DECPLACE:d9-A"
      },
      {
        "text": "Step 3: the figure that rounds up",
        "correct": true,
        "feedback": "Correct. Step 3 raises the \\(4\\), the first figure, when the \\(5\\) is the last kept figure. The \\(5\\) rounds up to \\(6\\), so the answer is \\(0.046\\)."
      },
      {
        "text": "Step 2: the digit to check",
        "correct": false,
        "feedback": "Chose Step 2: the digit to check. Looked at the last digit, \\(3\\), as the one to check. The check digit is the one right after the second figure, which is the \\(8\\).",
        "misconceptionId": "G7-DECCOMPARE:d9-C"
      },
      {
        "text": "Step 4: the written answer",
        "correct": false,
        "feedback": "Chose Step 4: the written answer. Picked the step where the wrong answer is written, not where the error began. \\(0.055\\) follows from Step 3, so the first wrong step is earlier.",
        "misconceptionId": "G7-STEP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d9-A",
        "description": "Chose Step 1: where the figures start",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the zeros after the point as figures, so doubted that the first figure is \\(4\\).",
        "remediation": "Leading zeros only hold the place, so the first figure is the \\(4\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d9-C",
        "description": "Chose Step 2: the digit to check",
        "rootCause": "Decimals Compared as Whole Numbers — Looked at the last digit, \\(3\\), as the one to check.",
        "remediation": "The check digit is the one right after the second figure, which is the \\(8\\)."
      },
      {
        "misconceptionId": "G7-STEP:d9-D",
        "description": "Chose Step 4: the written answer",
        "rootCause": "Error Location Misidentified — Picked the step where the wrong answer is written, not where the error began.",
        "remediation": "\\(0.055\\) follows from Step 3, so the first wrong step is earlier."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "tier": "T",
    "question": "Work out \\(9.62 − (3.8 − 1.45)\\).",
    "options": [
      {
        "text": "\\(7.27\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(3.8 − 1.45 = 2.35\\), and \\(9.62 − 2.35 = 7.27\\). Removing the bracket needs \\(9.62 − 3.8 + 1.45 = 7.27\\)."
      },
      {
        "text": "\\(11.97\\)",
        "correct": false,
        "feedback": "Chose \\(11.97\\). Took the bracket as \\(1.45 − 3.8 = −2.35\\), then subtracted that, \\(9.62 − (−2.35) = 11.97\\). The bracket is \\(3.8 − 1.45 = 2.35\\), and \\(9.62 − 2.35 = 7.27\\).",
        "misconceptionId": "G7-OTHER:d10-B"
      },
      {
        "text": "\\(7.99\\)",
        "correct": false,
        "feedback": "Chose \\(7.99\\). Read \\(3.8\\) as \\(3.08\\), so \\(3.08 − 1.45 = 1.63\\) and \\(9.62 − 1.63 = 7.99\\). The \\(8\\) is \\(8\\) tenths: \\(3.80 − 1.45 = 2.35\\) and \\(9.62 − 2.35 = 7.27\\).",
        "misconceptionId": "G7-DECPLACE:d10-C"
      },
      {
        "text": "\\(4.37\\)",
        "correct": false,
        "feedback": "Chose \\(4.37\\). Removed the bracket without changing the sign of \\(1.45\\), so \\(9.62 − 3.8 − 1.45 = 4.37\\). The minus before the bracket reverses both terms: \\(9.62 − 3.8 + 1.45 = 7.27\\).",
        "misconceptionId": "G7-SHIFT10:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the laws of arithmetic with decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d10-B",
        "description": "Chose \\(11.97\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the bracket as \\(1.45 − 3.8 = −2.35\\), then subtracted that, \\(9.62 − (−2.35) = 11.97\\).",
        "remediation": "The bracket is \\(3.8 − 1.45 = 2.35\\), and \\(9.62 − 2.35 = 7.27\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d10-C",
        "description": "Chose \\(7.99\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(3.8\\) as \\(3.08\\), so \\(3.08 − 1.45 = 1.63\\) and \\(9.62 − 1.63 = 7.99\\).",
        "remediation": "The \\(8\\) is \\(8\\) tenths: \\(3.80 − 1.45 = 2.35\\) and \\(9.62 − 2.35 = 7.27\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d10-D",
        "description": "Chose \\(4.37\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Removed the bracket without changing the sign of \\(1.45\\), so \\(9.62 − 3.8 − 1.45 = 4.37\\).",
        "remediation": "The minus before the bracket reverses both terms: \\(9.62 − 3.8 + 1.45 = 7.27\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "tier": "C",
    "question": "Work out \\(0.8 × 0.35 × 0.5\\).",
    "options": [
      {
        "text": "\\(1.4\\)",
        "correct": false,
        "feedback": "Chose \\(1.4\\). Multiplied \\(0.8 × 0.35 = 0.28\\) correctly, then multiplied \\(28 × 5 = 140\\) and pointed off two places, the larger count, to get \\(1.4\\) after dropping the zero. The counts add, \\(2 + 1 = 3\\), so \\(140\\) becomes \\(0.14\\).",
        "misconceptionId": "G7-SHIFT10:d11-A"
      },
      {
        "text": "\\(0.78\\)",
        "correct": false,
        "feedback": "Chose \\(0.78\\). Found \\(0.8 × 0.35 = 0.28\\) and then added \\(0.28 + 0.5 = 0.78\\) instead of multiplying again. The second step is \\(0.28 × 0.5 = 0.14\\).",
        "misconceptionId": "G7-SHIFT10:d11-B"
      },
      {
        "text": "\\(0.175\\)",
        "correct": false,
        "feedback": "Chose \\(0.175\\). Left out the first factor \\(0.8\\) and multiplied only \\(0.35 × 0.5 = 0.175\\). All three factors are used: \\(0.8 × 0.35 = 0.28\\), then \\(0.28 × 0.5 = 0.14\\).",
        "misconceptionId": "G7-RATIO:d11-C"
      },
      {
        "text": "\\(0.14\\)",
        "correct": true,
        "feedback": "Correct. \\(0.8 × 0.35 = 0.28\\), because \\(8 × 35 = 280\\) with \\(1 + 2 = 3\\) places, and \\(0.28 × 0.5 = 0.14\\), because \\(28 × 5 = 140\\) with \\(2 + 1 = 3\\) places."
      }
    ],
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d11-A",
        "description": "Chose \\(1.4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(0.8 × 0.35 = 0.28\\) correctly, then multiplied \\(28 × 5 = 140\\) and pointed off two places, the larger count, to get \\(1.4\\) after dropping the zero.",
        "remediation": "The counts add, \\(2 + 1 = 3\\), so \\(140\\) becomes \\(0.14\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-B",
        "description": "Chose \\(0.78\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Found \\(0.8 × 0.35 = 0.28\\) and then added \\(0.28 + 0.5 = 0.78\\) instead of multiplying again.",
        "remediation": "The second step is \\(0.28 × 0.5 = 0.14\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d11-C",
        "description": "Chose \\(0.175\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Left out the first factor \\(0.8\\) and multiplied only \\(0.35 × 0.5 = 0.175\\).",
        "remediation": "All three factors are used: \\(0.8 × 0.35 = 0.28\\), then \\(0.28 × 0.5 = 0.14\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Between \\(0.3\\) and \\(0.4\\), rounds to \\(0.4\\) (\\(1\\) \\(d\\).\\(p\\).), and ÷ \\(0.1\\) gives under \\(3.8\\). Which?",
    "options": [
      {
        "text": "\\(0.39\\)",
        "correct": false,
        "feedback": "Chose \\(0.39\\). Divided \\(0.39\\) by \\(0.1\\) by moving the point left, \\(0.039\\), which is under \\(3.8\\); but ÷ \\(0.1\\) moves it right, \\(0.39 ÷ 0.1 = 3.9\\), which is above \\(3.8\\).",
        "misconceptionId": "G7-DECPLACE:d12-A"
      },
      {
        "text": "\\(0.33\\)",
        "correct": false,
        "feedback": "Chose \\(0.33\\). Rounded \\(0.33\\) up to \\(0.4\\) because a digit follows the tenths place; the hundredths digit \\(3\\) is below \\(5\\), so \\(0.33\\) rounds to \\(0.3\\).",
        "misconceptionId": "G7-ROUND:d12-B"
      },
      {
        "text": "\\(0.36\\)",
        "correct": true,
        "feedback": "Correct. \\(0.36\\) is between \\(0.3\\) and \\(0.4\\), rounds up to \\(0.4\\), and \\(0.36 ÷ 0.1 = 3.6\\), which is under \\(3.8\\); each other number breaks a clue."
      },
      {
        "text": "\\(0.41\\)",
        "correct": false,
        "feedback": "Chose \\(0.41\\). Checked only that \\(0.41\\) rounds to \\(0.4\\) and ignored the other clues; \\(0.41\\) is above \\(0.4\\), not between \\(0.3\\) and \\(0.4\\), and \\(0.41 ÷ 0.1 = 4.1\\) is above \\(3.8\\).",
        "misconceptionId": "G7-ROUND:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d12-A",
        "description": "Chose \\(0.39\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(0.39\\) by \\(0.1\\) by moving the point left, \\(0.039\\), which is under \\(3.8\\); but ÷ \\(0.1\\) moves it right, \\(0.39 ÷ 0.1 = 3.9\\), which is above \\(3.8\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-ROUND:d12-B",
        "description": "Chose \\(0.33\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.33\\) up to \\(0.4\\) because a digit follows the tenths place; the hundredths digit \\(3\\) is below \\(5\\), so \\(0.33\\) rounds to \\(0.3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d12-D",
        "description": "Chose \\(0.41\\)",
        "rootCause": "Rounding or Significant Figures Error — Checked only that \\(0.41\\) rounds to \\(0.4\\) and ignored the other clues; \\(0.41\\) is above \\(0.4\\), not between \\(0.3\\) and \\(0.4\\), and \\(0.41 ÷ 0.1 = 4.1\\) is above \\(3.8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "tier": "H",
    "question": "Work out \\(8.4 × 0.1 ÷ 0.1 ÷ 0.01\\).",
    "options": [
      {
        "text": "\\(8.4\\)",
        "correct": false,
        "feedback": "Chose \\(8.4\\). Took the middle ÷ \\(0.1\\) as ÷ \\(10\\), so \\(0.84 ÷ 10 = 0.084\\) and the chain ended at \\(8.4\\). Dividing by \\(0.1\\) is × \\(10\\): \\(0.84 ÷ 0.1 = 8.4\\), and \\(8.4 ÷ 0.01 = 840\\).",
        "misconceptionId": "G7-OTHER:d13-A"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Took the first × \\(0.1\\) as × \\(0.01\\), so \\(8.4 × 0.01 = 0.084\\) and the chain ended at \\(84\\). The first step is \\(8.4 × 0.1 = 0.84\\), and the chain gives \\(840\\).",
        "misconceptionId": "G7-OTHER:d13-B"
      },
      {
        "text": "\\(840\\)",
        "correct": true,
        "feedback": "Correct. \\(8.4 × 0.1 = 0.84\\), then \\(0.84 ÷ 0.1 = 8.4\\), then \\(8.4 ÷ 0.01 = 840\\)."
      },
      {
        "text": "\\(804\\)",
        "correct": false,
        "feedback": "Chose \\(804\\). Shifted two places in the last step but put the placeholder zero between the \\(8\\) and the \\(4\\). The zero goes after the \\(8\\) and the \\(4\\), so \\(8.4 ÷ 0.01 = 840\\).",
        "misconceptionId": "G7-SHIFT10:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers multiplying and dividing by \\(0.1\\) and \\(0.01\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d13-A",
        "description": "Chose \\(8.4\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the middle ÷ \\(0.1\\) as ÷ \\(10\\), so \\(0.84 ÷ 10 = 0.084\\) and the chain ended at \\(8.4\\).",
        "remediation": "Dividing by \\(0.1\\) is × \\(10\\): \\(0.84 ÷ 0.1 = 8.4\\), and \\(8.4 ÷ 0.01 = 840\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d13-B",
        "description": "Chose \\(84\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the first × \\(0.1\\) as × \\(0.01\\), so \\(8.4 × 0.01 = 0.084\\) and the chain ended at \\(84\\).",
        "remediation": "The first step is \\(8.4 × 0.1 = 0.84\\), and the chain gives \\(840\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d13-D",
        "description": "Chose \\(804\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Shifted two places in the last step but put the placeholder zero between the \\(8\\) and the \\(4\\).",
        "remediation": "The zero goes after the \\(8\\) and the \\(4\\), so \\(8.4 ÷ 0.01 = 840\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "tier": "T",
    "question": "Which gives a quotient greater than \\(6.4\\)?",
    "options": [
      {
        "text": "\\(6.4 ÷ 0.8\\)",
        "correct": true,
        "feedback": "Correct. \\(6.4 ÷ 0.8 = 8\\), which is greater than \\(6.4\\), while \\(6.4 ÷ 1.6 = 4\\), \\(6.4 ÷ 3.2 = 2\\) and \\(6.4 ÷ 4 = 1.6\\) are all smaller."
      },
      {
        "text": "\\(6.4 ÷ 3.2\\)",
        "correct": false,
        "feedback": "Chose \\(6.4 ÷ 3.2\\). Worked \\(6.4 ÷ 3.2 = 2\\) correctly but took dividing by a bigger number as making a bigger quotient, so judged it greater; \\(2\\) is smaller than \\(6.4\\).",
        "misconceptionId": "G7-COMPARE:d14-B"
      },
      {
        "text": "\\(6.4 ÷ 1.6\\)",
        "correct": false,
        "feedback": "Chose \\(6.4 ÷ 1.6\\). Moved the point in the dividend only, \\(64 ÷ 1.6 = 40\\), which looks greater than \\(6.4\\); the true \\(6.4 ÷ 1.6 = 4\\) is smaller.",
        "misconceptionId": "G7-SHIFT10:d14-C"
      },
      {
        "text": "\\(6.4 ÷ 4\\)",
        "correct": false,
        "feedback": "Chose \\(6.4 ÷ 4\\). Dropped the point from the dividend, \\(64 ÷ 4 = 16\\), which looks greater than \\(6.4\\); the true \\(6.4 ÷ 4 = 1.6\\) is smaller.",
        "misconceptionId": "G7-DECPLACE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d14-B",
        "description": "Chose \\(6.4 ÷ 3.2\\)",
        "rootCause": "Values Not Actually Compared — Worked \\(6.4 ÷ 3.2 = 2\\) correctly but took dividing by a bigger number as making a bigger quotient, so judged it greater; \\(2\\) is smaller than \\(6.4\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-SHIFT10:d14-C",
        "description": "Chose \\(6.4 ÷ 1.6\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(64 ÷ 1.6 = 40\\), which looks greater than \\(6.4\\); the true \\(6.4 ÷ 1.6 = 4\\) is smaller.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-DECPLACE:d14-D",
        "description": "Chose \\(6.4 ÷ 4\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the point from the dividend, \\(64 ÷ 4 = 16\\), which looks greater than \\(6.4\\); the true \\(6.4 ÷ 4 = 1.6\\) is smaller.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "Which is true about \\(−0.4\\) and \\(−0.35\\), and why?",
    "options": [
      {
        "text": "\\(−0.4 &gt; −0.35\\), as \\(0.4\\) is greater than \\(0.35\\)",
        "correct": false,
        "feedback": "Chose \\(−0.4 &gt; −0.35\\), as \\(0.4\\) is greater than \\(0.35\\). Took the greater absolute value as the greater number, since \\(0.4 &gt; 0.35\\), and kept the sign. Below zero the larger absolute value is further from zero, so \\(−0.4 &lt; −0.35\\).",
        "misconceptionId": "G7-DECPLACE:d15-A"
      },
      {
        "text": "\\(−0.4 &gt; −0.35\\), as \\(0.35\\) is greater than \\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(−0.4 &gt; −0.35\\), as \\(0.35\\) is greater than \\(0.4\\). Took \\(0.35\\) as larger than \\(0.4\\) because \\(35 &gt; 4\\), a longer numeral being larger, and then reversed for the minus signs. As hundredths \\(0.40 &gt; 0.35\\), so \\(−0.4 &lt; −0.35\\).",
        "misconceptionId": "G7-DECCOMPARE:d15-B"
      },
      {
        "text": "\\(−0.4 &lt; −0.35\\), as \\(4\\) is less than \\(35\\)",
        "correct": false,
        "feedback": "Chose \\(−0.4 &lt; −0.35\\), as \\(4\\) is less than \\(35\\). Reached the right verdict for a wrong reason, comparing \\(4\\) with \\(35\\) as whole numbers. The reason is place value: \\(0.4 = 0.40\\) is \\(40\\) hundredths, more than \\(35\\), so \\(−0.4\\) is further below zero.",
        "misconceptionId": "G7-DECCOMPARE:d15-C"
      },
      {
        "text": "\\(−0.4 &lt; −0.35\\), as \\(−0.4\\) is further below zero",
        "correct": true,
        "feedback": "Correct. \\(0.4 = 0.40\\) is \\(40\\) hundredths and \\(0.35\\) is \\(35\\) hundredths, so \\(−0.4\\) is further below zero than \\(−0.35\\), and \\(−0.4 &lt; −0.35\\)."
      }
    ],
    "backward": "No Stage 7 source covers negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d15-A",
        "description": "Chose \\(−0.4 &gt; −0.35\\), as \\(0.4\\) is greater than \\(0.35\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the greater absolute value as the greater number, since \\(0.4 &gt; 0.35\\), and kept the sign.",
        "remediation": "Below zero the larger absolute value is further from zero, so \\(−0.4 &lt; −0.35\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d15-B",
        "description": "Chose \\(−0.4 &gt; −0.35\\), as \\(0.35\\) is greater than \\(0.4\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Took \\(0.35\\) as larger than \\(0.4\\) because \\(35 &gt; 4\\), a longer numeral being larger, and then reversed for the minus signs.",
        "remediation": "As hundredths \\(0.40 &gt; 0.35\\), so \\(−0.4 &lt; −0.35\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d15-C",
        "description": "Chose \\(−0.4 &lt; −0.35\\), as \\(4\\) is less than \\(35\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Reached the right verdict for a wrong reason, comparing \\(4\\) with \\(35\\) as whole numbers.",
        "remediation": "The reason is place value: \\(0.4 = 0.40\\) is \\(40\\) hundredths, more than \\(35\\), so \\(−0.4\\) is further below zero."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "tier": "S",
    "question": "Find \\(6.8 × 9.9\\).",
    "options": [
      {
        "text": "\\(68.68\\)",
        "correct": false,
        "feedback": "Chose \\(68.68\\). Treated \\(9.9\\) as \\(10 + 0.1\\) and added, \\(68 + 0.68 = 68.68\\). Since \\(9.9\\) is below \\(10\\), subtract: \\(68 − 0.68 = 67.32\\).",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "\\(67.32\\)",
        "correct": true,
        "feedback": "Correct. \\(9.9\\) is \\(0.1\\) below \\(10\\), so \\(6.8 × 10 − 6.8 × 0.1 = 68 − 0.68 = 67.32\\)."
      },
      {
        "text": "\\(67.9\\)",
        "correct": false,
        "feedback": "Chose \\(67.9\\). Took \\(9.9\\) as \\(10 − 0.1\\) but subtracted only \\(0.1\\), \\(68 − 0.1 = 67.9\\), not \\(6.8 × 0.1\\). The \\(0.1\\) also multiplies: \\(68 − 0.68 = 67.32\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(61.2\\)",
        "correct": false,
        "feedback": "Chose \\(61.2\\). Treated \\(9.9\\) as \\(10 − 1\\) and subtracted one lot of \\(6.8\\), \\(68 − 6.8 = 61.2\\). The gap is \\(0.1\\), so subtract \\(6.8 × 0.1 = 0.68\\): \\(68 − 0.68 = 67.32\\).",
        "misconceptionId": "G7-OTHER:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers making a multiplication easier by compensating; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose \\(68.68\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated \\(9.9\\) as \\(10 + 0.1\\) and added, \\(68 + 0.68 = 68.68\\).",
        "remediation": "Since \\(9.9\\) is below \\(10\\), subtract: \\(68 − 0.68 = 67.32\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-C",
        "description": "Chose \\(67.9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(9.9\\) as \\(10 − 0.1\\) but subtracted only \\(0.1\\), \\(68 − 0.1 = 67.9\\), not \\(6.8 × 0.1\\).",
        "remediation": "The \\(0.1\\) also multiplies: \\(68 − 0.68 = 67.32\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d16-D",
        "description": "Chose \\(61.2\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated \\(9.9\\) as \\(10 − 1\\) and subtracted one lot of \\(6.8\\), \\(68 − 6.8 = 61.2\\).",
        "remediation": "The gap is \\(0.1\\), so subtract \\(6.8 × 0.1 = 0.68\\): \\(68 − 0.68 = 67.32\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "tier": "H",
    "question": "Which step is first wrong? \\(0.65 × 1.4\\): Step 1: \\(65 × 14 = 910\\). Step 2: \\(2 + 1 = 3\\) places. Step 3: count \\(3\\) places from the left in \\(910\\): \\(9.10\\). Step 4: so \\(0.65 × 1.4 = 9.1\\).",
    "options": [
      {
        "text": "Step 3: count \\(3\\) places from the left in \\(910\\): \\(9.10\\)",
        "correct": true,
        "feedback": "Correct. The places are counted from the right of \\(910\\), so \\(3\\) places give \\(0.91\\); counting from the left gave \\(9.10\\). Step 3 is the first wrong step, and Step 4 only copies it."
      },
      {
        "text": "Step 2: \\(2 + 1 = 3\\) places",
        "correct": false,
        "feedback": "Chose Step 2: \\(2 + 1 = 3\\) places. Counted only the larger of the two place counts, \\(2\\), and doubted the \\(3\\). The places of both factors add: \\(0.65\\) has \\(2\\), \\(1.4\\) has \\(1\\), so \\(2 + 1 = 3\\).",
        "misconceptionId": "G7-SHIFT10:d17-B"
      },
      {
        "text": "Step 1: \\(65 × 14 = 910\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(65 × 14 = 910\\). Expected the digit product to be small, since \\(0.65 × 1.4\\) is about \\(1\\), and rejected \\(910\\). The points are ignored for the digits, so \\(65 × 14 = 910\\) is right; the point comes back at the end.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "Step 4: so \\(0.65 × 1.4 = 9.1\\)",
        "correct": false,
        "feedback": "Chose Step 4: so \\(0.65 × 1.4 = 9.1\\). Saw that \\(9.1\\) is far too big for \\(0.65 × 1.4\\) and blamed the last line, which only copies the result of Step 3. The fault is earlier, in how Step 3 placed the point.",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers placing the point in a decimal × decimal product; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d17-B",
        "description": "Chose Step 2: \\(2 + 1 = 3\\) places",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Counted only the larger of the two place counts, \\(2\\), and doubted the \\(3\\).",
        "remediation": "The places of both factors add: \\(0.65\\) has \\(2\\), \\(1.4\\) has \\(1\\), so \\(2 + 1 = 3\\)."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 1: \\(65 × 14 = 910\\)",
        "rootCause": "Error Location Misidentified — Expected the digit product to be small, since \\(0.65 × 1.4\\) is about \\(1\\), and rejected \\(910\\).",
        "remediation": "The points are ignored for the digits, so \\(65 × 14 = 910\\) is right; the point comes back at the end."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose Step 4: so \\(0.65 × 1.4 = 9.1\\)",
        "rootCause": "Error Location Misidentified — Saw that \\(9.1\\) is far too big for \\(0.65 × 1.4\\) and blamed the last line, which only copies the result of Step 3.",
        "remediation": "The fault is earlier, in how Step 3 placed the point."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Claim: ÷ \\(0.1\\) then rounding always matches rounding then ÷ \\(0.1\\) (nearest whole). True?",
    "options": [
      {
        "text": "True; \\(3.04\\) gives \\(30\\) either way",
        "correct": false,
        "feedback": "Chose True; \\(3.04\\) gives \\(30\\) either way. Tested one number that happens to agree and let it stand for all; \\(3.04 ÷ 0.1 = 30.4\\) rounds to \\(30\\) and \\(3 ÷ 0.1 = 30\\), but \\(2.46\\) breaks the claim.",
        "misconceptionId": "G7-ROUND:d18-A"
      },
      {
        "text": "False; \\(2.46\\) gives \\(24.6\\) one way and \\(2\\) the other",
        "correct": false,
        "feedback": "Chose False; \\(2.46\\) gives \\(24.6\\) one way and \\(2\\) the other. Stopped the second way after rounding to \\(2\\) without dividing by \\(0.1\\), and left \\(24.6\\) unrounded; finished, the two ways give \\(25\\) and \\(20\\).",
        "misconceptionId": "G7-ROUND:d18-B"
      },
      {
        "text": "False; \\(2.46\\) gives \\(25\\) one way and \\(20\\) the other",
        "correct": true,
        "feedback": "Correct. \\(2.46 ÷ 0.1 = 24.6\\), which rounds to \\(25\\); rounding first gives \\(2\\) and \\(2 ÷ 0.1 = 20\\), so the two orders differ."
      },
      {
        "text": "True; ÷ \\(0.1\\) just multiplies by \\(10\\), so the order cannot matter",
        "correct": false,
        "feedback": "Chose True; ÷ \\(0.1\\) just multiplies by \\(10\\), so the order cannot matter. Changed ÷ \\(0.1\\) into × \\(10\\) correctly but treated the rounding as unaffected by it; rounding first drops \\(0.46\\) of \\(2.46\\), and × \\(10\\) makes that a gap of \\(4.6\\): \\(2 ÷ 0.1 = 20\\), while \\(2.46 ÷ 0.1 = 24.6\\) rounds to \\(25\\).",
        "misconceptionId": "G7-ROUND:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers rounding combined with ÷ \\(0.1\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d18-A",
        "description": "Chose True; \\(3.04\\) gives \\(30\\) either way",
        "rootCause": "Rounding or Significant Figures Error — Tested one number that happens to agree and let it stand for all; \\(3.04 ÷ 0.1 = 30.4\\) rounds to \\(30\\) and \\(3 ÷ 0.1 = 30\\), but \\(2.46\\) breaks the claim.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d18-B",
        "description": "Chose False; \\(2.46\\) gives \\(24.6\\) one way and \\(2\\) the other",
        "rootCause": "Rounding or Significant Figures Error — Stopped the second way after rounding to \\(2\\) without dividing by \\(0.1\\), and left \\(24.6\\) unrounded; finished, the two ways give \\(25\\) and \\(20\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d18-D",
        "description": "Chose True; ÷ \\(0.1\\) just multiplies by \\(10\\), so the order cannot matter",
        "rootCause": "Rounding or Significant Figures Error — Changed ÷ \\(0.1\\) into × \\(10\\) correctly but treated the rounding as unaffected by it; rounding first drops \\(0.46\\) of \\(2.46\\), and × \\(10\\) makes that a gap of \\(4.6\\): \\(2 ÷ 0.1 = 20\\), while \\(2.46 ÷ 0.1 = 24.6\\) rounds to \\(25\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "Which number rounds to \\(2.4\\) to \\(2\\) s.\\(f\\). and to \\(2.45\\) to \\(3\\) s.\\(f\\).?",
    "options": [
      {
        "text": "\\(2.442\\)",
        "correct": false,
        "feedback": "Chose \\(2.442\\). Checked only that \\(2.442\\) rounds to \\(2.4\\) at \\(2\\) significant figures and never tested \\(3\\). At \\(3\\) significant figures \\(2.442\\) is \\(2.44\\), not \\(2.45\\).",
        "misconceptionId": "G7-ROUND:d19-A"
      },
      {
        "text": "\\(2.45\\)",
        "correct": false,
        "feedback": "Chose \\(2.45\\). Rounded the halfway case \\(2.45\\) down to \\(2.4\\). A halfway digit rounds up, so \\(2.45\\) rounds to \\(2.5\\) at \\(2\\) significant figures.",
        "misconceptionId": "G7-ROUND:d19-B"
      },
      {
        "text": "\\(2.4449\\)",
        "correct": false,
        "feedback": "Chose \\(2.4449\\). Rounded \\(2.4449\\) in stages, first to \\(2.445\\) and then to \\(2.45\\). Rounding in stages is wrong: the digit after the third figure is \\(4\\), so \\(2.4449\\) rounds to \\(2.44\\).",
        "misconceptionId": "G7-ROUND:d19-C"
      },
      {
        "text": "\\(2.447\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) s.\\(f\\). giving \\(2.45\\) needs \\(2.445\\) up to just below \\(2.455\\), and \\(2\\) s.\\(f\\). giving \\(2.4\\) needs a number below \\(2.45\\); \\(2.447\\) fits both."
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d19-A",
        "description": "Chose \\(2.442\\)",
        "rootCause": "Rounding or Significant Figures Error — Checked only that \\(2.442\\) rounds to \\(2.4\\) at \\(2\\) significant figures and never tested \\(3\\).",
        "remediation": "At \\(3\\) significant figures \\(2.442\\) is \\(2.44\\), not \\(2.45\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d19-B",
        "description": "Chose \\(2.45\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(2.45\\) down to \\(2.4\\).",
        "remediation": "A halfway digit rounds up, so \\(2.45\\) rounds to \\(2.5\\) at \\(2\\) significant figures."
      },
      {
        "misconceptionId": "G7-ROUND:d19-C",
        "description": "Chose \\(2.4449\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.4449\\) in stages, first to \\(2.445\\) and then to \\(2.45\\).",
        "remediation": "Rounding in stages is wrong: the digit after the third figure is \\(4\\), so \\(2.4449\\) rounds to \\(2.44\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "tier": "H",
    "question": "Which step is first wrong? \\(5.3 − 0.8 × (4.2 − 6.7) − 1.45\\). Check the arithmetic only. Working: Step 1: \\(4.2 − 6.7 = −2.5\\). Step 2: \\(0.8 × (−2.5) = −2\\). Step 3: \\(5.3 − (−2) = 7.3\\). Step 4: \\(7.3 − 1.45 = 6.15\\).",
    "options": [
      {
        "text": "Step 1: \\(4.2 − 6.7 = −2.5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4.2 − 6.7 = −2.5\\). Expected a positive answer and re-did it as \\(6.7 − 4.2 = 2.5\\), so \\(−2.5\\) looked wrong. But \\(4.2\\) is less than \\(6.7\\), so \\(4.2 − 6.7 = −2.5\\).",
        "misconceptionId": "G7-STEP:d20-A"
      },
      {
        "text": "Step 4: \\(7.3 − 1.45 = 6.15\\)",
        "correct": true,
        "feedback": "Correct. \\(7.30 − 1.45 = 5.85\\). Step 4 took the smaller digit from the larger in each column, \\(5 − 0 = 5\\) in the hundredths and \\(4 − 3 = 1\\) in the tenths, and wrote \\(6.15\\)."
      },
      {
        "text": "Step 3: \\(5.3 − (−2) = 7.3\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(5.3 − (−2) = 7.3\\). Re-did \\(5.3 − (−2)\\) as \\(5.3 − 2 = 3.3\\), so \\(7.3\\) looked wrong. Taking away \\(−2\\) adds \\(2\\), and \\(5.3 + 2 = 7.3\\).",
        "misconceptionId": "G7-STEP:d20-C"
      },
      {
        "text": "Step 2: \\(0.8 × (−2.5) = −2\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(0.8 × (−2.5) = −2\\). Re-did \\(0.8 × (−2.5)\\) as \\(0.8 × 2.5 = 2\\), ignoring the minus, so \\(−2\\) looked wrong. One negative factor makes the product negative, so \\(−2\\) is right.",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d20-A",
        "description": "Chose Step 1: \\(4.2 − 6.7 = −2.5\\)",
        "rootCause": "Error Location Misidentified — Expected a positive answer and re-did it as \\(6.7 − 4.2 = 2.5\\), so \\(−2.5\\) looked wrong.",
        "remediation": "But \\(4.2\\) is less than \\(6.7\\), so \\(4.2 − 6.7 = −2.5\\)."
      },
      {
        "misconceptionId": "G7-STEP:d20-C",
        "description": "Chose Step 3: \\(5.3 − (−2) = 7.3\\)",
        "rootCause": "Error Location Misidentified — Re-did \\(5.3 − (−2)\\) as \\(5.3 − 2 = 3.3\\), so \\(7.3\\) looked wrong.",
        "remediation": "Taking away \\(−2\\) adds \\(2\\), and \\(5.3 + 2 = 7.3\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose Step 2: \\(0.8 × (−2.5) = −2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Re-did \\(0.8 × (−2.5)\\) as \\(0.8 × 2.5 = 2\\), ignoring the minus, so \\(−2\\) looked wrong.",
        "remediation": "One negative factor makes the product negative, so \\(−2\\) is right."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which step is first wrong? \\(0.28 × 3.5\\): Step 1: \\(28 × 35 = 980\\). Step 2: use the \\(1\\) place of \\(3.5\\). Step 3: \\(980\\) with \\(1\\) place is \\(98\\). Step 4: so \\(0.28 × 3.5 = 98\\).",
    "options": [
      {
        "text": "Step 1: \\(28 × 35 = 980\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(28 × 35 = 980\\). Re-multiplied \\(28 × 3 = 84\\) and added \\(28 × 5 = 140\\) without shifting, got \\(224\\), and rejected \\(980\\). The \\(3\\) is \\(30\\), so \\(28 × 30 = 840\\) and \\(840 + 140 = 980\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "Step 3: \\(980\\) with \\(1\\) place is \\(98\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(980\\) with \\(1\\) place is \\(98\\). Thought writing \\(98.0\\) as \\(98\\) drops a zero that must stay, so blamed this line. Dropping a final zero after the point keeps the value; the fault is the \\(1\\) place counted in Step 2.",
        "misconceptionId": "G7-DECPLACE:r1-B"
      },
      {
        "text": "Step 2: use the \\(1\\) place of \\(3.5\\)",
        "correct": true,
        "feedback": "Correct. The places of both factors add: \\(0.28\\) has \\(2\\) places and \\(3.5\\) has \\(1\\), so \\(2 + 1 = 3\\), not only the \\(1\\) place of \\(3.5\\). With \\(3\\) places, \\(980\\) becomes \\(0.98\\)."
      },
      {
        "text": "Step 4: so \\(0.28 × 3.5 = 98\\)",
        "correct": false,
        "feedback": "Chose Step 4: so \\(0.28 × 3.5 = 98\\). Saw that \\(98\\) is far too big for \\(0.28 × 3.5\\) and blamed the last line, which only copies Step 3. The fault is the place count in Step 2: \\(2 + 1 = 3\\) places make \\(980\\) into \\(0.98\\).",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a decimal multiplication.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose Step 1: \\(28 × 35 = 980\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Re-multiplied \\(28 × 3 = 84\\) and added \\(28 × 5 = 140\\) without shifting, got \\(224\\), and rejected \\(980\\).",
        "remediation": "The \\(3\\) is \\(30\\), so \\(28 × 30 = 840\\) and \\(840 + 140 = 980\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:r1-B",
        "description": "Chose Step 3: \\(980\\) with \\(1\\) place is \\(98\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Thought writing \\(98.0\\) as \\(98\\) drops a zero that must stay, so blamed this line.",
        "remediation": "Dropping a final zero after the point keeps the value; the fault is the \\(1\\) place counted in Step 2."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose Step 4: so \\(0.28 × 3.5 = 98\\)",
        "rootCause": "Error Location Misidentified — Saw that \\(98\\) is far too big for \\(0.28 × 3.5\\) and blamed the last line, which only copies Step 3.",
        "remediation": "The fault is the place count in Step 2: \\(2 + 1 = 3\\) places make \\(980\\) into \\(0.98\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: round (\\(1\\) \\(d\\).\\(p\\).) then ÷ \\(0.1\\) always matches ÷ \\(0.1\\) then round (\\(1\\) \\(d\\).\\(p\\).). True?",
    "options": [
      {
        "text": "True; \\(0.4\\) gives \\(4\\) either way",
        "correct": false,
        "feedback": "Chose True; \\(0.4\\) gives \\(4\\) either way. Tried a number that is already rounded and let it stand for all; \\(0.4 ÷ 0.1 = 4\\) either way, but \\(0.46\\) gives \\(5\\) one way and \\(4.6\\) the other.",
        "misconceptionId": "G7-ROUND:r2-A"
      },
      {
        "text": "False; \\(0.46 ÷ 0.1 = 4.6\\) is not a whole number",
        "correct": false,
        "feedback": "Chose False; \\(0.46 ÷ 0.1 = 4.6\\) is not a whole number. Judged the claim by whether the result is whole, which is not what it compares; the two orders give \\(5\\) and \\(4.6\\), which differ, and that is why it is false.",
        "misconceptionId": "G7-COMPARE:r2-B"
      },
      {
        "text": "True; rounding only changes the last place, so the order cannot matter",
        "correct": false,
        "feedback": "Chose True; rounding only changes the last place, so the order cannot matter. Treated rounding as a tiny change, but ÷ \\(0.1\\) multiplies it by \\(10\\): rounding \\(0.46\\) to \\(0.5\\) moves it by \\(0.04\\), and \\(0.04 × 10 = 0.4\\), the gap between \\(5\\) and \\(4.6\\).",
        "misconceptionId": "G7-ROUND:r2-C"
      },
      {
        "text": "False; \\(0.46\\) gives \\(5\\) one way and \\(4.6\\) the other",
        "correct": true,
        "feedback": "Correct. Rounding first: \\(0.46\\) → \\(0.5\\) and \\(0.5 ÷ 0.1 = 5\\); dividing first: \\(0.46 ÷ 0.1 = 4.6\\), already \\(1\\) \\(d\\).\\(p\\).; \\(5\\) and \\(4.6\\) differ."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim that mixes rounding with ÷ \\(0.1\\) using a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r2-A",
        "description": "Chose True; \\(0.4\\) gives \\(4\\) either way",
        "rootCause": "Rounding or Significant Figures Error — Tried a number that is already rounded and let it stand for all; \\(0.4 ÷ 0.1 = 4\\) either way, but \\(0.46\\) gives \\(5\\) one way and \\(4.6\\) the other.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COMPARE:r2-B",
        "description": "Chose False; \\(0.46 ÷ 0.1 = 4.6\\) is not a whole number",
        "rootCause": "Values Not Actually Compared — Judged the claim by whether the result is whole, which is not what it compares; the two orders give \\(5\\) and \\(4.6\\), which differ, and that is why it is false.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-ROUND:r2-C",
        "description": "Chose True; rounding only changes the last place, so the order cannot matter",
        "rootCause": "Rounding or Significant Figures Error — Treated rounding as a tiny change, but ÷ \\(0.1\\) multiplies it by \\(10\\): rounding \\(0.46\\) to \\(0.5\\) moves it by \\(0.04\\), and \\(0.04 × 10 = 0.4\\), the gap between \\(5\\) and \\(4.6\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Pick the number that gives \\(9.1\\) to \\(2\\) s.\\(f\\). and \\(9.05\\) to \\(3\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(9.052\\)",
        "correct": true,
        "feedback": "Correct. \\(9.1\\) at \\(2\\) s.\\(f\\). needs \\(9.05\\) or more, and \\(9.05\\) at \\(3\\) s.\\(f\\). needs under \\(9.055\\), so \\(9.052\\) fits both."
      },
      {
        "text": "\\(9.047\\)",
        "correct": false,
        "feedback": "Chose \\(9.047\\). Rounds to \\(9.05\\) at \\(3\\) s.\\(f\\). but only to \\(9.0\\) at \\(2\\) s.\\(f\\)., because the third figure \\(4\\) is below \\(5\\). The \\(2\\) s.\\(f\\). value must be \\(9.1\\), so the number needs a third figure of \\(5\\) or more.",
        "misconceptionId": "G7-ROUND:r3-B"
      },
      {
        "text": "\\(9.1\\)",
        "correct": false,
        "feedback": "Chose \\(9.1\\). Gave the \\(2\\) significant figure value itself instead of a number that rounds to it. \\(9.1\\) is \\(9.10\\) at \\(3\\) significant figures, not \\(9.05\\).",
        "misconceptionId": "G7-ROUND:r3-C"
      },
      {
        "text": "\\(9.055\\)",
        "correct": false,
        "feedback": "Chose \\(9.055\\). Rounded the halfway case \\(9.055\\) down to \\(9.05\\). A halfway digit rounds up, so \\(9.055\\) rounds to \\(9.06\\) at \\(3\\) significant figures.",
        "misconceptionId": "G7-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for numbers that round to two stated values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r3-B",
        "description": "Chose \\(9.047\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounds to \\(9.05\\) at \\(3\\) s.\\(f\\). but only to \\(9.0\\) at \\(2\\) s.\\(f\\)., because the third figure \\(4\\) is below \\(5\\).",
        "remediation": "The \\(2\\) s.\\(f\\). value must be \\(9.1\\), so the number needs a third figure of \\(5\\) or more."
      },
      {
        "misconceptionId": "G7-ROUND:r3-C",
        "description": "Chose \\(9.1\\)",
        "rootCause": "Rounding or Significant Figures Error — Gave the \\(2\\) significant figure value itself instead of a number that rounds to it.",
        "remediation": "\\(9.1\\) is \\(9.10\\) at \\(3\\) significant figures, not \\(9.05\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r3-D",
        "description": "Chose \\(9.055\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(9.055\\) down to \\(9.05\\).",
        "remediation": "A halfway digit rounds up, so \\(9.055\\) rounds to \\(9.06\\) at \\(3\\) significant figures."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Write \\(8.996\\) correct to \\(3\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(8.99\\)",
        "correct": false,
        "feedback": "Chose \\(8.99\\). Cut the number off after three figures, \\(8.99\\), without rounding. The next digit is \\(6\\), so round up: \\(8.99 + 0.01 = 9.00\\).",
        "misconceptionId": "G7-ROUND:r4-A"
      },
      {
        "text": "\\(9.00\\)",
        "correct": true,
        "feedback": "Correct. The figures \\(8\\), \\(9\\) and \\(9\\) are followed by \\(6\\), so round up: \\(8.99 + 0.01 = 9.00\\), keeping the zeros to show \\(3\\) figures."
      },
      {
        "text": "\\(90.0\\)",
        "correct": false,
        "feedback": "Chose \\(90.0\\). Got the digits \\(9\\), \\(0\\) and \\(0\\) right but put the point after the second figure. The number is just under \\(9\\), so the point comes after the first digit: \\(9.00\\).",
        "misconceptionId": "G7-DECPLACE:r4-C"
      },
      {
        "text": "\\(9.996\\)",
        "correct": false,
        "feedback": "Chose \\(9.996\\). Added \\(1\\) to the first figure, \\(8\\), and left the other digits as they were. The round-up belongs to the last kept figure: \\(8.99 + 0.01 = 9.00\\), and the carry turns the 9s to zeros.",
        "misconceptionId": "G7-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding to significant figures with a carry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r4-A",
        "description": "Chose \\(8.99\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut the number off after three figures, \\(8.99\\), without rounding.",
        "remediation": "The next digit is \\(6\\), so round up: \\(8.99 + 0.01 = 9.00\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:r4-C",
        "description": "Chose \\(90.0\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Got the digits \\(9\\), \\(0\\) and \\(0\\) right but put the point after the second figure.",
        "remediation": "The number is just under \\(9\\), so the point comes after the first digit: \\(9.00\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r4-D",
        "description": "Chose \\(9.996\\)",
        "rootCause": "Rounding or Significant Figures Error — Added \\(1\\) to the first figure, \\(8\\), and left the other digits as they were.",
        "remediation": "The round-up belongs to the last kept figure: \\(8.99 + 0.01 = 9.00\\), and the carry turns the 9s to zeros."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Evaluate \\(0.9 − (−3.2 + 1.45) × 2.5\\).",
    "options": [
      {
        "text": "\\(12.525\\)",
        "correct": false,
        "feedback": "Chose \\(12.525\\). Added the sizes inside the bracket, \\(3.2 + 1.45 = 4.65\\), and kept the minus, so \\((−4.65) × 2.5 = −11.625\\) and \\(0.9 − (−11.625) = 12.525\\). The signs differ, so the sizes are subtracted: \\(3.2 − 1.45 = 1.75\\).",
        "misconceptionId": "G7-OTHER:r5-A"
      },
      {
        "text": "\\(6.625\\)",
        "correct": false,
        "feedback": "Chose \\(6.625\\). Worked from left to right, \\(0.9 − (−1.75) = 2.65\\), then multiplied, \\(2.65 × 2.5 = 6.625\\). The multiplication comes before the subtraction: \\((−1.75) × 2.5 = −4.375\\) and \\(0.9 − (−4.375) = 5.275\\).",
        "misconceptionId": "G7-OTHER:r5-B"
      },
      {
        "text": "\\(−3.475\\)",
        "correct": false,
        "feedback": "Chose \\(−3.475\\). Took away the size of the product, \\(0.9 − 4.375 = −3.475\\), treating subtracting \\(−4.375\\) as subtracting \\(4.375\\). Taking away a negative adds: \\(0.9 + 4.375 = 5.275\\).",
        "misconceptionId": "G7-WRONGOP:r5-C"
      },
      {
        "text": "\\(5.275\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(−3.2 + 1.45 = −1.75\\). Then \\((−1.75) × 2.5 = −4.375\\), and \\(0.9 − (−4.375) = 5.275\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations with negative decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r5-A",
        "description": "Chose \\(12.525\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the sizes inside the bracket, \\(3.2 + 1.45 = 4.65\\), and kept the minus, so \\((−4.65) × 2.5 = −11.625\\) and \\(0.9 − (−11.625) = 12.525\\).",
        "remediation": "The signs differ, so the sizes are subtracted: \\(3.2 − 1.45 = 1.75\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r5-B",
        "description": "Chose \\(6.625\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Worked from left to right, \\(0.9 − (−1.75) = 2.65\\), then multiplied, \\(2.65 × 2.5 = 6.625\\).",
        "remediation": "The multiplication comes before the subtraction: \\((−1.75) × 2.5 = −4.375\\) and \\(0.9 − (−4.375) = 5.275\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-C",
        "description": "Chose \\(−3.475\\)",
        "rootCause": "Wrong Operation Substituted — Took away the size of the product, \\(0.9 − 4.375 = −3.475\\), treating subtracting \\(−4.375\\) as subtracting \\(4.375\\).",
        "remediation": "Taking away a negative adds: \\(0.9 + 4.375 = 5.275\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Round \\(4.76\\) to \\(1\\) s.\\(f\\)., × \\(0.03\\), then \\(1\\) \\(d\\).\\(p\\). (halves round up). First wrong step? Working: Step 1: \\(4.76 ≈ 5\\). Step 2: \\(5 × 0.03 = 0.15\\). Step 3: \\(0.15 ≈ 0.1\\).",
    "options": [
      {
        "text": "Step 1: \\(4.76 ≈ 5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4.76 ≈ 5\\). Rounded \\(4.76\\) to \\(1\\) \\(d\\).\\(p\\)., \\(4.8\\), instead of \\(1\\) s.\\(f\\)., mixing the two; \\(1\\) s.\\(f\\). keeps one digit and the next digit \\(7\\) rounds it up to \\(5\\), so the step is correct.",
        "misconceptionId": "G7-ROUND:r6-A"
      },
      {
        "text": "Step 3: \\(0.15 ≈ 0.1\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 0.03 = 0.15\\) is right, but \\(0.15\\) has a \\(5\\) in the hundredths place, so it rounds up to \\(0.2\\), not down to \\(0.1\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Rounded the halfway \\(0.15\\) down to \\(0.1\\) and accepted it; halfway rounds up, so \\(0.15\\) is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-ROUND:r6-C"
      },
      {
        "text": "Step 2: \\(5 × 0.03 = 0.15\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(5 × 0.03 = 0.15\\). Multiplied \\(5 × 3 = 15\\) and placed the point after one place, \\(1.5\\), rejecting \\(0.15\\); \\(0.03\\) has \\(2\\) places, so \\(5 × 0.03 = 0.15\\) is correct.",
        "misconceptionId": "G7-SHIFT10:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a calculation that rounds and then multiplies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r6-A",
        "description": "Chose Step 1: \\(4.76 ≈ 5\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.76\\) to \\(1\\) \\(d\\).\\(p\\)., \\(4.8\\), instead of \\(1\\) s.\\(f\\)., mixing the two; \\(1\\) s.\\(f\\). keeps one digit and the next digit \\(7\\) rounds it up to \\(5\\), so the step is correct.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r6-C",
        "description": "Chose No step is wrong",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway \\(0.15\\) down to \\(0.1\\) and accepted it; halfway rounds up, so \\(0.15\\) is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-SHIFT10:r6-D",
        "description": "Chose Step 2: \\(5 × 0.03 = 0.15\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(5 × 3 = 15\\) and placed the point after one place, \\(1.5\\), rejecting \\(0.15\\); \\(0.03\\) has \\(2\\) places, so \\(5 × 0.03 = 0.15\\) is correct.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which step is first wrong? Round \\(3.0463\\) to \\(3\\) s.\\(f\\). Step 1: Count the figures from the \\(3\\), the first digit. Step 2: The zero is skipped, so the three figures are \\(3\\), \\(4\\) and \\(6\\). Step 3: The digit after \\(6\\) is \\(3\\), below \\(5\\), so the \\(6\\) stays. Step 4: The answer is \\(3.46\\).",
    "options": [
      {
        "text": "Step 2: choosing the three figures",
        "correct": true,
        "feedback": "Correct. A zero between two digits counts as a figure, so the three figures are \\(3\\), \\(0\\) and \\(4\\), the next digit is \\(6\\), and the answer is \\(3.05\\)."
      },
      {
        "text": "Step 1: where counting starts",
        "correct": false,
        "feedback": "Chose Step 1: where counting starts. Thought counting starts after the decimal point, so doubted the \\(3\\). Significant figures count from the first digit that is not zero, which is the \\(3\\).",
        "misconceptionId": "G7-COUNT:r7-B"
      },
      {
        "text": "Step 3: the digit after \\(6\\)",
        "correct": false,
        "feedback": "Chose Step 3: the digit after \\(6\\). Believed a \\(3\\) makes the \\(6\\) round up. A digit below \\(5\\) leaves the \\(6\\) as it is, so Step 3 follows correctly from the figures chosen in Step 2.",
        "misconceptionId": "G7-ROUND:r7-C"
      },
      {
        "text": "Step 4: the written answer",
        "correct": false,
        "feedback": "Chose Step 4: the written answer. Picked the step where the wrong answer is written, not where the error began. \\(3.46\\) follows from Step 2, so the first wrong step is earlier.",
        "misconceptionId": "G7-STEP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a rounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r7-B",
        "description": "Chose Step 1: where counting starts",
        "rootCause": "Counting Off-By-One — Thought counting starts after the decimal point, so doubted the \\(3\\).",
        "remediation": "Significant figures count from the first digit that is not zero, which is the \\(3\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r7-C",
        "description": "Chose Step 3: the digit after \\(6\\)",
        "rootCause": "Rounding or Significant Figures Error — Believed a \\(3\\) makes the \\(6\\) round up.",
        "remediation": "A digit below \\(5\\) leaves the \\(6\\) as it is, so Step 3 follows correctly from the figures chosen in Step 2."
      },
      {
        "misconceptionId": "G7-STEP:r7-D",
        "description": "Chose Step 4: the written answer",
        "rootCause": "Error Location Misidentified — Picked the step where the wrong answer is written, not where the error began.",
        "remediation": "\\(3.46\\) follows from Step 2, so the first wrong step is earlier."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "☐ = \\(14.3 − (5.6 − 2.85)\\)",
    "options": [
      {
        "text": "\\(5.85\\)",
        "correct": false,
        "feedback": "Chose \\(5.85\\). Removed the bracket without changing the sign of \\(2.85\\), so \\(14.3 − 5.6 − 2.85 = 5.85\\). The minus before the bracket reverses both terms: \\(14.3 − 5.6 + 2.85 = 11.55\\).",
        "misconceptionId": "G7-SHIFT10:r8-A"
      },
      {
        "text": "\\(11.05\\)",
        "correct": false,
        "feedback": "Chose \\(11.05\\). Worked the bracket by taking the smaller digit from the larger in every column, \\(8 − 6 = 2\\) in the tenths and \\(5 − 2 = 3\\) in the ones, giving \\(3.25\\), so \\(14.3 − 3.25 = 11.05\\). Borrowing gives \\(5.60 − 2.85 = 2.75\\) and \\(14.3 − 2.75 = 11.55\\).",
        "misconceptionId": "G7-BORROW:r8-B"
      },
      {
        "text": "\\(11.55\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(5.6 − 2.85 = 2.75\\), and \\(14.3 − 2.75 = 11.55\\)."
      },
      {
        "text": "\\(11.45\\)",
        "correct": false,
        "feedback": "Chose \\(11.45\\). Worked the bracket without reducing the \\(6\\) tenths after borrowing, so \\(16 − 8 = 8\\) and the bracket came to \\(2.85\\), then \\(14.3 − 2.85 = 11.45\\). After the borrow the tenths digit is \\(5\\), and \\(15 − 8 = 7\\), so the bracket is \\(2.75\\).",
        "misconceptionId": "G7-BORROW:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the laws of arithmetic with decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r8-A",
        "description": "Chose \\(5.85\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Removed the bracket without changing the sign of \\(2.85\\), so \\(14.3 − 5.6 − 2.85 = 5.85\\).",
        "remediation": "The minus before the bracket reverses both terms: \\(14.3 − 5.6 + 2.85 = 11.55\\)."
      },
      {
        "misconceptionId": "G7-BORROW:r8-B",
        "description": "Chose \\(11.05\\)",
        "rootCause": "Borrowing Error in Subtraction — Worked the bracket by taking the smaller digit from the larger in every column, \\(8 − 6 = 2\\) in the tenths and \\(5 − 2 = 3\\) in the ones, giving \\(3.25\\), so \\(14.3 − 3.25 = 11.05\\).",
        "remediation": "Borrowing gives \\(5.60 − 2.85 = 2.75\\) and \\(14.3 − 2.75 = 11.55\\)."
      },
      {
        "misconceptionId": "G7-BORROW:r8-D",
        "description": "Chose \\(11.45\\)",
        "rootCause": "Borrowing Error in Subtraction — Worked the bracket without reducing the \\(6\\) tenths after borrowing, so \\(16 − 8 = 8\\) and the bracket came to \\(2.85\\), then \\(14.3 − 2.85 = 11.45\\).",
        "remediation": "After the borrow the tenths digit is \\(5\\), and \\(15 − 8 = 7\\), so the bracket is \\(2.75\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "What is \\(3.9 ÷ 0.1 × 0.1 ÷ 0.01\\)?",
    "options": [
      {
        "text": "\\(3.9\\)",
        "correct": false,
        "feedback": "Chose \\(3.9\\). Read the first ÷ \\(0.1\\) as × \\(0.1\\), so the chain gave \\(0.39\\), then \\(0.039\\) and then \\(3.9\\). Dividing by \\(0.1\\) makes the number bigger: \\(3.9 ÷ 0.1 = 39\\), and the chain gives \\(390\\).",
        "misconceptionId": "G7-COMPARE:r9-A"
      },
      {
        "text": "\\(390\\)",
        "correct": true,
        "feedback": "Correct. \\(3.9 ÷ 0.1 = 39\\), then \\(39 × 0.1 = 3.9\\), then \\(3.9 ÷ 0.01 = 390\\)."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Moved the point one place instead of two for the last ÷ \\(0.01\\), so \\(3.9 ÷ 0.1 = 39\\). Hundredths need two places: \\(3.9 ÷ 0.01 = 390\\).",
        "misconceptionId": "G7-SHIFT10:r9-C"
      },
      {
        "text": "\\(309\\)",
        "correct": false,
        "feedback": "Chose \\(309\\). Shifted two places in the last step but put the placeholder zero between the \\(3\\) and the \\(9\\). The zero goes after the \\(3\\) and the \\(9\\), so \\(3.9 ÷ 0.01 = 390\\).",
        "misconceptionId": "G7-SHIFT10:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a chain of shifts by \\(0.1\\) and \\(0.01\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r9-A",
        "description": "Chose \\(3.9\\)",
        "rootCause": "Values Not Actually Compared — Read the first ÷ \\(0.1\\) as × \\(0.1\\), so the chain gave \\(0.39\\), then \\(0.039\\) and then \\(3.9\\).",
        "remediation": "Dividing by \\(0.1\\) makes the number bigger: \\(3.9 ÷ 0.1 = 39\\), and the chain gives \\(390\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r9-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place instead of two for the last ÷ \\(0.01\\), so \\(3.9 ÷ 0.1 = 39\\).",
        "remediation": "Hundredths need two places: \\(3.9 ÷ 0.01 = 390\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r9-D",
        "description": "Chose \\(309\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Shifted two places in the last step but put the placeholder zero between the \\(3\\) and the \\(9\\).",
        "remediation": "The zero goes after the \\(3\\) and the \\(9\\), so \\(3.9 ÷ 0.01 = 390\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which is true about \\(7.2 ÷ 0.9\\)?",
    "options": [
      {
        "text": "It equals \\(0.8\\)",
        "correct": false,
        "feedback": "Chose It equals \\(0.8\\). Moved the point in the divisor only, \\(7.2 ÷ 9 = 0.8\\), and left the dividend \\(7.2\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:r10-A"
      },
      {
        "text": "It is less than \\(7.2\\)",
        "correct": false,
        "feedback": "Chose It is less than \\(7.2\\). Applied the idea that dividing always makes a number smaller, but \\(7.2 ÷ 0.9 = 8\\) is greater than \\(7.2\\).",
        "misconceptionId": "G7-COMPARE:r10-B"
      },
      {
        "text": "It is greater than \\(7.2\\)",
        "correct": true,
        "feedback": "Correct. \\(7.2 ÷ 0.9 = 8\\), and \\(8\\) is greater than \\(7.2\\), because dividing by a number below \\(1\\) gives more. (bw: earlier in this chapter the same skill was used for a divisor below \\(1\\) giving a larger quotient)"
      },
      {
        "text": "It equals \\(80\\)",
        "correct": false,
        "feedback": "Chose It equals \\(80\\). Moved the point in the dividend only, \\(72 ÷ 0.9 = 80\\), and left the divisor \\(0.9\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:r10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r10-A",
        "description": "Chose It equals \\(0.8\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only, \\(7.2 ÷ 9 = 0.8\\), and left the dividend \\(7.2\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-COMPARE:r10-B",
        "description": "Chose It is less than \\(7.2\\)",
        "rootCause": "Values Not Actually Compared — Applied the idea that dividing always makes a number smaller, but \\(7.2 ÷ 0.9 = 8\\) is greater than \\(7.2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-SHIFT10:r10-D",
        "description": "Chose It equals \\(80\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(72 ÷ 0.9 = 80\\), and left the divisor \\(0.9\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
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
  title: "Decimals — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every decimals cluster.",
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
