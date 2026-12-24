// Decimals — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-decimals-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch2DecimalsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-2-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 2;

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
    "question": "Which number equals \\(0.073 × 100\\)?",
    "options": [
      {
        "text": "\\(0.073\\)",
        "correct": false,
        "feedback": "Chose \\(0.073\\). Multiplied by \\(1\\) in place of \\(100\\), treating the zeros as nothing. Multiplying by \\(100\\) makes the number bigger: \\(0.073 × 100 = 7.3\\).",
        "misconceptionId": "G7-COMPARE:w1-A"
      },
      {
        "text": "\\(73\\)",
        "correct": false,
        "feedback": "Chose \\(73\\). Shifted the point three places right, counting the three digits of \\(100\\). Only the two zeros count, so \\(0.073 × 100 = 7.3\\).",
        "misconceptionId": "G7-SHIFT10:w1-B"
      },
      {
        "text": "\\(7.3\\)",
        "correct": true,
        "feedback": "Correct. \\(100\\) has two zeros, so the point moves two places right: \\(0.073 × 100 = 7.3\\)."
      },
      {
        "text": "\\(7.03\\)",
        "correct": false,
        "feedback": "Chose \\(7.03\\). Wrote the digits \\(7\\) and \\(3\\) with a placeholder zero between them after shifting. No zero stays between them: the \\(7\\) moves to the ones place, so \\(0.073 × 100 = 7.3\\).",
        "misconceptionId": "G7-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Count the zeros in \\(100\\), then move the point that many places to the right.",
    "backward": "Multiplying and dividing by powers of \\(10\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w1-A",
        "description": "Chose \\(0.073\\)",
        "rootCause": "Values Not Actually Compared — Multiplied by \\(1\\) in place of \\(100\\), treating the zeros as nothing.",
        "remediation": "Multiplying by \\(100\\) makes the number bigger: \\(0.073 × 100 = 7.3\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w1-B",
        "description": "Chose \\(73\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Shifted the point three places right, counting the three digits of \\(100\\).",
        "remediation": "Only the two zeros count, so \\(0.073 × 100 = 7.3\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w1-D",
        "description": "Chose \\(7.03\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the digits \\(7\\) and \\(3\\) with a placeholder zero between them after shifting.",
        "remediation": "No zero stays between them: the \\(7\\) moves to the ones place, so \\(0.073 × 100 = 7.3\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "\\(8\\) × ☐ = \\(8.24\\). Find ☐.",
    "options": [
      {
        "text": "\\(1.03\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(8.24 ÷ 8\\), and \\(824 ÷ 8 = 103\\), so ☐ = \\(1.03\\); check \\(8 × 1.03 = 8.24\\)."
      },
      {
        "text": "\\(1.3\\)",
        "correct": false,
        "feedback": "Chose \\(1.3\\). Divided \\(8\\) by \\(8 = 1\\) and \\(24\\) by \\(8 = 3\\), then wrote the \\(3\\) as the tenths digit, losing the zero tenths.",
        "misconceptionId": "G7-DECPLACE:w2-B"
      },
      {
        "text": "\\(10.3\\)",
        "correct": false,
        "feedback": "Chose \\(10.3\\). Divided \\(824\\) by \\(8 = 103\\) and set the point one place too far right; \\(8 × 10.3 = 82.4\\), not \\(8.24\\).",
        "misconceptionId": "G7-SHIFT10:w2-C"
      },
      {
        "text": "\\(0.24\\)",
        "correct": false,
        "feedback": "Chose \\(0.24\\). Subtracted \\(8.24 − 8 = 0.24\\), finding a difference instead of the missing factor.",
        "misconceptionId": "G7-RATIO:w2-D"
      }
    ],
    "retryHint": "Undo the multiplication by \\(8\\) with the opposite operation on \\(8.24\\).",
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:w2-B",
        "description": "Chose \\(1.3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(8\\) by \\(8 = 1\\) and \\(24\\) by \\(8 = 3\\), then wrote the \\(3\\) as the tenths digit, losing the zero tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-SHIFT10:w2-C",
        "description": "Chose \\(10.3\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(824\\) by \\(8 = 103\\) and set the point one place too far right; \\(8 × 10.3 = 82.4\\), not \\(8.24\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-RATIO:w2-D",
        "description": "Chose \\(0.24\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(8.24 − 8 = 0.24\\), finding a difference instead of the missing factor.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number rounds to \\(5.8\\) to \\(1\\) \\(d\\).\\(p\\).?",
    "options": [
      {
        "text": "\\(5.85\\)",
        "correct": false,
        "feedback": "Chose \\(5.85\\). Rounded the halfway case \\(5.85\\) down to \\(5.8\\). A \\(5\\) in the hundredths place sends the tenths digit up, so \\(5.85\\) rounds to \\(5.9\\).",
        "misconceptionId": "G7-ROUND:w3-A"
      },
      {
        "text": "\\(5.89\\)",
        "correct": false,
        "feedback": "Chose \\(5.89\\). Cut off the \\(9\\) and kept \\(5.8\\) without rounding. The \\(9\\) is \\(5\\) or more, so \\(5.89\\) rounds up to \\(5.9\\).",
        "misconceptionId": "G7-ROUND:w3-B"
      },
      {
        "text": "\\(5.74\\)",
        "correct": false,
        "feedback": "Chose \\(5.74\\). Looked at the \\(7\\) in the tenths place instead of the \\(4\\) after it, and rounded up to \\(5.8\\). The \\(4\\) is below \\(5\\), so \\(5.74\\) rounds down to \\(5.7\\).",
        "misconceptionId": "G7-ROUND:w3-C"
      },
      {
        "text": "\\(5.76\\)",
        "correct": true,
        "feedback": "Correct. The hundredths digit of \\(5.76\\) is \\(6\\), so the \\(7\\) tenths rounds up to \\(8\\) tenths, giving \\(5.8\\)."
      }
    ],
    "retryHint": "Test each option in turn: find which tenths value it is nearest to, and keep the one nearest to \\(5.8\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w3-A",
        "description": "Chose \\(5.85\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(5.85\\) down to \\(5.8\\).",
        "remediation": "A \\(5\\) in the hundredths place sends the tenths digit up, so \\(5.85\\) rounds to \\(5.9\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w3-B",
        "description": "Chose \\(5.89\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut off the \\(9\\) and kept \\(5.8\\) without rounding.",
        "remediation": "The \\(9\\) is \\(5\\) or more, so \\(5.89\\) rounds up to \\(5.9\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w3-C",
        "description": "Chose \\(5.74\\)",
        "rootCause": "Rounding or Significant Figures Error — Looked at the \\(7\\) in the tenths place instead of the \\(4\\) after it, and rounded up to \\(5.8\\).",
        "remediation": "The \\(4\\) is below \\(5\\), so \\(5.74\\) rounds down to \\(5.7\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "\\(0.46\\) + ☐ = \\(20\\)",
    "options": [
      {
        "text": "\\(19.53\\)",
        "correct": false,
        "feedback": "Chose \\(19.53\\). Subtracted from \\(19.99\\) instead of \\(20.00\\), \\(19.99 − 0.46 = 19.53\\), and did not add back the last \\(0.01\\). So \\(20.00 − 0.46 = 19.54\\).",
        "misconceptionId": "G7-WRONGOP:w4-A"
      },
      {
        "text": "\\(19.54\\)",
        "correct": true,
        "feedback": "Correct. \\(20.00 − 0.46 = 19.54\\), so \\(0.46 + 19.54 = 20\\)."
      },
      {
        "text": "\\(19.46\\)",
        "correct": false,
        "feedback": "Chose \\(19.46\\). Took \\(1\\) off the \\(20\\) to make \\(19\\) and kept \\(0.46\\) as the decimal part. The decimal part should be \\(1 − 0.46 = 0.54\\), so \\(19 + 0.54 = 19.54\\).",
        "misconceptionId": "G7-OTHER:w4-C"
      },
      {
        "text": "\\(18.54\\)",
        "correct": false,
        "feedback": "Chose \\(18.54\\). Took \\(1\\) off the \\(20\\) to make \\(19\\), found \\(1 − 0.46 = 0.54\\), then took the \\(1\\) off a second time, \\(19 − 1 + 0.54 = 18.54\\). The \\(1\\) comes off once only: \\(19 + 0.54 = 19.54\\).",
        "misconceptionId": "G7-DOUBLE:w4-D"
      }
    ],
    "retryHint": "Take \\(0.46\\) away from \\(20\\), writing \\(20\\) as \\(20.00\\) so the columns line up.",
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w4-A",
        "description": "Chose \\(19.53\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted from \\(19.99\\) instead of \\(20.00\\), \\(19.99 − 0.46 = 19.53\\), and did not add back the last \\(0.01\\).",
        "remediation": "So \\(20.00 − 0.46 = 19.54\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w4-C",
        "description": "Chose \\(19.46\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(1\\) off the \\(20\\) to make \\(19\\) and kept \\(0.46\\) as the decimal part.",
        "remediation": "The decimal part should be \\(1 − 0.46 = 0.54\\), so \\(19 + 0.54 = 19.54\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w4-D",
        "description": "Chose \\(18.54\\)",
        "rootCause": "Number Counted Twice or Left Out — Took \\(1\\) off the \\(20\\) to make \\(19\\), found \\(1 − 0.46 = 0.54\\), then took the \\(1\\) off a second time, \\(19 − 1 + 0.54 = 18.54\\).",
        "remediation": "The \\(1\\) comes off once only: \\(19 + 0.54 = 19.54\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which is the same as \\(0.8 × 0.7\\)?",
    "options": [
      {
        "text": "\\(56 ÷ 10\\)",
        "correct": false,
        "feedback": "Chose \\(56 ÷ 10\\). Multiplied the digits \\(8 × 7 = 56\\) and divided by \\(10\\) for one decimal place, counting only one factor's places. Both factors have one place, so divide by \\(100\\): \\(56 ÷ 100 = 0.56\\).",
        "misconceptionId": "G7-RATIO:w5-A"
      },
      {
        "text": "\\(15 ÷ 100\\)",
        "correct": false,
        "feedback": "Chose \\(15 ÷ 100\\). Added the digits \\(8 + 7 = 15\\) instead of multiplying them, then divided by \\(100\\). The digits multiply, \\(8 × 7 = 56\\), so \\(56 ÷ 100 = 0.56\\).",
        "misconceptionId": "G7-SHIFT10:w5-B"
      },
      {
        "text": "\\(56 × 100\\)",
        "correct": false,
        "feedback": "Chose \\(56 × 100\\). Multiplied \\(8 × 7 = 56\\) and then multiplied by \\(100\\) for the two places, shifting the point the wrong way. Decimal places make the number smaller, so \\(56 ÷ 100 = 0.56\\).",
        "misconceptionId": "G7-SHIFT10:w5-C"
      },
      {
        "text": "\\(56 ÷ 100\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 7 = 56\\) and \\(1 + 1 = 2\\) decimal places, so \\(0.8 × 0.7\\) is \\(56 ÷ 100\\), which is \\(0.56\\)."
      }
    ],
    "retryHint": "Multiply the digits \\(8\\) and \\(7\\), then count the decimal places in \\(0.8\\) and \\(0.7\\) together.",
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:w5-A",
        "description": "Chose \\(56 ÷ 10\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the digits \\(8 × 7 = 56\\) and divided by \\(10\\) for one decimal place, counting only one factor's places.",
        "remediation": "Both factors have one place, so divide by \\(100\\): \\(56 ÷ 100 = 0.56\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w5-B",
        "description": "Chose \\(15 ÷ 100\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the digits \\(8 + 7 = 15\\) instead of multiplying them, then divided by \\(100\\).",
        "remediation": "The digits multiply, \\(8 × 7 = 56\\), so \\(56 ÷ 100 = 0.56\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w5-C",
        "description": "Chose \\(56 × 100\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(8 × 7 = 56\\) and then multiplied by \\(100\\) for the two places, shifting the point the wrong way.",
        "remediation": "Decimal places make the number smaller, so \\(56 ÷ 100 = 0.56\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which whole numbers from \\(1\\) to \\(9\\) are above \\(2.4 ÷ 0.6\\)?",
    "options": [
      {
        "text": "\\(1\\); \\(2\\); \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\). Listed the whole numbers below \\(4\\) instead of above, reversing the inequality; \\(1\\), \\(2\\) and \\(3\\) are below \\(2.4 ÷ 0.6 = 4\\).",
        "misconceptionId": "G7-DECPLACE:w6-A"
      },
      {
        "text": "\\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\). Included \\(4\\) although \\(2.4 ÷ 0.6 = 4\\), and above \\(4\\) excludes \\(4\\) itself.",
        "misconceptionId": "G7-OTHER:w6-B"
      },
      {
        "text": "\\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(2.4 ÷ 0.6 = 4\\), so the whole numbers above \\(4\\) are \\(5\\), \\(6\\), \\(7\\), \\(8\\) and \\(9\\)."
      },
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\). Moved the point in the divisor only, \\(2.4 ÷ 6 = 0.4\\), so every whole number from \\(1\\) to \\(9\\) looked above it; moving both points gives \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G7-SHIFT10:w6-D"
      }
    ],
    "retryHint": "Turn the division into one by a whole number first, then list the whole numbers on the correct side of the result.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:w6-A",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Listed the whole numbers below \\(4\\) instead of above, reversing the inequality; \\(1\\), \\(2\\) and \\(3\\) are below \\(2.4 ÷ 0.6 = 4\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OTHER:w6-B",
        "description": "Chose \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Included \\(4\\) although \\(2.4 ÷ 0.6 = 4\\), and above \\(4\\) excludes \\(4\\) itself.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-D",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only, \\(2.4 ÷ 6 = 0.4\\), so every whole number from \\(1\\) to \\(9\\) looked above it; moving both points gives \\(24 ÷ 6 = 4\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number fits \\(−0.7\\) \\(&lt;\\) ☐ \\(&lt;\\) \\(−0.6\\)?",
    "options": [
      {
        "text": "\\(−0.65\\)",
        "correct": true,
        "feedback": "Correct. \\(−0.65\\) is \\(0.65\\) below zero, further down than \\(−0.6\\) and nearer zero than \\(−0.7\\), so it lies between them."
      },
      {
        "text": "\\(−0.7\\)",
        "correct": false,
        "feedback": "Chose \\(−0.7\\). Handed back the lower end of the range, as if the ends were allowed. The number must be greater than \\(−0.7\\) and less than \\(−0.6\\).",
        "misconceptionId": "G7-WORKBACK:w7-B"
      },
      {
        "text": "\\(−0.75\\)",
        "correct": false,
        "feedback": "Chose \\(−0.75\\). Stepped on from \\(−0.7\\) to \\(−0.75\\), taking the bigger digits as the bigger number. \\(−0.75\\) is below \\(−0.7\\), so it is outside the range.",
        "misconceptionId": "G7-DECCOMPARE:w7-C"
      },
      {
        "text": "\\(−0.55\\)",
        "correct": false,
        "feedback": "Chose \\(−0.55\\). Stepped on from \\(−0.6\\) to \\(−0.55\\), as if between meant past the nearer end. \\(−0.55\\) is above \\(−0.6\\), so it is outside the range.",
        "misconceptionId": "G7-DECROUND:w7-D"
      }
    ],
    "retryHint": "Mark \\(−0.7\\) and \\(−0.6\\) on a line; the number must sit strictly between the two marks, not on one.",
    "backward": "No Stage 7 source covers negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:w7-B",
        "description": "Chose \\(−0.7\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Handed back the lower end of the range, as if the ends were allowed.",
        "remediation": "The number must be greater than \\(−0.7\\) and less than \\(−0.6\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:w7-C",
        "description": "Chose \\(−0.75\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Stepped on from \\(−0.7\\) to \\(−0.75\\), taking the bigger digits as the bigger number.",
        "remediation": "\\(−0.75\\) is below \\(−0.7\\), so it is outside the range."
      },
      {
        "misconceptionId": "G7-DECROUND:w7-D",
        "description": "Chose \\(−0.55\\)",
        "rootCause": "Rounded to the Wrong Whole Number — Stepped on from \\(−0.6\\) to \\(−0.55\\), as if between meant past the nearer end.",
        "remediation": "\\(−0.55\\) is above \\(−0.6\\), so it is outside the range."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "\\(11.3\\) − ☐ = \\(6.54\\)",
    "options": [
      {
        "text": "\\(4.86\\)",
        "correct": false,
        "feedback": "Chose \\(4.86\\). Borrowed in the hundredths, \\(10 − 4 = 6\\), but did not reduce the \\(3\\) tenths to \\(2\\), so took \\(13 − 5 = 8\\) in the tenths. After the borrow the tenths digit is \\(2\\), and \\(12 − 5 = 7\\), so \\(11.30 − 6.54 = 4.76\\).",
        "misconceptionId": "G7-BORROW:w8-A"
      },
      {
        "text": "\\(4.76\\)",
        "correct": true,
        "feedback": "Correct. \\(11.30 − 6.54 = 4.76\\), so \\(11.3 − 4.76 = 6.54\\)."
      },
      {
        "text": "\\(4.49\\)",
        "correct": false,
        "feedback": "Chose \\(4.49\\). Read \\(11.3\\) as \\(11.03\\), with the \\(3\\) in the hundredths place, so \\(11.03 − 6.54 = 4.49\\). The \\(3\\) is \\(3\\) tenths, so \\(11.30 − 6.54 = 4.76\\).",
        "misconceptionId": "G7-DECPLACE:w8-C"
      },
      {
        "text": "\\(5.24\\)",
        "correct": false,
        "feedback": "Chose \\(5.24\\). Took the whole parts, \\(11 − 6 = 5\\), then the decimal parts the smaller from the larger, \\(0.54 − 0.3 = 0.24\\), and added to get \\(5.24\\). The \\(0.54\\) is taken from \\(11.3\\), which needs a borrow: \\(11.30 − 6.54 = 4.76\\).",
        "misconceptionId": "G7-COMPARE:w8-D"
      }
    ],
    "retryHint": "Find what is left when the number after the equals sign is taken from \\(11.3\\), writing \\(11.3\\) as \\(11.30\\) first.",
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:w8-A",
        "description": "Chose \\(4.86\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed in the hundredths, \\(10 − 4 = 6\\), but did not reduce the \\(3\\) tenths to \\(2\\), so took \\(13 − 5 = 8\\) in the tenths.",
        "remediation": "After the borrow the tenths digit is \\(2\\), and \\(12 − 5 = 7\\), so \\(11.30 − 6.54 = 4.76\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w8-C",
        "description": "Chose \\(4.49\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(11.3\\) as \\(11.03\\), with the \\(3\\) in the hundredths place, so \\(11.03 − 6.54 = 4.49\\).",
        "remediation": "The \\(3\\) is \\(3\\) tenths, so \\(11.30 − 6.54 = 4.76\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w8-D",
        "description": "Chose \\(5.24\\)",
        "rootCause": "Values Not Actually Compared — Took the whole parts, \\(11 − 6 = 5\\), then the decimal parts the smaller from the larger, \\(0.54 − 0.3 = 0.24\\), and added to get \\(5.24\\).",
        "remediation": "The \\(0.54\\) is taken from \\(11.3\\), which needs a borrow: \\(11.30 − 6.54 = 4.76\\)."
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
    "question": "Work out \\(4.8 × 0.01\\).",
    "options": [
      {
        "text": "\\(0.48\\)",
        "correct": false,
        "feedback": "Chose \\(0.48\\). Multiplied by \\(0.1\\) in place of \\(0.01\\), shifting the point one place left. \\(0.01\\) needs two places, so \\(4.8 × 0.01 = 0.048\\).",
        "misconceptionId": "G7-SHIFT10:d1-A"
      },
      {
        "text": "\\(480\\)",
        "correct": false,
        "feedback": "Chose \\(480\\). Treated × \\(0.01\\) as × \\(100\\), shifting the point two places right. Multiplying by a number below \\(1\\) makes the result smaller, so \\(4.8 × 0.01 = 0.048\\).",
        "misconceptionId": "G7-SHIFT10:d1-B"
      },
      {
        "text": "\\(0.048\\)",
        "correct": true,
        "feedback": "Correct. × \\(0.01\\) is the same as ÷ \\(100\\), which moves the point two places left: \\(4.8 ÷ 100 = 0.048\\)."
      },
      {
        "text": "\\(0.408\\)",
        "correct": false,
        "feedback": "Chose \\(0.408\\). Shifted the point two places left but put the placeholder zero between the \\(4\\) and the \\(8\\). Both zeros go in front of the \\(4\\): \\(4.8 ÷ 100 = 0.048\\).",
        "misconceptionId": "G7-SHIFT10:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers multiplying by \\(0.01\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d1-A",
        "description": "Chose \\(0.48\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied by \\(0.1\\) in place of \\(0.01\\), shifting the point one place left.",
        "remediation": "\\(0.01\\) needs two places, so \\(4.8 × 0.01 = 0.048\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d1-B",
        "description": "Chose \\(480\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Treated × \\(0.01\\) as × \\(100\\), shifting the point two places right.",
        "remediation": "Multiplying by a number below \\(1\\) makes the result smaller, so \\(4.8 × 0.01 = 0.048\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d1-D",
        "description": "Chose \\(0.408\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Shifted the point two places left but put the placeholder zero between the \\(4\\) and the \\(8\\).",
        "remediation": "Both zeros go in front of the \\(4\\): \\(4.8 ÷ 100 = 0.048\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Compute \\(7.8 ÷ 1.2\\).",
    "options": [
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Moved the point in the dividend only, \\(78 ÷ 1.2 = 65\\), and left the divisor \\(1.2\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:d2-A"
      },
      {
        "text": "\\(6.5\\)",
        "correct": true,
        "feedback": "Correct. Moving both points one place gives \\(78 ÷ 12 = 6.5\\); check \\(1.2 × 6.5 = 7.8\\)."
      },
      {
        "text": "\\(0.065\\)",
        "correct": false,
        "feedback": "Chose \\(0.065\\). Moved the points in opposite directions, \\(0.78 ÷ 12 = 0.065\\).",
        "misconceptionId": "G7-DECCOMPARE:d2-C"
      },
      {
        "text": "\\(6.6\\)",
        "correct": false,
        "feedback": "Chose \\(6.6\\). Subtracted \\(7.8 − 1.2 = 6.6\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d2-A",
        "description": "Chose \\(65\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(78 ÷ 1.2 = 65\\), and left the divisor \\(1.2\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d2-C",
        "description": "Chose \\(0.065\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Moved the points in opposite directions, \\(0.78 ÷ 12 = 0.065\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-D",
        "description": "Chose \\(6.6\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7.8 − 1.2 = 6.6\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(−2.5 &gt; −2.45\\)",
        "correct": false,
        "feedback": "Chose \\(−2.5 &gt; −2.45\\). Took the greater absolute value as the greater number, \\(2.5 &gt; 2.45\\), and kept the sign. Below zero the larger absolute value is further from zero and smaller, so \\(−2.5 &lt; −2.45\\).",
        "misconceptionId": "G7-DECPLACE:d3-A"
      },
      {
        "text": "\\(−2.5 = −2.45\\)",
        "correct": false,
        "feedback": "Chose \\(−2.5 = −2.45\\). Rounded \\(−2.45\\) to \\(−2.5\\) and then called the two numbers equal. They are different: \\(−2.45\\) is \\(0.05\\) above \\(−2.5\\).",
        "misconceptionId": "G7-ROUND:d3-B"
      },
      {
        "text": "\\(−2.5 ≥ −2.45\\)",
        "correct": false,
        "feedback": "Chose \\(−2.5 ≥ −2.45\\). Saw correctly that \\(−2.5\\) is further below zero but read \\(≥\\) as \"is at most\". \\(≥\\) means greater than or equal, which is false here because \\(−2.5 &lt; −2.45\\).",
        "misconceptionId": "G7-DECPLACE:d3-C"
      },
      {
        "text": "\\(−2.5 ≤ −2.45\\)",
        "correct": true,
        "feedback": "Correct. \\(−2.5\\) is \\(2.5\\) below zero and \\(−2.45\\) is only \\(2.45\\) below zero, so \\(−2.5 &lt; −2.45\\), and \\(≤\\) allows that."
      }
    ],
    "backward": "No Stage 7 source covers negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d3-A",
        "description": "Chose \\(−2.5 &gt; −2.45\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the greater absolute value as the greater number, \\(2.5 &gt; 2.45\\), and kept the sign.",
        "remediation": "Below zero the larger absolute value is further from zero and smaller, so \\(−2.5 &lt; −2.45\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d3-B",
        "description": "Chose \\(−2.5 = −2.45\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(−2.45\\) to \\(−2.5\\) and then called the two numbers equal.",
        "remediation": "They are different: \\(−2.45\\) is \\(0.05\\) above \\(−2.5\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d3-C",
        "description": "Chose \\(−2.5 ≥ −2.45\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Saw correctly that \\(−2.5\\) is further below zero but read \\(≥\\) as \"is at most\".",
        "remediation": "\\(≥\\) means greater than or equal, which is false here because \\(−2.5 &lt; −2.45\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Calculate \\(−5.7 + 2.38\\).",
    "options": [
      {
        "text": "\\(−3.32\\)",
        "correct": true,
        "feedback": "Correct. The signs differ, so subtract the sizes: \\(5.70 − 2.38 = 3.32\\), and the larger size is negative, giving \\(−3.32\\)."
      },
      {
        "text": "\\(−8.08\\)",
        "correct": false,
        "feedback": "Chose \\(−8.08\\). Added the sizes, \\(5.7 + 2.38 = 8.08\\), and kept the minus, though the signs differ so the numbers partly cancel. The gap is \\(5.70 − 2.38 = 3.32\\), and the larger size is negative, so \\(−3.32\\).",
        "misconceptionId": "G7-COMPARE:d4-B"
      },
      {
        "text": "\\(3.32\\)",
        "correct": false,
        "feedback": "Chose \\(3.32\\). Subtracted the sizes, \\(5.70 − 2.38 = 3.32\\), but gave the answer a plus sign. The larger size, \\(5.7\\), is the negative number, so the answer is \\(−3.32\\).",
        "misconceptionId": "G7-COMPARE:d4-C"
      },
      {
        "text": "\\(−2.69\\)",
        "correct": false,
        "feedback": "Chose \\(−2.69\\). Read \\(−5.7\\) as \\(−5.07\\), with the \\(7\\) in the hundredths place, then \\(5.07 − 2.38 = 2.69\\) gave \\(−2.69\\). The \\(7\\) is \\(7\\) tenths, so \\(5.70 − 2.38 = 3.32\\) and the answer is \\(−3.32\\).",
        "misconceptionId": "G7-DECPLACE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers adding negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d4-B",
        "description": "Chose \\(−8.08\\)",
        "rootCause": "Values Not Actually Compared — Added the sizes, \\(5.7 + 2.38 = 8.08\\), and kept the minus, though the signs differ so the numbers partly cancel.",
        "remediation": "The gap is \\(5.70 − 2.38 = 3.32\\), and the larger size is negative, so \\(−3.32\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d4-C",
        "description": "Chose \\(3.32\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the sizes, \\(5.70 − 2.38 = 3.32\\), but gave the answer a plus sign.",
        "remediation": "The larger size, \\(5.7\\), is the negative number, so the answer is \\(−3.32\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d4-D",
        "description": "Chose \\(−2.69\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(−5.7\\) as \\(−5.07\\), with the \\(7\\) in the hundredths place, then \\(5.07 − 2.38 = 2.69\\) gave \\(−2.69\\).",
        "remediation": "The \\(7\\) is \\(7\\) tenths, so \\(5.70 − 2.38 = 3.32\\) and the answer is \\(−3.32\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Work out \\(0.7 × 0.08\\).",
    "options": [
      {
        "text": "\\(5.6\\)",
        "correct": false,
        "feedback": "Chose \\(5.6\\). Multiplied \\(7 × 8 = 56\\) and pointed off only one place, the places of \\(0.7\\) alone, ignoring the two in \\(0.08\\). The point goes \\(1 + 2 = 3\\) places in, giving \\(0.056\\).",
        "misconceptionId": "G7-SHIFT10:d5-A"
      },
      {
        "text": "\\(0.56\\)",
        "correct": false,
        "feedback": "Chose \\(0.56\\). Multiplied \\(7 × 8 = 56\\) and pointed off two places, the larger of the two counts, instead of adding them. The counts add, \\(1 + 2 = 3\\), so \\(56\\) becomes \\(0.056\\).",
        "misconceptionId": "G7-SHIFT10:d5-B"
      },
      {
        "text": "\\(0.056\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 8 = 56\\), and \\(1 + 2 = 3\\) decimal places, so \\(56\\) becomes \\(0.056\\)."
      },
      {
        "text": "\\(0.015\\)",
        "correct": false,
        "feedback": "Chose \\(0.015\\). Added the digits \\(7 + 8 = 15\\) instead of multiplying them, then pointed off three places. Multiplying \\(7 × 8 = 56\\) with three places gives \\(0.056\\).",
        "misconceptionId": "G7-SHIFT10:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d5-A",
        "description": "Chose \\(5.6\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(7 × 8 = 56\\) and pointed off only one place, the places of \\(0.7\\) alone, ignoring the two in \\(0.08\\).",
        "remediation": "The point goes \\(1 + 2 = 3\\) places in, giving \\(0.056\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d5-B",
        "description": "Chose \\(0.56\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(7 × 8 = 56\\) and pointed off two places, the larger of the two counts, instead of adding them.",
        "remediation": "The counts add, \\(1 + 2 = 3\\), so \\(56\\) becomes \\(0.056\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d5-D",
        "description": "Chose \\(0.015\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the digits \\(7 + 8 = 15\\) instead of multiplying them, then pointed off three places.",
        "remediation": "Multiplying \\(7 × 8 = 56\\) with three places gives \\(0.056\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Round \\(3.6 × 0.45\\) to \\(1\\) \\(d\\).\\(p\\).",
    "options": [
      {
        "text": "\\(1.4\\)",
        "correct": false,
        "feedback": "Chose \\(1.4\\). Left out the \\(5\\) of \\(0.45\\) and multiplied \\(3.6 × 0.4 = 1.44\\), which rounds to \\(1.4\\); the full factor gives \\(3.6 × 0.45 = 1.62\\).",
        "misconceptionId": "G7-RATIO:d6-A"
      },
      {
        "text": "\\(16.2\\)",
        "correct": false,
        "feedback": "Chose \\(16.2\\). Multiplied the digits \\(36\\) and \\(45\\) and placed the point using the \\(2\\) places of \\(0.45\\) only, giving \\(16.2\\); the factors have \\(1 + 2 = 3\\) places, so \\(3.6 × 0.45 = 1.62\\).",
        "misconceptionId": "G7-DECPLACE:d6-B"
      },
      {
        "text": "\\(1.7\\)",
        "correct": false,
        "feedback": "Chose \\(1.7\\). Rounded \\(1.62\\) up because a digit follows the tenths place; the hundredths digit \\(2\\) is below \\(5\\), so the tenths digit \\(6\\) stays.",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "\\(1.6\\)",
        "correct": true,
        "feedback": "Correct. The factors have \\(1 + 2 = 3\\) places, so \\(3.6 × 0.45 = 1.62\\), which is \\(1.6\\) to \\(1\\) \\(d\\).\\(p\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d6-A",
        "description": "Chose \\(1.4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Left out the \\(5\\) of \\(0.45\\) and multiplied \\(3.6 × 0.4 = 1.44\\), which rounds to \\(1.4\\); the full factor gives \\(3.6 × 0.45 = 1.62\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-DECPLACE:d6-B",
        "description": "Chose \\(16.2\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied the digits \\(36\\) and \\(45\\) and placed the point using the \\(2\\) places of \\(0.45\\) only, giving \\(16.2\\); the factors have \\(1 + 2 = 3\\) places, so \\(3.6 × 0.45 = 1.62\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose \\(1.7\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1.62\\) up because a digit follows the tenths place; the hundredths digit \\(2\\) is below \\(5\\), so the tenths digit \\(6\\) stays.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "What goes in the box: \\(4.65\\) × ☐ = \\(465\\)?",
    "options": [
      {
        "text": "\\(10^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(4.65\\) → \\(465\\) moves the point two places right, so the box holds \\(10^{2}\\): \\(4.65 × 100 = 465\\)."
      },
      {
        "text": "\\(0.01\\)",
        "correct": false,
        "feedback": "Chose \\(0.01\\). Used \\(0.01\\), the opposite power, so that the number would shrink instead of grow. \\(465\\) is bigger than \\(4.65\\), so the box needs a power of ten above \\(1\\): \\(4.65 × 100 = 465\\).",
        "misconceptionId": "G7-DECCOMPARE:d7-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Moved the point one place right, \\(4.65 × 10 = 46.5\\), and stopped there. The point must move two places to reach \\(465\\), so the box holds \\(10^{2}\\).",
        "misconceptionId": "G7-SHIFT10:d7-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Wrote the number of places the point moves, \\(2\\), instead of the power of ten. Two places means \\(10 × 10 = 100\\), so the box holds \\(10^{2}\\).",
        "misconceptionId": "G7-DECCOMPARE:d7-D"
      }
    ],
    "backward": "Multiplying and dividing by powers of \\(10\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d7-B",
        "description": "Chose \\(0.01\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Used \\(0.01\\), the opposite power, so that the number would shrink instead of grow.",
        "remediation": "\\(465\\) is bigger than \\(4.65\\), so the box needs a power of ten above \\(1\\): \\(4.65 × 100 = 465\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d7-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place right, \\(4.65 × 10 = 46.5\\), and stopped there.",
        "remediation": "The point must move two places to reach \\(465\\), so the box holds \\(10^{2}\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d7-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Wrote the number of places the point moves, \\(2\\), instead of the power of ten.",
        "remediation": "Two places means \\(10 × 10 = 100\\), so the box holds \\(10^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Given \\(42 ÷ 4 = 10.5\\), find \\(4.2 ÷ 0.4\\).",
    "options": [
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Moved the point one place in the dividend only, \\(42 ÷ 0.4 = 105\\), and left the divisor \\(0.4\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:d8-A"
      },
      {
        "text": "\\(10.5\\)",
        "correct": true,
        "feedback": "Correct. Multiplying both numbers by \\(10\\) gives \\(42 ÷ 4 = 10.5\\), so \\(4.2 ÷ 0.4 = 10.5\\)."
      },
      {
        "text": "\\(3.8\\)",
        "correct": false,
        "feedback": "Chose \\(3.8\\). Subtracted \\(4.2 − 0.4 = 3.8\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:d8-C"
      },
      {
        "text": "\\(1.05\\)",
        "correct": false,
        "feedback": "Chose \\(1.05\\). Moved the point in the divisor only, \\(4.2 ÷ 4 = 1.05\\), and left the dividend \\(4.2\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d8-A",
        "description": "Chose \\(105\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place in the dividend only, \\(42 ÷ 0.4 = 105\\), and left the divisor \\(0.4\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-OPSWAP:d8-C",
        "description": "Chose \\(3.8\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(4.2 − 0.4 = 3.8\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SHIFT10:d8-D",
        "description": "Chose \\(1.05\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only, \\(4.2 ÷ 4 = 1.05\\), and left the dividend \\(4.2\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(0.03708\\) to \\(2\\) significant figures.",
    "options": [
      {
        "text": "\\(0.037\\)",
        "correct": true,
        "feedback": "Correct. The figures start at the \\(3\\), so the two are \\(3\\) and \\(7\\), the next digit is \\(0\\), and \\(0.03708\\) rounds down to \\(0.037\\)."
      },
      {
        "text": "\\(0.038\\)",
        "correct": false,
        "feedback": "Chose \\(0.038\\). Looked at the last digit, \\(8\\), instead of the digit right after the second figure, which is \\(0\\), and rounded the \\(7\\) up. A \\(0\\) is below \\(5\\), so the \\(7\\) stays.",
        "misconceptionId": "G7-ROUND:d9-B"
      },
      {
        "text": "\\(0.04\\)",
        "correct": false,
        "feedback": "Chose \\(0.04\\). Counted the zero after the point as one of the two figures, kept \\(0.03\\), and rounded up because the next digit is \\(7\\). Leading zeros are placeholders, so the figures start at \\(3\\) and the second is \\(7\\).",
        "misconceptionId": "G7-ROUND:d9-C"
      },
      {
        "text": "\\(0.0371\\)",
        "correct": false,
        "feedback": "Chose \\(0.0371\\). Kept three figures, \\(3\\), \\(7\\) and \\(0\\), and rounded up for the \\(8\\), which is \\(3\\) significant figures. Two figures stop after the \\(7\\), and the next digit \\(0\\) rounds down.",
        "misconceptionId": "G7-ROUND:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d9-B",
        "description": "Chose \\(0.038\\)",
        "rootCause": "Rounding or Significant Figures Error — Looked at the last digit, \\(8\\), instead of the digit right after the second figure, which is \\(0\\), and rounded the \\(7\\) up.",
        "remediation": "A \\(0\\) is below \\(5\\), so the \\(7\\) stays."
      },
      {
        "misconceptionId": "G7-ROUND:d9-C",
        "description": "Chose \\(0.04\\)",
        "rootCause": "Rounding or Significant Figures Error — Counted the zero after the point as one of the two figures, kept \\(0.03\\), and rounded up because the next digit is \\(7\\).",
        "remediation": "Leading zeros are placeholders, so the figures start at \\(3\\) and the second is \\(7\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d9-D",
        "description": "Chose \\(0.0371\\)",
        "rootCause": "Rounding or Significant Figures Error — Kept three figures, \\(3\\), \\(7\\) and \\(0\\), and rounded up for the \\(8\\), which is \\(3\\) significant figures.",
        "remediation": "Two figures stop after the \\(7\\), and the next digit \\(0\\) rounds down."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Work out \\(7.4 − (−3.65)\\).",
    "options": [
      {
        "text": "\\(3.75\\)",
        "correct": false,
        "feedback": "Chose \\(3.75\\). Took the bracket as \\(3.65\\) and subtracted it, \\(7.4 − 3.65 = 3.75\\), ignoring its minus sign. Taking away a negative adds: \\(7.4 + 3.65 = 11.05\\).",
        "misconceptionId": "G7-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(11.05\\)",
        "correct": true,
        "feedback": "Correct. Taking away \\(−3.65\\) is the same as adding \\(3.65\\): \\(7.40 + 3.65 = 11.05\\)."
      },
      {
        "text": "\\(10.69\\)",
        "correct": false,
        "feedback": "Chose \\(10.69\\). Read \\(7.4\\) as \\(7.04\\), with the \\(4\\) in the hundredths place, then added \\(7.04 + 3.65 = 10.69\\). The \\(4\\) is \\(4\\) tenths, so \\(7.40 + 3.65 = 11.05\\).",
        "misconceptionId": "G7-DECPLACE:d10-C"
      },
      {
        "text": "\\(−3.75\\)",
        "correct": false,
        "feedback": "Chose \\(−3.75\\). Subtracted the other way round, \\(3.65 − 7.4 = −3.75\\), after dropping the bracket sign. Taking away \\(−3.65\\) adds \\(3.65\\) to \\(7.4\\): \\(7.40 + 3.65 = 11.05\\).",
        "misconceptionId": "G7-ROUND:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting a negative decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d10-A",
        "description": "Chose \\(3.75\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the bracket as \\(3.65\\) and subtracted it, \\(7.4 − 3.65 = 3.75\\), ignoring its minus sign.",
        "remediation": "Taking away a negative adds: \\(7.4 + 3.65 = 11.05\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d10-C",
        "description": "Chose \\(10.69\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(7.4\\) as \\(7.04\\), with the \\(4\\) in the hundredths place, then added \\(7.04 + 3.65 = 10.69\\).",
        "remediation": "The \\(4\\) is \\(4\\) tenths, so \\(7.40 + 3.65 = 11.05\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d10-D",
        "description": "Chose \\(−3.75\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the other way round, \\(3.65 − 7.4 = −3.75\\), after dropping the bracket sign.",
        "remediation": "Taking away \\(−3.65\\) adds \\(3.65\\) to \\(7.4\\): \\(7.40 + 3.65 = 11.05\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "\\(38 × 26 = 988\\), \\(38 × 2 = 76\\). Find \\(3.8 × 0.26\\).",
    "options": [
      {
        "text": "\\(9.88\\)",
        "correct": false,
        "feedback": "Chose \\(9.88\\). Pointed off two places in \\(988\\), the larger of the two place counts, instead of adding them. \\(3.8\\) has \\(1\\) place and \\(0.26\\) has \\(2\\), and \\(1 + 2 = 3\\), so \\(988\\) becomes \\(0.988\\).",
        "misconceptionId": "G7-SHIFT10:d11-A"
      },
      {
        "text": "\\(98.8\\)",
        "correct": false,
        "feedback": "Chose \\(98.8\\). Pointed off one place in \\(988\\), the places of \\(3.8\\) alone, ignoring the two in \\(0.26\\). The counts add, \\(1 + 2 = 3\\), so the point goes three places in: \\(0.988\\).",
        "misconceptionId": "G7-SHIFT10:d11-B"
      },
      {
        "text": "\\(0.076\\)",
        "correct": false,
        "feedback": "Chose \\(0.076\\). Took the product of the other pair, \\(38 × 2 = 76\\), and pointed off three places. The pair \\(38 × 26 = 988\\) holds the digits of \\(3.8 × 0.26\\), so the answer is \\(0.988\\).",
        "misconceptionId": "G7-SHIFT10:d11-C"
      },
      {
        "text": "\\(0.988\\)",
        "correct": true,
        "feedback": "Correct. \\(3.8\\) and \\(0.26\\) have \\(1 + 2 = 3\\) decimal places in all, so \\(988\\) becomes \\(0.988\\)."
      }
    ],
    "backward": "No Stage 7 source covers placing the point in a decimal × decimal product; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d11-A",
        "description": "Chose \\(9.88\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Pointed off two places in \\(988\\), the larger of the two place counts, instead of adding them.",
        "remediation": "\\(3.8\\) has \\(1\\) place and \\(0.26\\) has \\(2\\), and \\(1 + 2 = 3\\), so \\(988\\) becomes \\(0.988\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-B",
        "description": "Chose \\(98.8\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Pointed off one place in \\(988\\), the places of \\(3.8\\) alone, ignoring the two in \\(0.26\\).",
        "remediation": "The counts add, \\(1 + 2 = 3\\), so the point goes three places in: \\(0.988\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-C",
        "description": "Chose \\(0.076\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Took the product of the other pair, \\(38 × 2 = 76\\), and pointed off three places.",
        "remediation": "The pair \\(38 × 26 = 988\\) holds the digits of \\(3.8 × 0.26\\), so the answer is \\(0.988\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: any positive decimal ÷ \\(0.1\\) is greater than \\(1\\). Which response is right?",
    "options": [
      {
        "text": "True; \\(3.4 ÷ 0.1 = 34\\), which is greater than \\(1\\)",
        "correct": false,
        "feedback": "Chose True; \\(3.4 ÷ 0.1 = 34\\), which is greater than \\(1\\). Tested one number and let it stand for every decimal; one example cannot prove any, and \\(0.04 ÷ 0.1 = 0.4\\) is below \\(1\\).",
        "misconceptionId": "G7-OTHER:d12-A"
      },
      {
        "text": "False; \\(3.4 ÷ 0.1\\) is smaller than \\(3.4\\)",
        "correct": false,
        "feedback": "Chose False; \\(3.4 ÷ 0.1\\) is smaller than \\(3.4\\). Divided and expected a smaller number, because division makes smaller; ÷ \\(0.1\\) makes it larger, \\(3.4 ÷ 0.1 = 34\\), so this is no counterexample.",
        "misconceptionId": "G7-COMPARE:d12-B"
      },
      {
        "text": "False; \\(0.04 ÷ 0.1 = 0.4\\), which is less than \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(0.04 ÷ 0.1 = 0.4\\), which is less than \\(1\\), so one counterexample disproves the claim."
      },
      {
        "text": "True; ÷ \\(0.1\\) is the same as × \\(10\\), so the result is always above \\(1\\)",
        "correct": false,
        "feedback": "Chose True; ÷ \\(0.1\\) is the same as × \\(10\\), so the result is always above \\(1\\). Changed ÷ \\(0.1\\) into × \\(10\\) correctly but took the result to be above \\(1\\) whatever the start; × \\(10\\) of \\(0.04\\) gives \\(0.4\\), still below \\(1\\).",
        "misconceptionId": "G7-WORKBACK:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d12-A",
        "description": "Chose True; \\(3.4 ÷ 0.1 = 34\\), which is greater than \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Tested one number and let it stand for every decimal; one example cannot prove any, and \\(0.04 ÷ 0.1 = 0.4\\) is below \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COMPARE:d12-B",
        "description": "Chose False; \\(3.4 ÷ 0.1\\) is smaller than \\(3.4\\)",
        "rootCause": "Values Not Actually Compared — Divided and expected a smaller number, because division makes smaller; ÷ \\(0.1\\) makes it larger, \\(3.4 ÷ 0.1 = 34\\), so this is no counterexample.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-WORKBACK:d12-D",
        "description": "Chose True; ÷ \\(0.1\\) is the same as × \\(10\\), so the result is always above \\(1\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Changed ÷ \\(0.1\\) into × \\(10\\) correctly but took the result to be above \\(1\\) whatever the start; × \\(10\\) of \\(0.04\\) gives \\(0.4\\), still below \\(1\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Write \\(4.7 × 10^{-2}\\) as an ordinary number.",
    "options": [
      {
        "text": "\\(−0.047\\)",
        "correct": false,
        "feedback": "Chose \\(−0.047\\). Moved the point correctly but made the number negative because the index is negative. The minus belongs to the power, not to the number: \\(4.7 × 10^{-2} = 0.047\\).",
        "misconceptionId": "G7-SHIFT10:d13-A"
      },
      {
        "text": "\\(0.47\\)",
        "correct": false,
        "feedback": "Chose \\(0.47\\). Moved the point one place left, one place fewer than the index asks. The index \\(2\\) means two places, so \\(4.7 × 10^{-2} = 0.047\\).",
        "misconceptionId": "G7-SHIFT10:d13-B"
      },
      {
        "text": "\\(470\\)",
        "correct": false,
        "feedback": "Chose \\(470\\). Ignored the minus sign in the index and moved the point two places right. A negative index makes the number smaller, so \\(4.7 × 10^{-2} = 0.047\\).",
        "misconceptionId": "G7-SHIFT10:d13-C"
      },
      {
        "text": "\\(0.047\\)",
        "correct": true,
        "feedback": "Correct. \\(10^{-2} = 0.01\\), so \\(4.7 × 10^{-2} = 4.7 × 0.01 = 0.047\\), the point two places left."
      }
    ],
    "backward": "No Stage 7 source covers negative powers of \\(10\\) and standard form; extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d13-A",
        "description": "Chose \\(−0.047\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point correctly but made the number negative because the index is negative.",
        "remediation": "The minus belongs to the power, not to the number: \\(4.7 × 10^{-2} = 0.047\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d13-B",
        "description": "Chose \\(0.47\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left, one place fewer than the index asks.",
        "remediation": "The index \\(2\\) means two places, so \\(4.7 × 10^{-2} = 0.047\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d13-C",
        "description": "Chose \\(470\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Ignored the minus sign in the index and moved the point two places right.",
        "remediation": "A negative index makes the number smaller, so \\(4.7 × 10^{-2} = 0.047\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Rounding each number to \\(1\\) s.\\(f\\)., estimate \\(17.6 ÷ 4.4\\).",
    "options": [
      {
        "text": "about \\(2.5\\)",
        "correct": false,
        "feedback": "Chose about \\(2.5\\). Rounded \\(17.6\\) down to \\(10\\), keeping only its first digit, and divided \\(10 ÷ 4 = 2.5\\).",
        "misconceptionId": "G7-ROUND:d14-A"
      },
      {
        "text": "about \\(4.5\\)",
        "correct": false,
        "feedback": "Chose about \\(4.5\\). Rounded to whole numbers, \\(18\\) and \\(4\\), and divided \\(18 ÷ 4 = 4.5\\), which is \\(2\\) s.\\(f\\). for \\(17.6\\) rather than \\(1\\) s.\\(f\\).",
        "misconceptionId": "G7-ROUND:d14-B"
      },
      {
        "text": "about \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(17.6\\) rounds to \\(20\\) and \\(4.4\\) rounds to \\(4\\) at \\(1\\) s.\\(f\\)., and \\(20 ÷ 4 = 5\\)."
      },
      {
        "text": "about \\(50\\)",
        "correct": false,
        "feedback": "Chose about \\(50\\). Read the rounded \\(4\\) of \\(4.4\\) as \\(0.4\\), then divided \\(20 ÷ 0.4 = 50\\).",
        "misconceptionId": "G7-ROUND:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers estimating a quotient to significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d14-A",
        "description": "Chose about \\(2.5\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(17.6\\) down to \\(10\\), keeping only its first digit, and divided \\(10 ÷ 4 = 2.5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d14-B",
        "description": "Chose about \\(4.5\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to whole numbers, \\(18\\) and \\(4\\), and divided \\(18 ÷ 4 = 4.5\\), which is \\(2\\) s.\\(f\\). for \\(17.6\\) rather than \\(1\\) s.\\(f\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d14-D",
        "description": "Chose about \\(50\\)",
        "rootCause": "Rounding or Significant Figures Error — Read the rounded \\(4\\) of \\(4.4\\) as \\(0.4\\), then divided \\(20 ÷ 0.4 = 50\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Choose the true statement.",
    "options": [
      {
        "text": "\\(0.80 ≥ 0.8\\)",
        "correct": true,
        "feedback": "Correct. \\(0.80 = 0.8\\), and \\(≥\\) means greater than or equal, so \\(0.80 ≥ 0.8\\) is true."
      },
      {
        "text": "\\(0.5 ≤ 0.058\\)",
        "correct": false,
        "feedback": "Chose \\(0.5 ≤ 0.058\\). Ignored the point and the zero and compared \\(5\\) with \\(58\\) as whole numbers. As thousandths \\(0.5 = 0.500\\) and \\(0.058 = 0.058\\), so \\(0.5\\) is greater.",
        "misconceptionId": "G7-DECCOMPARE:d15-B"
      },
      {
        "text": "\\(0.04 ≥ 0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.04 ≥ 0.3\\). Compared only the digits \\(4\\) and \\(3\\) and ignored their places. The \\(4\\) is in the hundredths and the \\(3\\) in the tenths, so \\(0.04 &lt; 0.30\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(0.80 &gt; 0.8\\)",
        "correct": false,
        "feedback": "Chose \\(0.80 &gt; 0.8\\). Took the extra zero as making \\(0.80\\) bigger. A zero at the end changes no value, so \\(0.80 = 0.8\\) and \\(&gt;\\) is false.",
        "misconceptionId": "G7-DECPLACE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing with \\(≤\\) and \\(≥\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d15-B",
        "description": "Chose \\(0.5 ≤ 0.058\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ignored the point and the zero and compared \\(5\\) with \\(58\\) as whole numbers.",
        "remediation": "As thousandths \\(0.5 = 0.500\\) and \\(0.058 = 0.058\\), so \\(0.5\\) is greater."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(0.04 ≥ 0.3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the digits \\(4\\) and \\(3\\) and ignored their places.",
        "remediation": "The \\(4\\) is in the hundredths and the \\(3\\) in the tenths, so \\(0.04 &lt; 0.30\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d15-D",
        "description": "Chose \\(0.80 &gt; 0.8\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the extra zero as making \\(0.80\\) bigger.",
        "remediation": "A zero at the end changes no value, so \\(0.80 = 0.8\\) and \\(&gt;\\) is false."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Evaluate \\(5.3 − 9.64 + (−1.7)\\).",
    "options": [
      {
        "text": "\\(−2.64\\)",
        "correct": false,
        "feedback": "Chose \\(−2.64\\). Treated + \\((−1.7)\\) as + \\(1.7\\), so \\(−4.34 + 1.7 = −2.64\\). Adding a negative takes away: \\(−4.34 − 1.7 = −6.04\\).",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "\\(−6.04\\)",
        "correct": true,
        "feedback": "Correct. First \\(5.3 − 9.64 = −4.34\\), then adding \\(−1.7\\) takes \\(1.7\\) away: \\(−4.34 − 1.7 = −6.04\\)."
      },
      {
        "text": "\\(−6.31\\)",
        "correct": false,
        "feedback": "Chose \\(−6.31\\). Read \\(5.3\\) as \\(5.03\\), with the \\(3\\) in the hundredths place, then \\(5.03 − 9.64 = −4.61\\) and \\(−4.61 − 1.7 = −6.31\\). The \\(3\\) is \\(3\\) tenths: \\(5.30 − 9.64 = −4.34\\) and \\(−4.34 − 1.7 = −6.04\\).",
        "misconceptionId": "G7-DECPLACE:d16-C"
      },
      {
        "text": "\\(2.64\\)",
        "correct": false,
        "feedback": "Chose \\(2.64\\). Subtracted the first pair the wrong way round, \\(9.64 − 5.3 = 4.34\\), then \\(4.34 − 1.7 = 2.64\\). The first pair is \\(5.3 − 9.64 = −4.34\\), and \\(−4.34 − 1.7 = −6.04\\).",
        "misconceptionId": "G7-ROUND:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers a chain of signed decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose \\(−2.64\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated + \\((−1.7)\\) as + \\(1.7\\), so \\(−4.34 + 1.7 = −2.64\\).",
        "remediation": "Adding a negative takes away: \\(−4.34 − 1.7 = −6.04\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d16-C",
        "description": "Chose \\(−6.31\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(5.3\\) as \\(5.03\\), with the \\(3\\) in the hundredths place, then \\(5.03 − 9.64 = −4.61\\) and \\(−4.61 − 1.7 = −6.31\\).",
        "remediation": "The \\(3\\) is \\(3\\) tenths: \\(5.30 − 9.64 = −4.34\\) and \\(−4.34 − 1.7 = −6.04\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d16-D",
        "description": "Chose \\(2.64\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the first pair the wrong way round, \\(9.64 − 5.3 = 4.34\\), then \\(4.34 − 1.7 = 2.64\\).",
        "remediation": "The first pair is \\(5.3 − 9.64 = −4.34\\), and \\(−4.34 − 1.7 = −6.04\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Rounding each factor to \\(1\\) s.\\(f\\)., which estimates \\(6.8 × 4.1\\)?",
    "options": [
      {
        "text": "\\(6 × 4 = 24\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 4 = 24\\). Cut \\(6.8\\) off at \\(6\\) instead of rounding it, though \\(6.8\\) is nearer \\(7\\) than \\(6\\). Rounding \\(6.8\\) to \\(7\\) and \\(4.1\\) to \\(4\\) gives \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-ROUND:d17-A"
      },
      {
        "text": "\\(7 × 5 = 35\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 5 = 35\\). Rounded \\(4.1\\) up to \\(5\\), treating any decimal part as a reason to round up. The digit after the point in \\(4.1\\) is \\(1\\), so \\(4.1\\) rounds down to \\(4\\) and the estimate is \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-ROUND:d17-B"
      },
      {
        "text": "\\(7 + 4 = 11\\)",
        "correct": false,
        "feedback": "Chose \\(7 + 4 = 11\\). Rounded \\(6.8\\) and \\(4.1\\) correctly but then added the rounded numbers instead of multiplying them. The estimate of a product multiplies: \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-ROUND:d17-C"
      },
      {
        "text": "\\(7 × 4 = 28\\)",
        "correct": true,
        "feedback": "Correct. \\(6.8\\) rounds to \\(7\\) and \\(4.1\\) rounds to \\(4\\), so the estimate is \\(7 × 4 = 28\\)."
      }
    ],
    "backward": "No Stage 7 source covers estimating a product of two decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d17-A",
        "description": "Chose \\(6 × 4 = 24\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(6.8\\) off at \\(6\\) instead of rounding it, though \\(6.8\\) is nearer \\(7\\) than \\(6\\).",
        "remediation": "Rounding \\(6.8\\) to \\(7\\) and \\(4.1\\) to \\(4\\) gives \\(7 × 4 = 28\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d17-B",
        "description": "Chose \\(7 × 5 = 35\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.1\\) up to \\(5\\), treating any decimal part as a reason to round up.",
        "remediation": "The digit after the point in \\(4.1\\) is \\(1\\), so \\(4.1\\) rounds down to \\(4\\) and the estimate is \\(7 × 4 = 28\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d17-C",
        "description": "Chose \\(7 + 4 = 11\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(6.8\\) and \\(4.1\\) correctly but then added the rounded numbers instead of multiplying them.",
        "remediation": "The estimate of a product multiplies: \\(7 × 4 = 28\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which lists ALL \\(1\\)-place decimals between \\(0.25\\) and \\(6.5 × 0.1\\)?",
    "options": [
      {
        "text": "\\(0.2\\); \\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\)",
        "correct": false,
        "feedback": "Chose \\(0.2\\); \\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\). Compared tenths digits only and read \\(0.25\\) as \\(0.2\\), so \\(0.2\\) seemed to count; but \\(0.2\\) is below \\(0.25\\), and \\(6.5 × 0.1 = 0.65\\).",
        "misconceptionId": "G7-DECPLACE:d18-A"
      },
      {
        "text": "\\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\)",
        "correct": true,
        "feedback": "Correct. \\(6.5 × 0.1 = 0.65\\), so the \\(1\\)-place decimals above \\(0.25\\) and below \\(0.65\\) are \\(0.3\\), \\(0.4\\), \\(0.5\\) and \\(0.6\\)."
      },
      {
        "text": "\\(0.3\\); \\(0.4\\); \\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\); \\(0.4\\); \\(0.5\\). Cut the upper limit \\(0.65\\) down to \\(0.6\\) and treated \\(0.6\\) as the excluded end; \\(0.6\\) is below \\(0.65\\), so it is inside.",
        "misconceptionId": "G7-OTHER:d18-C"
      },
      {
        "text": "\\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\); \\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\); \\(0.7\\). Rounded the upper limit \\(0.65\\) up to \\(0.7\\) and included it; \\(0.7\\) is above \\(0.65\\), so it is outside.",
        "misconceptionId": "G7-ROUND:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d18-A",
        "description": "Chose \\(0.2\\); \\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Compared tenths digits only and read \\(0.25\\) as \\(0.2\\), so \\(0.2\\) seemed to count; but \\(0.2\\) is below \\(0.25\\), and \\(6.5 × 0.1 = 0.65\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OTHER:d18-C",
        "description": "Chose \\(0.3\\); \\(0.4\\); \\(0.5\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Cut the upper limit \\(0.65\\) down to \\(0.6\\) and treated \\(0.6\\) as the excluded end; \\(0.6\\) is below \\(0.65\\), so it is inside.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ROUND:d18-D",
        "description": "Chose \\(0.3\\); \\(0.4\\); \\(0.5\\); \\(0.6\\); \\(0.7\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the upper limit \\(0.65\\) up to \\(0.7\\) and included it; \\(0.7\\) is above \\(0.65\\), so it is outside.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "How many times the value of the \\(4\\) in \\(0.047\\) is the \\(6\\) in \\(0.62\\)?",
    "options": [
      {
        "text": "\\(15\\) times",
        "correct": true,
        "feedback": "Correct. The \\(4\\) in \\(0.047\\) is worth \\(0.04\\) and the \\(6\\) in \\(0.62\\) is worth \\(0.6\\), and \\(0.6 ÷ 0.04 = 15\\)."
      },
      {
        "text": "\\(10\\) times",
        "correct": false,
        "feedback": "Chose \\(10\\) times. Compared only the places, tenths against hundredths, which are \\(10\\) times apart. The digits differ as well, \\(6\\) and \\(4\\), so the quotient is \\(0.6 ÷ 0.04 = 15\\).",
        "misconceptionId": "G7-DECPLACE:d19-B"
      },
      {
        "text": "\\(24\\) times",
        "correct": false,
        "feedback": "Chose \\(24\\) times. Multiplied the digits, \\(6 × 4 = 24\\), ignoring where each digit sits. 'How many times' needs a division of the values: \\(0.6 ÷ 0.04 = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(1.5\\) times",
        "correct": false,
        "feedback": "Chose \\(1.5\\) times. Divided the digits only, \\(6 ÷ 4 = 1.5\\), ignoring where each digit sits. The values are \\(0.6\\) and \\(0.04\\), so the quotient is \\(0.6 ÷ 0.04 = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d19-B",
        "description": "Chose \\(10\\) times",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Compared only the places, tenths against hundredths, which are \\(10\\) times apart.",
        "remediation": "The digits differ as well, \\(6\\) and \\(4\\), so the quotient is \\(0.6 ÷ 0.04 = 15\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(24\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the digits, \\(6 × 4 = 24\\), ignoring where each digit sits. 'How many times' needs a division of the values: \\(0.6 ÷ 0.04 = 15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-D",
        "description": "Chose \\(1.5\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the digits only, \\(6 ÷ 4 = 1.5\\), ignoring where each digit sits.",
        "remediation": "The values are \\(0.6\\) and \\(0.04\\), so the quotient is \\(0.6 ÷ 0.04 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Work out \\(0.93 ÷ 0.6\\).",
    "options": [
      {
        "text": "\\(155\\)",
        "correct": false,
        "feedback": "Chose \\(155\\). Moved the point two places in the dividend only, \\(93 ÷ 0.6 = 155\\), and left the divisor \\(0.6\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:d20-A"
      },
      {
        "text": "\\(0.155\\)",
        "correct": false,
        "feedback": "Chose \\(0.155\\). Moved the point in the divisor only, \\(0.93 ÷ 6 = 0.155\\), and left the dividend \\(0.93\\) unchanged.",
        "misconceptionId": "G7-SHIFT10:d20-B"
      },
      {
        "text": "\\(1.55\\)",
        "correct": true,
        "feedback": "Correct. Multiplying both by \\(10\\) gives \\(9.3 ÷ 6 = 1.55\\); check \\(0.6 × 1.55 = 0.93\\)."
      },
      {
        "text": "\\(0.33\\)",
        "correct": false,
        "feedback": "Chose \\(0.33\\). Subtracted \\(0.93 − 0.6 = 0.33\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d20-A",
        "description": "Chose \\(155\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places in the dividend only, \\(93 ÷ 0.6 = 155\\), and left the divisor \\(0.6\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:d20-B",
        "description": "Chose \\(0.155\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only, \\(0.93 ÷ 6 = 0.155\\), and left the dividend \\(0.93\\) unchanged.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-OPSWAP:d20-D",
        "description": "Chose \\(0.33\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(0.93 − 0.6 = 0.33\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Order from smallest to largest: \\(−0.6\\); \\(0.06\\); \\(−0.65\\); \\(0.56\\).",
    "options": [
      {
        "text": "\\(0.06\\); \\(0.56\\); \\(−0.6\\); \\(−0.65\\)",
        "correct": false,
        "feedback": "Chose \\(0.06\\); \\(0.56\\); \\(−0.6\\); \\(−0.65\\). Ignored the minus signs, ordered \\(0.06\\), \\(0.56\\), \\(0.6\\) and \\(0.65\\) by size and put the signs back. Below zero a larger absolute value is smaller, so \\(−0.65\\) is the least.",
        "misconceptionId": "G7-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(−0.6\\); \\(−0.65\\); \\(0.06\\); \\(0.56\\)",
        "correct": false,
        "feedback": "Chose \\(−0.6\\); \\(−0.65\\); \\(0.06\\); \\(0.56\\). Put the negatives first but ordered \\(−0.6\\) and \\(−0.65\\) as if positive, \\(0.6 &lt; 0.65\\). Of two negatives the one further from zero is smaller, so \\(−0.65 &lt; −0.6\\).",
        "misconceptionId": "G7-DECPLACE:d21-B"
      },
      {
        "text": "\\(0.56\\); \\(0.06\\); \\(−0.6\\); \\(−0.65\\)",
        "correct": false,
        "feedback": "Chose \\(0.56\\); \\(0.06\\); \\(−0.6\\); \\(−0.65\\). Ordered the numbers correctly but largest first, so the list runs the wrong way. Smallest first starts with \\(−0.65\\).",
        "misconceptionId": "G7-OTHER:d21-C"
      },
      {
        "text": "\\(−0.65\\); \\(−0.6\\); \\(0.06\\); \\(0.56\\)",
        "correct": true,
        "feedback": "Correct. \\(−0.65\\) is \\(0.65\\) below zero and \\(−0.6\\) only \\(0.6\\) below, so \\(−0.65 &lt; −0.6\\), and both are below \\(0.06\\), which is below \\(0.56\\)."
      }
    ],
    "backward": "No Stage 7 source covers negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d21-A",
        "description": "Chose \\(0.06\\); \\(0.56\\); \\(−0.6\\); \\(−0.65\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the minus signs, ordered \\(0.06\\), \\(0.56\\), \\(0.6\\) and \\(0.65\\) by size and put the signs back.",
        "remediation": "Below zero a larger absolute value is smaller, so \\(−0.65\\) is the least."
      },
      {
        "misconceptionId": "G7-DECPLACE:d21-B",
        "description": "Chose \\(−0.6\\); \\(−0.65\\); \\(0.06\\); \\(0.56\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the negatives first but ordered \\(−0.6\\) and \\(−0.65\\) as if positive, \\(0.6 &lt; 0.65\\).",
        "remediation": "Of two negatives the one further from zero is smaller, so \\(−0.65 &lt; −0.6\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d21-C",
        "description": "Chose \\(0.56\\); \\(0.06\\); \\(−0.6\\); \\(−0.65\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Ordered the numbers correctly but largest first, so the list runs the wrong way.",
        "remediation": "Smallest first starts with \\(−0.65\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Find \\(−4.7 − (−0.85) − 1.236\\).",
    "options": [
      {
        "text": "\\(−2.614\\)",
        "correct": false,
        "feedback": "Chose \\(−2.614\\). Worked \\(−4.7 + 0.85 = −3.85\\) correctly but then added the last number, \\(−3.85 + 1.236 = −2.614\\), instead of taking it away. Subtracting gives \\(−3.85 − 1.236 = −5.086\\).",
        "misconceptionId": "G7-OPSWAP:d22-A"
      },
      {
        "text": "\\(−6.786\\)",
        "correct": false,
        "feedback": "Chose \\(−6.786\\). Took − \\((−0.85)\\) as − \\(0.85\\), so \\(−4.7 − 0.85 = −5.55\\) and \\(−5.55 − 1.236 = −6.786\\). Taking away a negative adds: \\(−4.7 + 0.85 = −3.85\\), then \\(−3.85 − 1.236 = −5.086\\).",
        "misconceptionId": "G7-WRONGOP:d22-B"
      },
      {
        "text": "\\(−5.086\\)",
        "correct": true,
        "feedback": "Correct. Taking away \\(−0.85\\) adds it: \\(−4.7 + 0.85 = −3.85\\), then \\(−3.85 − 1.236 = −5.086\\)."
      },
      {
        "text": "\\(−4.456\\)",
        "correct": false,
        "feedback": "Chose \\(−4.456\\). Read \\(−4.7\\) as \\(−4.07\\), with the \\(7\\) in the hundredths place, so \\(−4.07 + 0.85 = −3.22\\) and \\(−3.22 − 1.236 = −4.456\\). The \\(7\\) is \\(7\\) tenths: \\(−4.70 + 0.85 = −3.85\\), then \\(−3.85 − 1.236 = −5.086\\).",
        "misconceptionId": "G7-DECPLACE:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers a chain of signed decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d22-A",
        "description": "Chose \\(−2.614\\)",
        "rootCause": "Wrong Operation Substituted — Worked \\(−4.7 + 0.85 = −3.85\\) correctly but then added the last number, \\(−3.85 + 1.236 = −2.614\\), instead of taking it away.",
        "remediation": "Subtracting gives \\(−3.85 − 1.236 = −5.086\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d22-B",
        "description": "Chose \\(−6.786\\)",
        "rootCause": "Wrong Operation Substituted — Took − \\((−0.85)\\) as − \\(0.85\\), so \\(−4.7 − 0.85 = −5.55\\) and \\(−5.55 − 1.236 = −6.786\\).",
        "remediation": "Taking away a negative adds: \\(−4.7 + 0.85 = −3.85\\), then \\(−3.85 − 1.236 = −5.086\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d22-D",
        "description": "Chose \\(−4.456\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(−4.7\\) as \\(−4.07\\), with the \\(7\\) in the hundredths place, so \\(−4.07 + 0.85 = −3.22\\) and \\(−3.22 − 1.236 = −4.456\\).",
        "remediation": "The \\(7\\) is \\(7\\) tenths: \\(−4.70 + 0.85 = −3.85\\), then \\(−3.85 − 1.236 = −5.086\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "\\(0.6\\) × ☐ = \\(3.3\\). What number is missing?",
    "options": [
      {
        "text": "\\(5.5\\)",
        "correct": true,
        "feedback": "Correct. The missing factor is \\(3.3 ÷ 0.6\\), which is \\(33 ÷ 6 = 5.5\\), and \\(0.6 × 5.5 = 3.3\\)."
      },
      {
        "text": "\\(2.7\\)",
        "correct": false,
        "feedback": "Chose \\(2.7\\). Subtracted \\(3.3 − 0.6 = 2.7\\) as if the factor were missing from a sum. For a product, divide: \\(3.3 ÷ 0.6 = 5.5\\), since \\(0.6 × 5.5 = 3.3\\).",
        "misconceptionId": "G7-RATIO:d23-B"
      },
      {
        "text": "\\(0.55\\)",
        "correct": false,
        "feedback": "Chose \\(0.55\\). Divided \\(3.3 ÷ 6 = 0.55\\), using the digit \\(6\\) instead of \\(0.6\\). Dividing by six tenths gives ten times as much: \\(3.3 ÷ 0.6 = 5.5\\), and \\(0.6 × 5.5 = 3.3\\).",
        "misconceptionId": "G7-WRONGOP:d23-C"
      },
      {
        "text": "\\(1.98\\)",
        "correct": false,
        "feedback": "Chose \\(1.98\\). Multiplied \\(3.3 × 0.6 = 1.98\\) instead of dividing by the known factor. The missing factor is \\(3.3 ÷ 0.6 = 5.5\\), and \\(0.6 × 5.5 = 3.3\\).",
        "misconceptionId": "G7-RATIO:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing decimal factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d23-B",
        "description": "Chose \\(2.7\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(3.3 − 0.6 = 2.7\\) as if the factor were missing from a sum.",
        "remediation": "For a product, divide: \\(3.3 ÷ 0.6 = 5.5\\), since \\(0.6 × 5.5 = 3.3\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d23-C",
        "description": "Chose \\(0.55\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(3.3 ÷ 6 = 0.55\\), using the digit \\(6\\) instead of \\(0.6\\).",
        "remediation": "Dividing by six tenths gives ten times as much: \\(3.3 ÷ 0.6 = 5.5\\), and \\(0.6 × 5.5 = 3.3\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d23-D",
        "description": "Chose \\(1.98\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(3.3 × 0.6 = 1.98\\) instead of dividing by the known factor.",
        "remediation": "The missing factor is \\(3.3 ÷ 0.6 = 5.5\\), and \\(0.6 × 5.5 = 3.3\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Check: \\(6.4 ÷ 0.8 = 8\\) and \\(0.8 × 0.5 &gt; 0.5\\). Which verdict is right?",
    "options": [
      {
        "text": "Both are true",
        "correct": false,
        "feedback": "Chose Both are true. Assumed multiplying makes bigger and compared \\(0.8\\) with \\(0.5\\) instead of working out \\(0.8 × 0.5 = 0.4\\), which is below \\(0.5\\).",
        "misconceptionId": "G7-WRONGOP:d24-A"
      },
      {
        "text": "Only the second is false; \\(0.8 × 0.5\\) is \\(0.4\\), not above \\(0.5\\)",
        "correct": true,
        "feedback": "Correct. \\(6.4 ÷ 0.8 = 8\\), so the first claim is true; \\(0.8 × 0.5 = 0.4\\), which is less than \\(0.5\\), so the second is false."
      },
      {
        "text": "Both are false; \\(6.4 ÷ 0.8\\) is \\(0.8\\) and \\(0.8 × 0.5\\) is \\(0.4\\)",
        "correct": false,
        "feedback": "Chose Both are false; \\(6.4 ÷ 0.8\\) is \\(0.8\\) and \\(0.8 × 0.5\\) is \\(0.4\\). Moved the point in the divisor only, \\(6.4 ÷ 8 = 0.8\\), and called the first claim false; moving both points gives \\(64 ÷ 8 = 8\\), so it is true.",
        "misconceptionId": "G7-SHIFT10:d24-C"
      },
      {
        "text": "Only the second is false; \\(0.8 × 0.5\\) is \\(0.04\\)",
        "correct": false,
        "feedback": "Chose Only the second is false; \\(0.8 × 0.5\\) is \\(0.04\\). Multiplied \\(8 × 5 = 40\\) and counted three places, one for each factor and one for the zero, giving \\(0.040\\); the factors have \\(2\\) places in all, so \\(0.8 × 0.5 = 0.40 = 0.4\\).",
        "misconceptionId": "G7-RATIO:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d24-A",
        "description": "Chose Both are true",
        "rootCause": "Wrong Operation Substituted — Assumed multiplying makes bigger and compared \\(0.8\\) with \\(0.5\\) instead of working out \\(0.8 × 0.5 = 0.4\\), which is below \\(0.5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SHIFT10:d24-C",
        "description": "Chose Both are false; \\(6.4 ÷ 0.8\\) is \\(0.8\\) and \\(0.8 × 0.5\\) is \\(0.4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only, \\(6.4 ÷ 8 = 0.8\\), and called the first claim false; moving both points gives \\(64 ÷ 8 = 8\\), so it is true.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-RATIO:d24-D",
        "description": "Chose Only the second is false; \\(0.8 × 0.5\\) is \\(0.04\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(8 × 5 = 40\\) and counted three places, one for each factor and one for the zero, giving \\(0.040\\); the factors have \\(2\\) places in all, so \\(0.8 × 0.5 = 0.40 = 0.4\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "The \\(9\\) in \\(0.94\\) is how many times the \\(2\\) in \\(0.025\\)?",
    "options": [
      {
        "text": "\\(4.5\\) times",
        "correct": false,
        "feedback": "Chose \\(4.5\\) times. Divided the digits only, \\(9 ÷ 2 = 4.5\\), ignoring where each digit sits. The values are \\(0.9\\) and \\(0.02\\), so the quotient is \\(0.9 ÷ 0.02 = 45\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(45\\) times",
        "correct": true,
        "feedback": "Correct. The \\(9\\) in \\(0.94\\) is worth \\(0.9\\) and the \\(2\\) in \\(0.025\\) is worth \\(0.02\\), and \\(0.9 ÷ 0.02 = 45\\)."
      },
      {
        "text": "\\(36\\) times",
        "correct": false,
        "feedback": "Chose \\(36\\) times. Divided by the whole decimal part \\(0.025\\) instead of by the value of the \\(2\\), so \\(0.9 ÷ 0.025 = 36\\). The \\(2\\) in \\(0.025\\) is worth only \\(0.02\\), so the quotient is \\(0.9 ÷ 0.02 = 45\\).",
        "misconceptionId": "G7-WRONGOP:r1-C"
      },
      {
        "text": "\\(7\\) times",
        "correct": false,
        "feedback": "Chose \\(7\\) times. Subtracted the digits, \\(9 − 2 = 7\\), ignoring where each digit sits. How many times asks for a quotient, and \\(0.9 ÷ 0.02 = 45\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the values of two digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose \\(4.5\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the digits only, \\(9 ÷ 2 = 4.5\\), ignoring where each digit sits.",
        "remediation": "The values are \\(0.9\\) and \\(0.02\\), so the quotient is \\(0.9 ÷ 0.02 = 45\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r1-C",
        "description": "Chose \\(36\\) times",
        "rootCause": "Wrong Operation Substituted — Divided by the whole decimal part \\(0.025\\) instead of by the value of the \\(2\\), so \\(0.9 ÷ 0.025 = 36\\).",
        "remediation": "The \\(2\\) in \\(0.025\\) is worth only \\(0.02\\), so the quotient is \\(0.9 ÷ 0.02 = 45\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-D",
        "description": "Chose \\(7\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the digits, \\(9 − 2 = 7\\), ignoring where each digit sits.",
        "remediation": "How many times asks for a quotient, and \\(0.9 ÷ 0.02 = 45\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Complete: ☐ = \\(1.35 ÷ 0.6\\).",
    "options": [
      {
        "text": "\\(0.225\\)",
        "correct": false,
        "feedback": "Chose \\(0.225\\). Divided \\(1.35\\) by \\(6\\) in place of \\(0.6\\), so \\(1.35 ÷ 6 = 0.225\\), which is a tenth of the true quotient.",
        "misconceptionId": "G7-DECPLACE:r2-A"
      },
      {
        "text": "\\(0.81\\)",
        "correct": false,
        "feedback": "Chose \\(0.81\\). Treated the ÷ as ×, so \\(1.35 × 0.6 = 0.81\\); but dividing by a number below \\(1\\) gives more than \\(1.35\\), not less.",
        "misconceptionId": "G7-OTHER:r2-B"
      },
      {
        "text": "\\(1.95\\)",
        "correct": false,
        "feedback": "Chose \\(1.95\\). Combined the two numbers by addition, \\(1.35 + 0.6 = 1.95\\), which does not undo a multiplication by \\(0.6\\).",
        "misconceptionId": "G7-INVERSE:r2-C"
      },
      {
        "text": "\\(2.25\\)",
        "correct": true,
        "feedback": "Correct. Multiplying both by \\(10\\) gives \\(13.5 ÷ 6 = 2.25\\); check \\(0.6 × 2.25 = 1.35\\). (bw: earlier in this chapter the same skill was used for dividing by a one place decimal)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:r2-A",
        "description": "Chose \\(0.225\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(1.35\\) by \\(6\\) in place of \\(0.6\\), so \\(1.35 ÷ 6 = 0.225\\), which is a tenth of the true quotient.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OTHER:r2-B",
        "description": "Chose \\(0.81\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated the ÷ as ×, so \\(1.35 × 0.6 = 0.81\\); but dividing by a number below \\(1\\) gives more than \\(1.35\\), not less.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INVERSE:r2-C",
        "description": "Chose \\(1.95\\)",
        "rootCause": "Inverse Operation Not Used to Check — Combined the two numbers by addition, \\(1.35 + 0.6 = 1.95\\), which does not undo a multiplication by \\(0.6\\).",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Greatest to least: \\(−0.45\\); \\(0.54\\); \\(−0.054\\); \\(−0.405\\).",
    "options": [
      {
        "text": "\\(0.54\\); \\(−0.054\\); \\(−0.45\\); \\(−0.405\\)",
        "correct": false,
        "feedback": "Chose \\(0.54\\); \\(−0.054\\); \\(−0.45\\); \\(−0.405\\). Ordered the negatives by the tenths digit alone and left \\(−0.45\\) and \\(−0.405\\), which both have \\(4\\) tenths, in the order printed. The hundredths decide it: \\(−0.405\\) is closer to zero than \\(−0.45\\), so it is greater.",
        "misconceptionId": "G7-DECCOMPARE:r3-A"
      },
      {
        "text": "\\(0.54\\); \\(−0.405\\); \\(−0.45\\); \\(−0.054\\)",
        "correct": false,
        "feedback": "Chose \\(0.54\\); \\(−0.405\\); \\(−0.45\\); \\(−0.054\\). Dropped the zero after the point and read \\(−0.054\\) as \\(−0.54\\), which would be the least. With the zero it is only \\(54\\) thousandths below zero, the closest to zero of the negatives.",
        "misconceptionId": "G7-DECCOMPARE:r3-B"
      },
      {
        "text": "\\(0.54\\); \\(−0.054\\); \\(−0.405\\); \\(−0.45\\)",
        "correct": true,
        "feedback": "Correct. \\(0.54\\) is the only positive number; of the negatives \\(−0.054\\) is nearest zero, then \\(−0.405\\), then \\(−0.45\\)."
      },
      {
        "text": "\\(−0.45\\); \\(−0.405\\); \\(−0.054\\); \\(0.54\\)",
        "correct": false,
        "feedback": "Chose \\(−0.45\\); \\(−0.405\\); \\(−0.054\\); \\(0.54\\). Ordered the numbers correctly but least first, when greatest first was asked. The greatest, \\(0.54\\), must lead.",
        "misconceptionId": "G7-COMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering decimals with negatives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r3-A",
        "description": "Chose \\(0.54\\); \\(−0.054\\); \\(−0.45\\); \\(−0.405\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered the negatives by the tenths digit alone and left \\(−0.45\\) and \\(−0.405\\), which both have \\(4\\) tenths, in the order printed.",
        "remediation": "The hundredths decide it: \\(−0.405\\) is closer to zero than \\(−0.45\\), so it is greater."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-B",
        "description": "Chose \\(0.54\\); \\(−0.405\\); \\(−0.45\\); \\(−0.054\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero after the point and read \\(−0.054\\) as \\(−0.54\\), which would be the least.",
        "remediation": "With the zero it is only \\(54\\) thousandths below zero, the closest to zero of the negatives."
      },
      {
        "misconceptionId": "G7-COMPARE:r3-D",
        "description": "Chose \\(−0.45\\); \\(−0.405\\); \\(−0.054\\); \\(0.54\\)",
        "rootCause": "Values Not Actually Compared — Ordered the numbers correctly but least first, when greatest first was asked.",
        "remediation": "The greatest, \\(0.54\\), must lead."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Calculate \\(3.6 + (−8.45) − (−2.075)\\).",
    "options": [
      {
        "text": "\\(−2.775\\)",
        "correct": true,
        "feedback": "Correct. \\(3.6 + (−8.45) = −4.85\\), then taking away \\(−2.075\\) adds it: \\(−4.85 + 2.075 = −2.775\\)."
      },
      {
        "text": "\\(2.775\\)",
        "correct": false,
        "feedback": "Chose \\(2.775\\). Found the sizes \\(4.85 − 2.075 = 2.775\\) and gave the answer a plus sign because the first number, \\(3.6\\), is positive. The larger size, \\(4.85\\), is the negative one, so the answer is \\(−2.775\\).",
        "misconceptionId": "G7-COMPARE:r4-B"
      },
      {
        "text": "\\(−6.925\\)",
        "correct": false,
        "feedback": "Chose \\(−6.925\\). Took − \\((−2.075)\\) as − \\(2.075\\), so \\(−4.85 − 2.075 = −6.925\\). Taking away a negative adds: \\(−4.85 + 2.075 = −2.775\\).",
        "misconceptionId": "G7-WRONGOP:r4-C"
      },
      {
        "text": "\\(−2.1\\)",
        "correct": false,
        "feedback": "Chose \\(−2.1\\). Dropped the zero from \\(2.075\\) and used \\(2.75\\), so \\(−4.85 + 2.75 = −2.1\\). The zero holds the tenths place, so \\(−4.85 + 2.075 = −2.775\\).",
        "misconceptionId": "G7-DECCOMPARE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a chain of signed decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r4-B",
        "description": "Chose \\(2.775\\)",
        "rootCause": "Values Not Actually Compared — Found the sizes \\(4.85 − 2.075 = 2.775\\) and gave the answer a plus sign because the first number, \\(3.6\\), is positive.",
        "remediation": "The larger size, \\(4.85\\), is the negative one, so the answer is \\(−2.775\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r4-C",
        "description": "Chose \\(−6.925\\)",
        "rootCause": "Wrong Operation Substituted — Took − \\((−2.075)\\) as − \\(2.075\\), so \\(−4.85 − 2.075 = −6.925\\).",
        "remediation": "Taking away a negative adds: \\(−4.85 + 2.075 = −2.775\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r4-D",
        "description": "Chose \\(−2.1\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero from \\(2.075\\) and used \\(2.75\\), so \\(−4.85 + 2.75 = −2.1\\).",
        "remediation": "The zero holds the tenths place, so \\(−4.85 + 2.075 = −2.775\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "☐ × \\(0.8 = 6.8\\). What number is missing?",
    "options": [
      {
        "text": "\\(5.44\\)",
        "correct": false,
        "feedback": "Chose \\(5.44\\). Multiplied \\(6.8 × 0.8 = 5.44\\) instead of dividing by the known factor. The missing factor is \\(6.8 ÷ 0.8 = 8.5\\), because \\(8.5 × 0.8 = 6.8\\).",
        "misconceptionId": "G7-RATIO:r5-A"
      },
      {
        "text": "\\(8.5\\)",
        "correct": true,
        "feedback": "Correct. The missing factor is \\(6.8 ÷ 0.8\\), which is \\(68 ÷ 8 = 8.5\\), and \\(8.5 × 0.8 = 6.8\\)."
      },
      {
        "text": "\\(7.6\\)",
        "correct": false,
        "feedback": "Chose \\(7.6\\). Added \\(6.8 + 0.8 = 7.6\\), treating the product as a sum. A missing factor comes from dividing: \\(6.8 ÷ 0.8 = 8.5\\), and \\(8.5 × 0.8 = 6.8\\).",
        "misconceptionId": "G7-RATIO:r5-C"
      },
      {
        "text": "\\(0.085\\)",
        "correct": false,
        "feedback": "Chose \\(0.085\\). Divided \\(6.8\\) by \\(0.8\\) but moved the points in opposite directions, \\(0.8\\) to \\(8\\) and \\(6.8\\) to \\(0.68\\), so \\(0.68 ÷ 8 = 0.085\\). Both points move the same way: \\(68 ÷ 8 = 8.5\\).",
        "misconceptionId": "G7-DECCOMPARE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing decimal factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r5-A",
        "description": "Chose \\(5.44\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(6.8 × 0.8 = 5.44\\) instead of dividing by the known factor.",
        "remediation": "The missing factor is \\(6.8 ÷ 0.8 = 8.5\\), because \\(8.5 × 0.8 = 6.8\\)."
      },
      {
        "misconceptionId": "G7-RATIO:r5-C",
        "description": "Chose \\(7.6\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(6.8 + 0.8 = 7.6\\), treating the product as a sum.",
        "remediation": "A missing factor comes from dividing: \\(6.8 ÷ 0.8 = 8.5\\), and \\(8.5 × 0.8 = 6.8\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r5-D",
        "description": "Chose \\(0.085\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Divided \\(6.8\\) by \\(0.8\\) but moved the points in opposite directions, \\(0.8\\) to \\(8\\) and \\(6.8\\) to \\(0.68\\), so \\(0.68 ÷ 8 = 0.085\\).",
        "remediation": "Both points move the same way: \\(68 ÷ 8 = 8.5\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Check: \\(0.7 × 0.08 = 0.56\\) and \\(3.6 ÷ 0.9 &gt; 3.6\\). Which verdict is right?",
    "options": [
      {
        "text": "Only the first is false; \\(0.7 × 0.08\\) is \\(0.056\\)",
        "correct": true,
        "feedback": "Correct. \\(0.7 × 0.08 = 0.056\\), not \\(0.56\\), so the first claim is false; \\(3.6 ÷ 0.9 = 4\\), which is above \\(3.6\\), so the second is true."
      },
      {
        "text": "Both are false; the second gives a number below \\(3.6\\)",
        "correct": false,
        "feedback": "Chose Both are false; the second gives a number below \\(3.6\\). Assumed dividing always makes a number smaller and did not divide; \\(3.6 ÷ 0.9 = 4\\), which is above \\(3.6\\), so the second claim is true.",
        "misconceptionId": "G7-COMPARE:r6-B"
      },
      {
        "text": "Both are true",
        "correct": false,
        "feedback": "Chose Both are true. Multiplied \\(7 × 8 = 56\\) and wrote \\(0.56\\), dropping a zero when placing the point; the factors have \\(1 + 2 = 3\\) places, so \\(0.7 × 0.08 = 0.056\\) and the first claim fails.",
        "misconceptionId": "G7-DECPLACE:r6-C"
      },
      {
        "text": "Only the first is false; \\(0.7 × 0.08\\) is \\(5.6\\)",
        "correct": false,
        "feedback": "Chose Only the first is false; \\(0.7 × 0.08\\) is \\(5.6\\). Multiplied \\(7 × 8 = 56\\) and used the \\(1\\) place of \\(0.7\\) only, giving \\(5.6\\); both factors count, \\(1 + 2 = 3\\) places, so the product is \\(0.056\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking two claims and correcting the false one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r6-B",
        "description": "Chose Both are false; the second gives a number below \\(3.6\\)",
        "rootCause": "Values Not Actually Compared — Assumed dividing always makes a number smaller and did not divide; \\(3.6 ÷ 0.9 = 4\\), which is above \\(3.6\\), so the second claim is true.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-DECPLACE:r6-C",
        "description": "Chose Both are true",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied \\(7 × 8 = 56\\) and wrote \\(0.56\\), dropping a zero when placing the point; the factors have \\(1 + 2 = 3\\) places, so \\(0.7 × 0.08 = 0.056\\) and the first claim fails.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-D",
        "description": "Chose Only the first is false; \\(0.7 × 0.08\\) is \\(5.6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7 × 8 = 56\\) and used the \\(1\\) place of \\(0.7\\) only, giving \\(5.6\\); both factors count, \\(1 + 2 = 3\\) places, so the product is \\(0.056\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Which number fills the box: \\(63\\) ÷ ☐ = \\(0.063\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Wrote the number of places the point moves, \\(3\\), instead of the power of ten. Three places means \\(10 × 10 × 10 = 1000\\), so the box holds \\(10^{3}\\).",
        "misconceptionId": "G7-DECCOMPARE:r7-A"
      },
      {
        "text": "\\(10^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{4}\\). Moved the point four places left, counting the zero in front of the point as well. Only three places are needed to reach \\(0.063\\), so the box holds \\(10^{3}\\).",
        "misconceptionId": "G7-DECCOMPARE:r7-B"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Handed back the dividend, \\(63\\), as the divisor. \\(63 ÷ 63 = 1\\), which is far from \\(0.063\\), so the box holds \\(10^{3}\\).",
        "misconceptionId": "G7-WORKBACK:r7-C"
      },
      {
        "text": "\\(10^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(63\\) → \\(0.063\\) moves the point three places left, so the box holds \\(10^{3}\\): \\(63 ÷ 1000 = 0.063\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing power of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r7-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Wrote the number of places the point moves, \\(3\\), instead of the power of ten.",
        "remediation": "Three places means \\(10 × 10 × 10 = 1000\\), so the box holds \\(10^{3}\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r7-B",
        "description": "Chose \\(10^{4}\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Moved the point four places left, counting the zero in front of the point as well.",
        "remediation": "Only three places are needed to reach \\(0.063\\), so the box holds \\(10^{3}\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:r7-C",
        "description": "Chose \\(63\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Handed back the dividend, \\(63\\), as the divisor.",
        "remediation": "\\(63 ÷ 63 = 1\\), which is far from \\(0.063\\), so the box holds \\(10^{3}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Using \\(38 ÷ 4 = 9.5\\), what is \\(3.8 ÷ 0.4\\)?",
    "options": [
      {
        "text": "\\(4.2\\)",
        "correct": false,
        "feedback": "Chose \\(4.2\\). Joined the two numbers by addition, \\(3.8 + 0.4 = 4.2\\), which does not answer how many lots of \\(0.4\\) fit into \\(3.8\\).",
        "misconceptionId": "G7-OTHER:r8-A"
      },
      {
        "text": "\\(0.95\\)",
        "correct": false,
        "feedback": "Chose \\(0.95\\). Divided \\(3.8\\) by \\(4\\) without changing the \\(0.4\\) to \\(4\\), so \\(3.8 ÷ 4 = 0.95\\), which is the answer only if the divisor had been \\(4\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(9.5\\)",
        "correct": true,
        "feedback": "Correct. Multiplying \\(3.8\\) and \\(0.4\\) by \\(10\\) gives \\(38 ÷ 4\\), so the answer is \\(9.5\\) as well. (bw: earlier in this chapter the same skill was used for placing the point from a whole number quotient)"
      },
      {
        "text": "\\(1.52\\)",
        "correct": false,
        "feedback": "Chose \\(1.52\\). Treated the ÷ as ×, \\(3.8 × 0.4 = 1.52\\), and so shrank the number where dividing by \\(0.4\\) enlarges it.",
        "misconceptionId": "G7-OTHER:r8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r8-A",
        "description": "Chose \\(4.2\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Joined the two numbers by addition, \\(3.8 + 0.4 = 4.2\\), which does not answer how many lots of \\(0.4\\) fit into \\(3.8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-B",
        "description": "Chose \\(0.95\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(3.8\\) by \\(4\\) without changing the \\(0.4\\) to \\(4\\), so \\(3.8 ÷ 4 = 0.95\\), which is the answer only if the divisor had been \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:r8-D",
        "description": "Chose \\(1.52\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated the ÷ as ×, \\(3.8 × 0.4 = 1.52\\), and so shrank the number where dividing by \\(0.4\\) enlarges it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Write \\(7.0486\\) correct to \\(3\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(7.04\\)",
        "correct": false,
        "feedback": "Chose \\(7.04\\). Dropped the digits after the third figure without rounding, keeping \\(7.04\\). The next digit is \\(8\\), which is \\(5\\) or more, so the \\(4\\) rises to \\(5\\): \\(7.05\\).",
        "misconceptionId": "G7-ROUND:r9-A"
      },
      {
        "text": "\\(7.049\\)",
        "correct": false,
        "feedback": "Chose \\(7.049\\). Rounded to \\(3\\) decimal places, \\(7.049\\), instead of \\(3\\) significant figures. The three figures are \\(7\\), \\(0\\) and \\(4\\), so the rounding stops after the \\(4\\).",
        "misconceptionId": "G7-ROUND:r9-B"
      },
      {
        "text": "\\(7.0\\)",
        "correct": false,
        "feedback": "Chose \\(7.0\\). Stopped after the \\(0\\), keeping two figures instead of three. The zero between digits is a figure, so the third figure is the \\(4\\).",
        "misconceptionId": "G7-WRONGOP:r9-C"
      },
      {
        "text": "\\(7.05\\)",
        "correct": true,
        "feedback": "Correct. The three figures are \\(7\\), \\(0\\) and \\(4\\), the next digit is \\(8\\), so \\(7.04\\) rounds up to \\(7.05\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding to significant figures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r9-A",
        "description": "Chose \\(7.04\\)",
        "rootCause": "Rounding or Significant Figures Error — Dropped the digits after the third figure without rounding, keeping \\(7.04\\).",
        "remediation": "The next digit is \\(8\\), which is \\(5\\) or more, so the \\(4\\) rises to \\(5\\): \\(7.05\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r9-B",
        "description": "Chose \\(7.049\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to \\(3\\) decimal places, \\(7.049\\), instead of \\(3\\) significant figures.",
        "remediation": "The three figures are \\(7\\), \\(0\\) and \\(4\\), so the rounding stops after the \\(4\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-C",
        "description": "Chose \\(7.0\\)",
        "rootCause": "Wrong Operation Substituted — Stopped after the \\(0\\), keeping two figures instead of three.",
        "remediation": "The zero between digits is a figure, so the third figure is the \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Simplify \\(−2.5 − (−6.35)\\).",
    "options": [
      {
        "text": "\\(8.85\\)",
        "correct": false,
        "feedback": "Chose \\(8.85\\). Added the sizes, \\(2.5 + 6.35 = 8.85\\), and made the answer positive without using the signs. The signs differ in effect: \\(6.35 − 2.5 = 3.85\\), so \\(−2.5 + 6.35 = 3.85\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-A"
      },
      {
        "text": "\\(−8.85\\)",
        "correct": false,
        "feedback": "Chose \\(−8.85\\). Treated the double sign as a single minus, so \\(−2.5 − 6.35 = −8.85\\). Taking away a negative adds: \\(−2.5 + 6.35 = 3.85\\).",
        "misconceptionId": "G7-WRONGOP:r10-B"
      },
      {
        "text": "\\(3.85\\)",
        "correct": true,
        "feedback": "Correct. Taking away \\(−6.35\\) adds it: \\(−2.5 + 6.35 = 3.85\\)."
      },
      {
        "text": "\\(−3.85\\)",
        "correct": false,
        "feedback": "Chose \\(−3.85\\). Found the gap between the sizes, \\(6.35 − 2.5 = 3.85\\), then gave it the sign of the first number. The larger size, \\(6.35\\), is positive, so the result is +\\(3.85\\).",
        "misconceptionId": "G7-COMPARE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a negative decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r10-A",
        "description": "Chose \\(8.85\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the sizes, \\(2.5 + 6.35 = 8.85\\), and made the answer positive without using the signs.",
        "remediation": "The signs differ in effect: \\(6.35 − 2.5 = 3.85\\), so \\(−2.5 + 6.35 = 3.85\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r10-B",
        "description": "Chose \\(−8.85\\)",
        "rootCause": "Wrong Operation Substituted — Treated the double sign as a single minus, so \\(−2.5 − 6.35 = −8.85\\).",
        "remediation": "Taking away a negative adds: \\(−2.5 + 6.35 = 3.85\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r10-D",
        "description": "Chose \\(−3.85\\)",
        "rootCause": "Values Not Actually Compared — Found the gap between the sizes, \\(6.35 − 2.5 = 3.85\\), then gave it the sign of the first number.",
        "remediation": "The larger size, \\(6.35\\), is positive, so the result is +\\(3.85\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Given \\(24 × 35 = 840\\), find \\(0.24 × 3.5\\).",
    "options": [
      {
        "text": "\\(0.084\\)",
        "correct": false,
        "feedback": "Chose \\(0.084\\). Counted \\(0.24\\) as three places (the \\(0\\), the \\(2\\) and the \\(4\\)), so \\(3 + 1 = 4\\) places, and pointed off four places in \\(840\\). Only the digits after the points count: \\(2 + 1 = 3\\) places, so \\(840\\) becomes \\(0.84\\) once the trailing zero is dropped.",
        "misconceptionId": "G7-SHIFT10:r11-A"
      },
      {
        "text": "\\(0.84\\)",
        "correct": true,
        "feedback": "Correct. \\(0.24\\) has \\(2\\) places and \\(3.5\\) has \\(1\\), so \\(2 + 1 = 3\\) places; \\(840\\) becomes \\(0.84\\) once the trailing zero is dropped."
      },
      {
        "text": "\\(3.74\\)",
        "correct": false,
        "feedback": "Chose \\(3.74\\). Added \\(0.24 + 3.5 = 3.74\\) instead of using the given product. The digits come from multiplying, \\(24 × 35 = 840\\), and \\(2 + 1 = 3\\) places give \\(0.84\\).",
        "misconceptionId": "G7-WRONGOP:r11-C"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Pointed off one place in \\(840\\), the places of \\(3.5\\) alone, ignoring the two in \\(0.24\\). The counts add, \\(2 + 1 = 3\\), so the point goes three places in and \\(840\\) becomes \\(0.84\\).",
        "misconceptionId": "G7-SHIFT10:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing the point from a given whole-number product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r11-A",
        "description": "Chose \\(0.084\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Counted \\(0.24\\) as three places (the \\(0\\), the \\(2\\) and the \\(4\\)), so \\(3 + 1 = 4\\) places, and pointed off four places in \\(840\\).",
        "remediation": "Only the digits after the points count: \\(2 + 1 = 3\\) places, so \\(840\\) becomes \\(0.84\\) once the trailing zero is dropped."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-C",
        "description": "Chose \\(3.74\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(0.24 + 3.5 = 3.74\\) instead of using the given product.",
        "remediation": "The digits come from multiplying, \\(24 × 35 = 840\\), and \\(2 + 1 = 3\\) places give \\(0.84\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r11-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Pointed off one place in \\(840\\), the places of \\(3.5\\) alone, ignoring the two in \\(0.24\\).",
        "remediation": "The counts add, \\(2 + 1 = 3\\), so the point goes three places in and \\(840\\) becomes \\(0.84\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is it true that a decimal below \\(1\\) stays below \\(1\\) after ÷ \\(0.1\\)?",
    "options": [
      {
        "text": "False; \\(0.6 ÷ 0.1 = 6\\), which is greater than \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(0.6 ÷ 0.1 = 6\\), which is greater than \\(1\\), so the claim fails for \\(0.6\\); one counterexample is enough."
      },
      {
        "text": "False; every decimal below \\(1\\) gives more than \\(1\\) after ÷ \\(0.1\\)",
        "correct": false,
        "feedback": "Chose False; every decimal below \\(1\\) gives more than \\(1\\) after ÷ \\(0.1\\). Read the counterexample \\(0.6 ÷ 0.1 = 6\\) as a rule for all; \\(0.04 ÷ 0.1 = 0.4\\) stays below \\(1\\), so only some decimals go above \\(1\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-B"
      },
      {
        "text": "True; \\(0.04 ÷ 0.1 = 0.4\\) stays below \\(1\\), so it always will",
        "correct": false,
        "feedback": "Chose True; \\(0.04 ÷ 0.1 = 0.4\\) stays below \\(1\\), so it always will. Tried one number and generalised from it; a single example cannot prove always, and \\(0.6 ÷ 0.1 = 6\\) breaks the claim.",
        "misconceptionId": "G7-OTHER:r12-C"
      },
      {
        "text": "True; ÷ \\(0.1\\) moves the point left, so the number shrinks",
        "correct": false,
        "feedback": "Chose True; ÷ \\(0.1\\) moves the point left, so the number shrinks. Moved the point left, as for ÷ \\(10\\), but ÷ \\(0.1\\) is the same as × \\(10\\) and moves it right: \\(0.6 ÷ 0.1 = 6\\).",
        "misconceptionId": "G7-SHIFT10:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about ÷ \\(0.1\\) with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r12-B",
        "description": "Chose False; every decimal below \\(1\\) gives more than \\(1\\) after ÷ \\(0.1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the counterexample \\(0.6 ÷ 0.1 = 6\\) as a rule for all; \\(0.04 ÷ 0.1 = 0.4\\) stays below \\(1\\), so only some decimals go above \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:r12-C",
        "description": "Chose True; \\(0.04 ÷ 0.1 = 0.4\\) stays below \\(1\\), so it always will",
        "rootCause": "Not Yet Grouped (Grade 7) — Tried one number and generalised from it; a single example cannot prove always, and \\(0.6 ÷ 0.1 = 6\\) breaks the claim.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SHIFT10:r12-D",
        "description": "Chose True; ÷ \\(0.1\\) moves the point left, so the number shrinks",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point left, as for ÷ \\(10\\), but ÷ \\(0.1\\) is the same as × \\(10\\) and moves it right: \\(0.6 ÷ 0.1 = 6\\).",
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
  title: "Decimals — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Place value and powers of ten, comparing, ordering and rounding, multiplying decimals, dividing decimals, adding, subtracting and simplifying, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a decimal is written with a point, like 4.25, and a negative number with a minus sign, like −0.6. A power of ten is written like 10³. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
