// Decimals — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-decimals-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch2DecimalsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-2-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 3;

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
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which expression equals \\(72 ÷ 0.01\\)?",
    "options": [
      {
        "text": "\\(72 ÷ 100\\)",
        "correct": false,
        "feedback": "Chose \\(72 ÷ 100\\). Read ÷ \\(0.01\\) as ÷ \\(100\\), keeping the divide sign and the digits of \\(0.01\\). Dividing by a number below \\(1\\) makes the result bigger, so it equals \\(72 × 100\\).",
        "misconceptionId": "G7-COMPARE:w1-A"
      },
      {
        "text": "\\(72 × 10\\)",
        "correct": false,
        "feedback": "Chose \\(72 × 10\\). Moved the point one place, as for ÷ \\(0.1\\), instead of two places for \\(0.01\\). Hundredths need two places, so the expression is \\(72 × 100\\).",
        "misconceptionId": "G7-SHIFT10:w1-B"
      },
      {
        "text": "\\(72 × 100\\)",
        "correct": true,
        "feedback": "Correct. ÷ \\(0.01\\) asks how many hundredths fit, which is × \\(100\\), so \\(72 ÷ 0.01 = 72 × 100\\)."
      },
      {
        "text": "\\(72 ÷ 10\\)",
        "correct": false,
        "feedback": "Chose \\(72 ÷ 10\\). Took ÷ \\(0.01\\) as ÷ \\(0.1\\) and then ÷ \\(0.1\\) as ÷ \\(10\\). Dividing by \\(0.01\\) is × \\(100\\), the opposite of ÷ \\(10\\), so the expression is \\(72 × 100\\).",
        "misconceptionId": "G7-DECCOMPARE:w1-D"
      }
    ],
    "retryHint": "Ask how many hundredths fit into \\(1\\), then use that to turn the division into a multiplication.",
    "backward": "No Stage 7 source covers dividing by \\(0.01\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w1-A",
        "description": "Chose \\(72 ÷ 100\\)",
        "rootCause": "Values Not Actually Compared — Read ÷ \\(0.01\\) as ÷ \\(100\\), keeping the divide sign and the digits of \\(0.01\\).",
        "remediation": "Dividing by a number below \\(1\\) makes the result bigger, so it equals \\(72 × 100\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w1-B",
        "description": "Chose \\(72 × 10\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place, as for ÷ \\(0.1\\), instead of two places for \\(0.01\\).",
        "remediation": "Hundredths need two places, so the expression is \\(72 × 100\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:w1-D",
        "description": "Chose \\(72 ÷ 10\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Took ÷ \\(0.01\\) as ÷ \\(0.1\\) and then ÷ \\(0.1\\) as ÷ \\(10\\).",
        "remediation": "Dividing by \\(0.01\\) is × \\(100\\), the opposite of ÷ \\(10\\), so the expression is \\(72 × 100\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which has the same value as \\(4.2 ÷ 0.6\\)?",
    "options": [
      {
        "text": "\\(0.42 ÷ 6\\)",
        "correct": false,
        "feedback": "Chose \\(0.42 ÷ 6\\). Moved the points in opposite directions; \\(0.42 ÷ 6 = 0.07\\), not \\(4.2 ÷ 0.6 = 7\\).",
        "misconceptionId": "G7-DECCOMPARE:w2-A"
      },
      {
        "text": "\\(4.2 ÷ 6\\)",
        "correct": false,
        "feedback": "Chose \\(4.2 ÷ 6\\). Moved the point in the divisor only; \\(4.2 ÷ 6 = 0.7\\), but \\(4.2 ÷ 0.6 = 7\\).",
        "misconceptionId": "G7-SHIFT10:w2-B"
      },
      {
        "text": "\\(42 ÷ 0.6\\)",
        "correct": false,
        "feedback": "Chose \\(42 ÷ 0.6\\). Moved the point in the dividend only; \\(42 ÷ 0.6 = 70\\), ten times \\(4.2 ÷ 0.6 = 7\\).",
        "misconceptionId": "G7-SHIFT10:w2-C"
      },
      {
        "text": "\\(42 ÷ 6\\)",
        "correct": true,
        "feedback": "Correct. Multiplying both numbers by \\(10\\) gives \\(42 ÷ 6\\), and \\(42 ÷ 6 = 7\\) just as \\(4.2 ÷ 0.6 = 7\\)."
      }
    ],
    "retryHint": "Multiplying both numbers by the same power of ten keeps a quotient the same.",
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:w2-A",
        "description": "Chose \\(0.42 ÷ 6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Moved the points in opposite directions; \\(0.42 ÷ 6 = 0.07\\), not \\(4.2 ÷ 0.6 = 7\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-SHIFT10:w2-B",
        "description": "Chose \\(4.2 ÷ 6\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the divisor only; \\(4.2 ÷ 6 = 0.7\\), but \\(4.2 ÷ 0.6 = 7\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:w2-C",
        "description": "Chose \\(42 ÷ 0.6\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only; \\(42 ÷ 0.6 = 70\\), ten times \\(4.2 ÷ 0.6 = 7\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number is greater than \\(−0.35\\)?",
    "options": [
      {
        "text": "\\(−0.305\\)",
        "correct": true,
        "feedback": "Correct. \\(−0.305\\) is only \\(0.305\\) below zero, nearer zero than \\(−0.35\\), which is \\(0.35\\) below, so \\(−0.305 &gt; −0.35\\)."
      },
      {
        "text": "\\(−0.355\\)",
        "correct": false,
        "feedback": "Chose \\(−0.355\\). Took \\(0.355\\) as larger than \\(0.35\\) because \\(355 &gt; 35\\), and kept the sign. \\(−0.355\\) is \\(0.005\\) further below zero than \\(−0.35\\), so it is less.",
        "misconceptionId": "G7-COMPARE:w3-B"
      },
      {
        "text": "\\(−0.4\\)",
        "correct": false,
        "feedback": "Chose \\(−0.4\\). Ignored the minus signs and compared \\(0.4\\) with \\(0.35\\), taking the larger one. With the minus signs the larger absolute value is further below zero, so \\(−0.4 &lt; −0.35\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(−0.35\\)",
        "correct": false,
        "feedback": "Chose \\(−0.35\\). Handed back the number itself, reading greater than as \"at least\". The number must be strictly above \\(−0.35\\), and \\(−0.35\\) is not greater than itself.",
        "misconceptionId": "G7-COMPARE:w3-D"
      }
    ],
    "retryHint": "Mark \\(−0.35\\) on a line marked in hundredths; a greater number lies to the right of that mark.",
    "backward": "No Stage 7 source covers negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w3-B",
        "description": "Chose \\(−0.355\\)",
        "rootCause": "Values Not Actually Compared — Took \\(0.355\\) as larger than \\(0.35\\) because \\(355 &gt; 35\\), and kept the sign.",
        "remediation": "\\(−0.355\\) is \\(0.005\\) further below zero than \\(−0.35\\), so it is less."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-C",
        "description": "Chose \\(−0.4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the minus signs and compared \\(0.4\\) with \\(0.35\\), taking the larger one.",
        "remediation": "With the minus signs the larger absolute value is further below zero, so \\(−0.4 &lt; −0.35\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w3-D",
        "description": "Chose \\(−0.35\\)",
        "rootCause": "Values Not Actually Compared — Handed back the number itself, reading greater than as \"at least\".",
        "remediation": "The number must be strictly above \\(−0.35\\), and \\(−0.35\\) is not greater than itself."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "☐ + \\(2.9 = −1.35\\)",
    "options": [
      {
        "text": "\\(1.55\\)",
        "correct": false,
        "feedback": "Chose \\(1.55\\). Added \\(2.9\\) to \\(−1.35\\), \\(−1.35 + 2.9 = 1.55\\), instead of undoing the + \\(2.9\\). Taking \\(2.9\\) away gives \\(−1.35 − 2.9 = −4.25\\).",
        "misconceptionId": "G7-WRONGOP:w4-A"
      },
      {
        "text": "\\(−4.25\\)",
        "correct": true,
        "feedback": "Correct. Undo the + \\(2.9\\) by taking \\(2.9\\) away: \\(−1.35 − 2.9 = −4.25\\), and \\(−4.25 + 2.9 = −1.35\\)."
      },
      {
        "text": "\\(−1.55\\)",
        "correct": false,
        "feedback": "Chose \\(−1.55\\). Found the gap between the sizes, \\(2.9 − 1.35 = 1.55\\), and gave it a minus sign. The missing number must be \\(2.9\\) below \\(−1.35\\): \\(−1.35 − 2.9 = −4.25\\).",
        "misconceptionId": "G7-OTHER:w4-C"
      },
      {
        "text": "\\(−3.44\\)",
        "correct": false,
        "feedback": "Chose \\(−3.44\\). Read \\(2.9\\) as \\(2.09\\), with the \\(9\\) in the hundredths place, so \\(−1.35 − 2.09 = −3.44\\). The \\(9\\) is \\(9\\) tenths, so \\(−1.35 − 2.90 = −4.25\\).",
        "misconceptionId": "G7-DECPLACE:w4-D"
      }
    ],
    "retryHint": "Undo the addition: start from the number after the equals sign and move \\(2.9\\) the opposite way along a number line.",
    "backward": "No Stage 7 source covers adding negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w4-A",
        "description": "Chose \\(1.55\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2.9\\) to \\(−1.35\\), \\(−1.35 + 2.9 = 1.55\\), instead of undoing the + \\(2.9\\).",
        "remediation": "Taking \\(2.9\\) away gives \\(−1.35 − 2.9 = −4.25\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w4-C",
        "description": "Chose \\(−1.55\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the gap between the sizes, \\(2.9 − 1.35 = 1.55\\), and gave it a minus sign.",
        "remediation": "The missing number must be \\(2.9\\) below \\(−1.35\\): \\(−1.35 − 2.9 = −4.25\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w4-D",
        "description": "Chose \\(−3.44\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(2.9\\) as \\(2.09\\), with the \\(9\\) in the hundredths place, so \\(−1.35 − 2.09 = −3.44\\).",
        "remediation": "The \\(9\\) is \\(9\\) tenths, so \\(−1.35 − 2.90 = −4.25\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which calculation gives \\(0.042\\)?",
    "options": [
      {
        "text": "\\(0.6 × 0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.6 × 0.7\\). Matched the digits \\(6 × 7 = 42\\) but counted only \\(1 + 1 = 2\\) places, so \\(0.6 × 0.7 = 0.42\\), ten times too big. \\(0.06\\) has two places, so \\(1 + 2 = 3\\) places make \\(0.042\\).",
        "misconceptionId": "G7-DECALIGN:w5-A"
      },
      {
        "text": "\\(6 × 0.7\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 0.7\\). Matched the digits \\(6 × 7 = 42\\) and used the whole number \\(6\\) for \\(0.06\\), which gives \\(6 × 0.7 = 4.2\\). \\(0.06\\) is six hundredths, and \\(0.06 × 0.7 = 0.042\\).",
        "misconceptionId": "G7-DECPLACE:w5-B"
      },
      {
        "text": "\\(0.06 × 0.7\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\), and \\(0.06\\) and \\(0.7\\) have \\(2 + 1 = 3\\) decimal places, so \\(0.06 × 0.7 = 0.042\\)."
      },
      {
        "text": "\\(0.06 + 0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.06 + 0.7\\). Added instead of multiplying, \\(0.06 + 0.7 = 0.76\\), which is far from \\(0.042\\). Multiplying the digits \\(6 × 7 = 42\\) and pointing off \\(2 + 1 = 3\\) places gives \\(0.042\\).",
        "misconceptionId": "G7-SHIFT10:w5-D"
      }
    ],
    "retryHint": "Test each calculation: multiply the digits \\(6\\) and \\(7\\), then count the decimal places of both numbers.",
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECALIGN:w5-A",
        "description": "Chose \\(0.6 × 0.7\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Matched the digits \\(6 × 7 = 42\\) but counted only \\(1 + 1 = 2\\) places, so \\(0.6 × 0.7 = 0.42\\), ten times too big.",
        "remediation": "\\(0.06\\) has two places, so \\(1 + 2 = 3\\) places make \\(0.042\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w5-B",
        "description": "Chose \\(6 × 0.7\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Matched the digits \\(6 × 7 = 42\\) and used the whole number \\(6\\) for \\(0.06\\), which gives \\(6 × 0.7 = 4.2\\).",
        "remediation": "\\(0.06\\) is six hundredths, and \\(0.06 × 0.7 = 0.042\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w5-D",
        "description": "Chose \\(0.06 + 0.7\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added instead of multiplying, \\(0.06 + 0.7 = 0.76\\), which is far from \\(0.042\\).",
        "remediation": "Multiplying the digits \\(6 × 7 = 42\\) and pointing off \\(2 + 1 = 3\\) places gives \\(0.042\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which product rounds to \\(2.1\\) (\\(1\\) \\(d\\).\\(p\\).)?",
    "options": [
      {
        "text": "\\(4.3 × 0.048\\)",
        "correct": false,
        "feedback": "Chose \\(4.3 × 0.048\\). Multiplied the digits \\(43\\) and \\(48\\) and counted \\(3\\) places, the larger of the two counts, giving \\(2.064\\); the sum \\(1 + 3 = 4\\) places gives \\(0.2064\\), which is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-COMPARE:w6-A"
      },
      {
        "text": "\\(0.7 × 0.03\\)",
        "correct": false,
        "feedback": "Chose \\(0.7 × 0.03\\). Multiplied \\(7 × 3 = 21\\) and counted one place only, giving \\(2.1\\); the factors have \\(1 + 2 = 3\\) places, so \\(0.7 × 0.03 = 0.021\\), which is \\(0.0\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-SHIFT10:w6-B"
      },
      {
        "text": "\\(21 × 0.01\\)",
        "correct": false,
        "feedback": "Chose \\(21 × 0.01\\). Moved the point one place left for × \\(0.01\\), giving \\(2.1\\); it needs two places, so \\(21 × 0.01 = 0.21\\), which is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-SHIFT10:w6-C"
      },
      {
        "text": "\\(4.3 × 0.48\\)",
        "correct": true,
        "feedback": "Correct. The factors have \\(1 + 2 = 3\\) places, so \\(4.3 × 0.48 = 2.064\\), which is \\(2.1\\) to \\(1\\) \\(d\\).\\(p\\)."
      }
    ],
    "retryHint": "Work out each product, placing the point by adding the place counts, then round each to \\(1\\) \\(d\\).\\(p\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w6-A",
        "description": "Chose \\(4.3 × 0.048\\)",
        "rootCause": "Values Not Actually Compared — Multiplied the digits \\(43\\) and \\(48\\) and counted \\(3\\) places, the larger of the two counts, giving \\(2.064\\); the sum \\(1 + 3 = 4\\) places gives \\(0.2064\\), which is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-B",
        "description": "Chose \\(0.7 × 0.03\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(7 × 3 = 21\\) and counted one place only, giving \\(2.1\\); the factors have \\(1 + 2 = 3\\) places, so \\(0.7 × 0.03 = 0.021\\), which is \\(0.0\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-C",
        "description": "Chose \\(21 × 0.01\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left for × \\(0.01\\), giving \\(2.1\\); it needs two places, so \\(21 × 0.01 = 0.21\\), which is \\(0.2\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Which working gives the closest estimate to \\(9.2 × 3.8\\)?",
    "options": [
      {
        "text": "\\(9 × 4\\)",
        "correct": true,
        "feedback": "Correct. \\(9.2\\) rounds to \\(9\\) and \\(3.8\\) rounds to \\(4\\), so the estimate is \\(9 × 4 = 36\\)."
      },
      {
        "text": "\\(9 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(9 × 3\\). Cut \\(3.8\\) off at \\(3\\) instead of rounding it, though \\(3.8\\) is nearer \\(4\\). With \\(4\\) the working is \\(9 × 4 = 36\\).",
        "misconceptionId": "G7-ROUND:w7-B"
      },
      {
        "text": "\\(10 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(10 × 4\\). Rounded \\(9.2\\) to the nearest ten instead of the nearest whole number. \\(9.2\\) is nearer \\(9\\) than \\(10\\), and \\(9 × 4 = 36\\) is closer than \\(10 × 4 = 40\\).",
        "misconceptionId": "G7-ROUND:w7-C"
      },
      {
        "text": "\\(9 + 4\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 4\\). Rounded both factors but then added them, \\(9 + 4 = 13\\), instead of multiplying. An estimate of a product multiplies: \\(9 × 4 = 36\\).",
        "misconceptionId": "G7-ROUND:w7-D"
      }
    ],
    "retryHint": "Round each factor to the nearest whole number first, then multiply the rounded numbers.",
    "backward": "No Stage 7 source covers estimating a product of two decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w7-B",
        "description": "Chose \\(9 × 3\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(3.8\\) off at \\(3\\) instead of rounding it, though \\(3.8\\) is nearer \\(4\\).",
        "remediation": "With \\(4\\) the working is \\(9 × 4 = 36\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w7-C",
        "description": "Chose \\(10 × 4\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(9.2\\) to the nearest ten instead of the nearest whole number.",
        "remediation": "\\(9.2\\) is nearer \\(9\\) than \\(10\\), and \\(9 × 4 = 36\\) is closer than \\(10 × 4 = 40\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w7-D",
        "description": "Chose \\(9 + 4\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded both factors but then added them, \\(9 + 4 = 13\\), instead of multiplying.",
        "remediation": "An estimate of a product multiplies: \\(9 × 4 = 36\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which lists ALL \\(1\\)-place decimals between \\(−0.45\\) and \\(−0.05\\)?",
    "options": [
      {
        "text": "\\(−0.5\\); \\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\)",
        "correct": false,
        "feedback": "Chose \\(−0.5\\); \\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\). Rounded the lower limit \\(−0.45\\) outward to \\(−0.5\\) and included it; \\(−0.5\\) is below \\(−0.45\\), so it is outside.",
        "misconceptionId": "G7-ROUND:w8-A"
      },
      {
        "text": "\\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\)",
        "correct": true,
        "feedback": "Correct. \\(−0.45\\) lies between \\(−0.5\\) and \\(−0.4\\), and \\(−0.05\\) between \\(−0.1\\) and \\(0\\), so the \\(1\\)-place decimals inside are \\(−0.4\\), \\(−0.3\\), \\(−0.2\\) and \\(−0.1\\)."
      },
      {
        "text": "\\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\); \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\); \\(0\\). Rounded the upper limit \\(−0.05\\) up to \\(0\\) and included it; \\(0\\) is above \\(−0.05\\), so it is outside.",
        "misconceptionId": "G7-ROUND:w8-C"
      },
      {
        "text": "\\(−0.3\\); \\(−0.2\\); \\(−0.1\\)",
        "correct": false,
        "feedback": "Chose \\(−0.3\\); \\(−0.2\\); \\(−0.1\\). Ordered the negatives by the size of their digits, taking \\(−0.45\\) as greater than \\(−0.4\\) and leaving \\(−0.4\\) out; \\(−0.4\\) is in fact greater than \\(−0.45\\).",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "Place both limits on a number line, then read off the \\(1\\)-place decimals strictly between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w8-A",
        "description": "Chose \\(−0.5\\); \\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the lower limit \\(−0.45\\) outward to \\(−0.5\\) and included it; \\(−0.5\\) is below \\(−0.45\\), so it is outside.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:w8-C",
        "description": "Chose \\(−0.4\\); \\(−0.3\\); \\(−0.2\\); \\(−0.1\\); \\(0\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the upper limit \\(−0.05\\) up to \\(0\\) and included it; \\(0\\) is above \\(−0.05\\), so it is outside.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose \\(−0.3\\); \\(−0.2\\); \\(−0.1\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Ordered the negatives by the size of their digits, taking \\(−0.45\\) as greater than \\(−0.4\\) and leaving \\(−0.4\\) out; \\(−0.4\\) is in fact greater than \\(−0.45\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "How many metres in \\(0.1\\) of \\(0.46\\) km, plus \\(15\\) m?",
    "options": [
      {
        "text": "\\(475\\) m",
        "correct": false,
        "feedback": "Chose \\(475\\) m. Skipped taking \\(0.1\\) of the length and converted the whole \\(0.46\\) km to \\(460\\) m, then added \\(15\\). \\(460 + 15 = 475\\) is ten times too much; \\(0.1\\) of \\(0.46\\) km is \\(46\\) m, so the total is \\(61\\) m.",
        "misconceptionId": "G7-WRONGOP:d1-A"
      },
      {
        "text": "\\(61\\) m",
        "correct": true,
        "feedback": "Correct. \\(0.1 × 0.46 = 0.046\\) km, \\(0.046 × 1000 = 46\\) m, and \\(46 + 15 = 61\\) m."
      },
      {
        "text": "\\(19.6\\) m",
        "correct": false,
        "feedback": "Chose \\(19.6\\) m. Converted \\(0.046\\) km with × \\(100\\) in place of × \\(1000\\), \\(0.046 × 100 = 4.6\\), then added \\(15\\). A kilometre is \\(1000\\) m, so \\(0.046 × 1000 = 46\\) and \\(46 + 15 = 61\\) m.",
        "misconceptionId": "G7-OTHER:d1-C"
      },
      {
        "text": "\\(47.5\\) m",
        "correct": false,
        "feedback": "Chose \\(47.5\\) m. Added \\(15\\) m to \\(460\\) m first and then took \\(0.1\\) of the total, \\(0.1 × 475 = 47.5\\). The \\(15\\) m is added after taking \\(0.1\\) of the km: \\(46 + 15 = 61\\) m.",
        "misconceptionId": "G7-OTHER:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers taking \\(0.1\\) of a length; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d1-A",
        "description": "Chose \\(475\\) m",
        "rootCause": "Wrong Operation Substituted — Skipped taking \\(0.1\\) of the length and converted the whole \\(0.46\\) km to \\(460\\) m, then added \\(15\\).",
        "remediation": "\\(460 + 15 = 475\\) is ten times too much; \\(0.1\\) of \\(0.46\\) km is \\(46\\) m, so the total is \\(61\\) m."
      },
      {
        "misconceptionId": "G7-OTHER:d1-C",
        "description": "Chose \\(19.6\\) m",
        "rootCause": "Not Yet Grouped (Grade 7) — Converted \\(0.046\\) km with × \\(100\\) in place of × \\(1000\\), \\(0.046 × 100 = 4.6\\), then added \\(15\\).",
        "remediation": "A kilometre is \\(1000\\) m, so \\(0.046 × 1000 = 46\\) and \\(46 + 15 = 61\\) m."
      },
      {
        "misconceptionId": "G7-OTHER:d1-D",
        "description": "Chose \\(47.5\\) m",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(15\\) m to \\(460\\) m first and then took \\(0.1\\) of the total, \\(0.1 × 475 = 47.5\\).",
        "remediation": "The \\(15\\) m is added after taking \\(0.1\\) of the km: \\(46 + 15 = 61\\) m."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Rope, \\(9.6\\) m, is cut into \\(0.8\\) m pieces costing ₹\\(7.50\\) each. Total cost?",
    "options": [
      {
        "text": "₹\\(90.00\\)",
        "correct": true,
        "feedback": "Correct. \\(9.6 ÷ 0.8\\) gives \\(96 ÷ 8 = 12\\) pieces, and \\(12 × 7.50 = 90.00\\)."
      },
      {
        "text": "₹\\(900.00\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900.00\\). Moved the point in the dividend only, \\(96 ÷ 0.8 = 120\\) pieces, then \\(120 × 7.50 = 900.00\\).",
        "misconceptionId": "G7-SHIFT10:d2-B"
      },
      {
        "text": "₹\\(78.00\\)",
        "correct": false,
        "feedback": "Chose ₹\\(78.00\\). Added \\(9.6 + 0.8 = 10.4\\) pieces instead of dividing, then \\(10.4 × 7.50 = 78.00\\).",
        "misconceptionId": "G7-OPSWAP:d2-C"
      },
      {
        "text": "₹\\(12.00\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12.00\\). Divided \\(9.6 ÷ 0.8 = 12\\) pieces and stopped, giving the number of pieces as the cost in rupees.",
        "misconceptionId": "G7-UNITCONV:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d2-B",
        "description": "Chose ₹\\(900.00\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(96 ÷ 0.8 = 120\\) pieces, then \\(120 × 7.50 = 900.00\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-C",
        "description": "Chose ₹\\(78.00\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9.6 + 0.8 = 10.4\\) pieces instead of dividing, then \\(10.4 × 7.50 = 78.00\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-UNITCONV:d2-D",
        "description": "Chose ₹\\(12.00\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided \\(9.6 ÷ 0.8 = 12\\) pieces and stopped, giving the number of pieces as the cost in rupees.",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which gives the least and greatest \\(3\\)-place decimals that round to \\(0.7\\) to \\(1\\) s.\\(f\\).?",
    "options": [
      {
        "text": "\\(0.695\\) and \\(0.704\\)",
        "correct": false,
        "feedback": "Chose \\(0.695\\) and \\(0.704\\). Treated \\(0.7\\) as \\(0.70\\) and found the numbers that round to it at \\(2\\) decimal places. One significant figure keeps the \\(7\\) only, so the range is wider: \\(0.65\\) up to but not including \\(0.75\\).",
        "misconceptionId": "G7-ROUND:d3-A"
      },
      {
        "text": "\\(0.651\\) and \\(0.750\\)",
        "correct": false,
        "feedback": "Chose \\(0.651\\) and \\(0.750\\). Rounded the halfway cases down, so \\(0.750\\) gave \\(0.7\\) and \\(0.650\\) gave \\(0.6\\). Halfway rounds up, so \\(0.750\\) rounds to \\(0.8\\) and \\(0.650\\) rounds to \\(0.7\\).",
        "misconceptionId": "G7-ROUND:d3-B"
      },
      {
        "text": "\\(0.700\\) and \\(0.799\\)",
        "correct": false,
        "feedback": "Chose \\(0.700\\) and \\(0.799\\). Kept the numbers that start with \\(0.7\\), which only cuts digits off. Rounding to \\(1\\) significant figure also lets \\(0.650\\) up to \\(0.699\\) round up to \\(0.7\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(0.650\\) and \\(0.749\\)",
        "correct": true,
        "feedback": "Correct. A number rounds to \\(0.7\\) from \\(0.65\\) up to just below \\(0.75\\), so the least \\(3\\)-place decimal is \\(0.650\\) and the greatest is \\(0.749\\)."
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "Level 4 D19 asks for one number that must round correctly to two different values.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d3-A",
        "description": "Chose \\(0.695\\) and \\(0.704\\)",
        "rootCause": "Rounding or Significant Figures Error — Treated \\(0.7\\) as \\(0.70\\) and found the numbers that round to it at \\(2\\) decimal places.",
        "remediation": "One significant figure keeps the \\(7\\) only, so the range is wider: \\(0.65\\) up to but not including \\(0.75\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d3-B",
        "description": "Chose \\(0.651\\) and \\(0.750\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway cases down, so \\(0.750\\) gave \\(0.7\\) and \\(0.650\\) gave \\(0.6\\).",
        "remediation": "Halfway rounds up, so \\(0.750\\) rounds to \\(0.8\\) and \\(0.650\\) rounds to \\(0.7\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d3-C",
        "description": "Chose \\(0.700\\) and \\(0.799\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept the numbers that start with \\(0.7\\), which only cuts digits off.",
        "remediation": "Rounding to \\(1\\) significant figure also lets \\(0.650\\) up to \\(0.699\\) round up to \\(0.7\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Find \\(6.35 × 4.7 + 6.35 × 0.3\\).",
    "options": [
      {
        "text": "\\(11.35\\)",
        "correct": false,
        "feedback": "Chose \\(11.35\\). Took \\(6.35\\) out as a common factor but then added it, \\(6.35 + 4.7 + 0.3 = 11.35\\), instead of multiplying by the sum. The sum \\(4.7 + 0.3 = 5\\) is multiplied: \\(6.35 × 5 = 31.75\\).",
        "misconceptionId": "G7-RATIO:d4-A"
      },
      {
        "text": "\\(30.145\\)",
        "correct": false,
        "feedback": "Chose \\(30.145\\). Multiplied only the first product, \\(6.35 × 4.7 = 29.845\\), and added the \\(0.3\\) without multiplying it by \\(6.35\\). Both terms are multiplied: \\(6.35 × 4.7 + 6.35 × 0.3 = 29.845 + 1.905 = 31.75\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(31.75\\)",
        "correct": true,
        "feedback": "Correct. Both products contain \\(6.35\\), so combine the other numbers: \\(4.7 + 0.3 = 5\\), and \\(6.35 × 5 = 31.75\\)."
      },
      {
        "text": "\\(25.4\\)",
        "correct": false,
        "feedback": "Chose \\(25.4\\). Added the tenths \\(7 + 3 = 10\\), wrote \\(0\\) and lost the carry, so \\(4.7 + 0.3\\) became \\(4.0\\), then \\(6.35 × 4 = 25.4\\). With the carry, \\(4.7 + 0.3 = 5\\) and \\(6.35 × 5 = 31.75\\).",
        "misconceptionId": "G7-CARRY:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the laws of arithmetic with decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d4-A",
        "description": "Chose \\(11.35\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(6.35\\) out as a common factor but then added it, \\(6.35 + 4.7 + 0.3 = 11.35\\), instead of multiplying by the sum.",
        "remediation": "The sum \\(4.7 + 0.3 = 5\\) is multiplied: \\(6.35 × 5 = 31.75\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose \\(30.145\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first product, \\(6.35 × 4.7 = 29.845\\), and added the \\(0.3\\) without multiplying it by \\(6.35\\).",
        "remediation": "Both terms are multiplied: \\(6.35 × 4.7 + 6.35 × 0.3 = 29.845 + 1.905 = 31.75\\)."
      },
      {
        "misconceptionId": "G7-CARRY:d4-D",
        "description": "Chose \\(25.4\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths \\(7 + 3 = 10\\), wrote \\(0\\) and lost the carry, so \\(4.7 + 0.3\\) became \\(4.0\\), then \\(6.35 × 4 = 25.4\\).",
        "remediation": "With the carry, \\(4.7 + 0.3 = 5\\) and \\(6.35 × 5 = 31.75\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "\\(0.9\\) × ☐ = \\(0.72\\). Find the number and compare it with \\(0.72\\).",
    "options": [
      {
        "text": "\\(0.8\\), less than \\(0.72\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\), less than \\(0.72\\). Found \\(0.72 ÷ 0.9 = 0.8\\) correctly but then judged that a product must be larger than its factor, so \\(0.8\\) must be below \\(0.72\\). But \\(0.9\\) is less than \\(1\\), so the product \\(0.72\\) is smaller than \\(0.8\\).",
        "misconceptionId": "G7-RATIO:d5-A"
      },
      {
        "text": "\\(0.08\\), less than \\(0.72\\)",
        "correct": false,
        "feedback": "Chose \\(0.08\\), less than \\(0.72\\). Divided \\(72 ÷ 9 = 8\\) and pointed off two places, as \\(0.72\\) has, instead of one. Check: \\(0.9 × 0.08 = 0.072\\), not \\(0.72\\); the quotient is \\(0.8\\).",
        "misconceptionId": "G7-SHIFT10:d5-B"
      },
      {
        "text": "\\(0.8\\), more than \\(0.72\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(0.72 ÷ 0.9 = 0.8\\), and \\(0.8\\) is more than \\(0.72\\) because multiplying by \\(0.9\\), a number below \\(1\\), made it smaller."
      },
      {
        "text": "\\(1.62\\), more than \\(0.72\\)",
        "correct": false,
        "feedback": "Chose \\(1.62\\), more than \\(0.72\\). Added \\(0.9 + 0.72 = 1.62\\) to find the missing factor, as if \\(0.72\\) were a sum. Check: \\(0.9 × 1.62 = 1.458\\), not \\(0.72\\). The factor comes from \\(0.72 ÷ 0.9 = 0.8\\).",
        "misconceptionId": "G7-RATIO:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing decimal factor; new at Stage 8.",
    "forward": "Level 4 D5 asks whether a product is smaller or larger when a factor is below \\(1\\).",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d5-A",
        "description": "Chose \\(0.8\\), less than \\(0.72\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found \\(0.72 ÷ 0.9 = 0.8\\) correctly but then judged that a product must be larger than its factor, so \\(0.8\\) must be below \\(0.72\\).",
        "remediation": "But \\(0.9\\) is less than \\(1\\), so the product \\(0.72\\) is smaller than \\(0.8\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d5-B",
        "description": "Chose \\(0.08\\), less than \\(0.72\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(72 ÷ 9 = 8\\) and pointed off two places, as \\(0.72\\) has, instead of one.",
        "remediation": "Check: \\(0.9 × 0.08 = 0.072\\), not \\(0.72\\); the quotient is \\(0.8\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d5-D",
        "description": "Chose \\(1.62\\), more than \\(0.72\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(0.9 + 0.72 = 1.62\\) to find the missing factor, as if \\(0.72\\) were a sum.",
        "remediation": "Check: \\(0.9 × 1.62 = 1.458\\), not \\(0.72\\). The factor comes from \\(0.72 ÷ 0.9 = 0.8\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which lists ALL positive multiples of \\(0.6\\) below \\(5\\) that round to \\(4\\) (nearest whole)?",
    "options": [
      {
        "text": "\\(3.6\\); \\(4.2\\)",
        "correct": true,
        "feedback": "Correct. The multiples \\(0.6\\), \\(1.2\\), \\(1.8\\), \\(2.4\\), \\(3\\), \\(3.6\\), \\(4.2\\) and \\(4.8\\) round to \\(1\\), \\(1\\), \\(2\\), \\(2\\), \\(3\\), \\(4\\), \\(4\\) and \\(5\\), so \\(3.6\\) and \\(4.2\\) are the ones that round to \\(4\\)."
      },
      {
        "text": "\\(4.2\\); \\(4.8\\)",
        "correct": false,
        "feedback": "Chose \\(4.2\\); \\(4.8\\). Chopped off the decimal part of each multiple instead of rounding, so \\(4.2\\) and \\(4.8\\) both became \\(4\\); \\(3.6\\) rounds to \\(4\\) and \\(4.8\\) rounds to \\(5\\), so the list is wrong.",
        "misconceptionId": "G7-ROUND:d6-B"
      },
      {
        "text": "\\(3.6\\)",
        "correct": false,
        "feedback": "Chose \\(3.6\\). Rounded every multiple up, so \\(3.6\\) became \\(4\\) and \\(4.2\\) became \\(5\\); \\(4.2\\) is closer to \\(4\\), so it rounds down and belongs on the list.",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "\\(3.6\\); \\(4.2\\); \\(4.8\\)",
        "correct": false,
        "feedback": "Chose \\(3.6\\); \\(4.2\\); \\(4.8\\). Rounded \\(4.8\\) down to \\(4\\); its tenths digit \\(8\\) is above \\(5\\), so \\(4.8\\) rounds up to \\(5\\) and is not on the list.",
        "misconceptionId": "G7-ROUND:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d6-B",
        "description": "Chose \\(4.2\\); \\(4.8\\)",
        "rootCause": "Rounding or Significant Figures Error — Chopped off the decimal part of each multiple instead of rounding, so \\(4.2\\) and \\(4.8\\) both became \\(4\\); \\(3.6\\) rounds to \\(4\\) and \\(4.8\\) rounds to \\(5\\), so the list is wrong.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose \\(3.6\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded every multiple up, so \\(3.6\\) became \\(4\\) and \\(4.2\\) became \\(5\\); \\(4.2\\) is closer to \\(4\\), so it rounds down and belongs on the list.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d6-D",
        "description": "Chose \\(3.6\\); \\(4.2\\); \\(4.8\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.8\\) down to \\(4\\); its tenths digit \\(8\\) is above \\(5\\), so \\(4.8\\) rounds up to \\(5\\) and is not on the list.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Order \\(5.2 × 10^{-2}\\); \\(4.8 × 10^{-3}\\) and \\(0.5\\) from smallest to largest.",
    "options": [
      {
        "text": "\\(0.5\\); \\(4.8 × 10^{-3}\\); \\(5.2 × 10^{-2}\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\); \\(4.8 × 10^{-3}\\); \\(5.2 × 10^{-2}\\). Ordered by the coefficients alone, \\(0.5\\), \\(4.8\\) and \\(5.2\\), and ignored the powers of ten. The powers matter: \\(5.2 × 10^{-2} = 0.052\\) and \\(4.8 × 10^{-3} = 0.0048\\), both below \\(0.5\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-A"
      },
      {
        "text": "\\(4.8 × 10^{-3}\\); \\(5.2 × 10^{-2}\\); \\(0.5\\)",
        "correct": true,
        "feedback": "Correct. \\(5.2 × 10^{-2} = 0.052\\) and \\(4.8 × 10^{-3} = 0.0048\\), so the order is \\(0.0048\\); \\(0.052\\); \\(0.5\\)."
      },
      {
        "text": "\\(0.5\\); \\(5.2 × 10^{-2}\\); \\(4.8 × 10^{-3}\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\); \\(5.2 × 10^{-2}\\); \\(4.8 × 10^{-3}\\). Dropped the minus signs in the indices, so \\(5.2 × 10^{2}\\) and \\(4.8 × 10^{3}\\) looked far larger than \\(0.5\\). The minus makes each number small: \\(5.2 × 10^{-2} = 0.052\\) and \\(4.8 × 10^{-3} = 0.0048\\).",
        "misconceptionId": "G7-COMPARE:d7-C"
      },
      {
        "text": "\\(4.8 × 10^{-3}\\); \\(0.5\\); \\(5.2 × 10^{-2}\\)",
        "correct": false,
        "feedback": "Chose \\(4.8 × 10^{-3}\\); \\(0.5\\); \\(5.2 × 10^{-2}\\). Moved each point one place too few, so \\(5.2 × 10^{-2}\\) became \\(0.52\\) and \\(4.8 × 10^{-3}\\) became \\(0.048\\). The indices ask for two and three places: \\(5.2 × 10^{-2} = 0.052\\), which is below \\(0.5\\).",
        "misconceptionId": "G7-SHIFT10:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers negative powers of \\(10\\) and standard form; extended here beyond Stage 8.",
    "forward": "Level 4 D7.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d7-A",
        "description": "Chose \\(0.5\\); \\(4.8 × 10^{-3}\\); \\(5.2 × 10^{-2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the coefficients alone, \\(0.5\\), \\(4.8\\) and \\(5.2\\), and ignored the powers of ten.",
        "remediation": "The powers matter: \\(5.2 × 10^{-2} = 0.052\\) and \\(4.8 × 10^{-3} = 0.0048\\), both below \\(0.5\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d7-C",
        "description": "Chose \\(0.5\\); \\(5.2 × 10^{-2}\\); \\(4.8 × 10^{-3}\\)",
        "rootCause": "Values Not Actually Compared — Dropped the minus signs in the indices, so \\(5.2 × 10^{2}\\) and \\(4.8 × 10^{3}\\) looked far larger than \\(0.5\\).",
        "remediation": "The minus makes each number small: \\(5.2 × 10^{-2} = 0.052\\) and \\(4.8 × 10^{-3} = 0.0048\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d7-D",
        "description": "Chose \\(4.8 × 10^{-3}\\); \\(0.5\\); \\(5.2 × 10^{-2}\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved each point one place too few, so \\(5.2 × 10^{-2}\\) became \\(0.52\\) and \\(4.8 × 10^{-3}\\) became \\(0.048\\).",
        "remediation": "The indices ask for two and three places: \\(5.2 × 10^{-2} = 0.052\\), which is below \\(0.5\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "\\(9.6\\) ÷ ☐ = \\(12\\). Find \\(3.4\\) ÷ ☐.",
    "options": [
      {
        "text": "\\(0.425\\)",
        "correct": false,
        "feedback": "Chose \\(0.425\\). Found ☐ = \\(0.8\\) but divided \\(3.4\\) by \\(8\\), dropping the point of the divisor: \\(3.4 ÷ 8 = 0.425\\).",
        "misconceptionId": "G7-DECPLACE:d8-A"
      },
      {
        "text": "\\(2.72\\)",
        "correct": false,
        "feedback": "Chose \\(2.72\\). Found ☐ = \\(0.8\\) and then multiplied \\(3.4 × 0.8 = 2.72\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:d8-B"
      },
      {
        "text": "\\(0.8\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\). Found ☐ = \\(9.6 ÷ 12 = 0.8\\) and stopped, giving the missing number instead of \\(3.4\\) ÷ ☐.",
        "misconceptionId": "G7-WRONGOP:d8-C"
      },
      {
        "text": "\\(4.25\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(9.6 ÷ 12 = 0.8\\), then \\(3.4 ÷ 0.8\\) gives \\(34 ÷ 8 = 4.25\\)."
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d8-A",
        "description": "Chose \\(0.425\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Found ☐ = \\(0.8\\) but divided \\(3.4\\) by \\(8\\), dropping the point of the divisor: \\(3.4 ÷ 8 = 0.425\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OPSWAP:d8-B",
        "description": "Chose \\(2.72\\)",
        "rootCause": "Wrong Operation Substituted — Found ☐ = \\(0.8\\) and then multiplied \\(3.4 × 0.8 = 2.72\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d8-C",
        "description": "Chose \\(0.8\\)",
        "rootCause": "Wrong Operation Substituted — Found ☐ = \\(9.6 ÷ 12 = 0.8\\) and stopped, giving the missing number instead of \\(3.4\\) ÷ ☐.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which step is first wrong? Round \\(0.04962\\) to \\(2\\) s.\\(f\\)., showing both figures. Step 1: The zeros before the \\(4\\) do not count, so the figures are \\(4\\) and \\(9\\). Step 2: The next digit is \\(6\\), so \\(49\\) rounds up to \\(50\\). Step 3: The answer is \\(0.05\\).",
    "options": [
      {
        "text": "Step 1: choosing the figures",
        "correct": false,
        "feedback": "Chose Step 1: choosing the figures. Counted the zeros after the point as figures, so doubted that the figures start at \\(4\\). Leading zeros only hold the place, so \\(4\\) and \\(9\\) are the first two figures.",
        "misconceptionId": "G7-DECPLACE:d9-A"
      },
      {
        "text": "Step 2: the round-up",
        "correct": false,
        "feedback": "Chose Step 2: the round-up. Thought a \\(9\\) cannot round up, expecting a \\(4\\) and a \\(10\\) side by side. The \\(6\\) is \\(5\\) or more, so \\(49 + 1 = 50\\) carries into the \\(4\\) correctly.",
        "misconceptionId": "G7-ROUND:d9-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Treated \\(0.05\\) and \\(0.050\\) as the same and saw nothing to fix. They have the same value, but \\(2\\) significant figures needs the \\(5\\) and the \\(0\\) both written, \\(0.050\\).",
        "misconceptionId": "G7-ROUND:d9-C"
      },
      {
        "text": "Step 3: the written answer",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right, since \\(49 + 1 = 50\\). The answer must show both figures, \\(0.050\\), because \\(0.05\\) has only one significant figure."
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d9-A",
        "description": "Chose Step 1: choosing the figures",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the zeros after the point as figures, so doubted that the figures start at \\(4\\).",
        "remediation": "Leading zeros only hold the place, so \\(4\\) and \\(9\\) are the first two figures."
      },
      {
        "misconceptionId": "G7-ROUND:d9-B",
        "description": "Chose Step 2: the round-up",
        "rootCause": "Rounding or Significant Figures Error — Thought a \\(9\\) cannot round up, expecting a \\(4\\) and a \\(10\\) side by side.",
        "remediation": "The \\(6\\) is \\(5\\) or more, so \\(49 + 1 = 50\\) carries into the \\(4\\) correctly."
      },
      {
        "misconceptionId": "G7-ROUND:d9-C",
        "description": "Chose No step is wrong",
        "rootCause": "Rounding or Significant Figures Error — Treated \\(0.05\\) and \\(0.050\\) as the same and saw nothing to fix.",
        "remediation": "They have the same value, but \\(2\\) significant figures needs the \\(5\\) and the \\(0\\) both written, \\(0.050\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Work out \\(5 × 3.47 × 0.4\\).",
    "options": [
      {
        "text": "\\(69.4\\)",
        "correct": false,
        "feedback": "Chose \\(69.4\\). Multiplied \\(5 × 3.47 = 17.35\\), then multiplied by \\(4\\) instead of \\(0.4\\), \\(17.35 × 4 = 69.4\\). Times \\(0.4\\) is a tenth of times \\(4\\): \\(17.35 × 0.4 = 6.94\\).",
        "misconceptionId": "G7-WRONGOP:d10-A"
      },
      {
        "text": "\\(5.47\\)",
        "correct": false,
        "feedback": "Chose \\(5.47\\). Did \\(5 × 0.4 = 2\\) first, then added \\(3.47\\), \\(2 + 3.47 = 5.47\\), instead of multiplying. The \\(2\\) multiplies the \\(3.47\\): \\(2 × 3.47 = 6.94\\).",
        "misconceptionId": "G7-SHIFT10:d10-B"
      },
      {
        "text": "\\(6.94\\)",
        "correct": true,
        "feedback": "Correct. The order of multiplying does not matter, so take \\(5 × 0.4 = 2\\) first, then \\(2 × 3.47 = 6.94\\)."
      },
      {
        "text": "\\(17.75\\)",
        "correct": false,
        "feedback": "Chose \\(17.75\\). Multiplied \\(5 × 3.47 = 17.35\\), then added the \\(0.4\\), \\(17.35 + 0.4 = 17.75\\). The \\(0.4\\) multiplies as well: \\(17.35 × 0.4 = 6.94\\).",
        "misconceptionId": "G7-WRONGOP:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the laws of arithmetic with decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d10-A",
        "description": "Chose \\(69.4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(5 × 3.47 = 17.35\\), then multiplied by \\(4\\) instead of \\(0.4\\), \\(17.35 × 4 = 69.4\\).",
        "remediation": "Times \\(0.4\\) is a tenth of times \\(4\\): \\(17.35 × 0.4 = 6.94\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d10-B",
        "description": "Chose \\(5.47\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Did \\(5 × 0.4 = 2\\) first, then added \\(3.47\\), \\(2 + 3.47 = 5.47\\), instead of multiplying.",
        "remediation": "The \\(2\\) multiplies the \\(3.47\\): \\(2 × 3.47 = 6.94\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-D",
        "description": "Chose \\(17.75\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(5 × 3.47 = 17.35\\), then added the \\(0.4\\), \\(17.35 + 0.4 = 17.75\\).",
        "remediation": "The \\(0.4\\) multiplies as well: \\(17.35 × 0.4 = 6.94\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Rectangle \\(2.6\\) m by \\(35\\) cm. What is its area in square metres?",
    "options": [
      {
        "text": "\\(0.91\\) square metres",
        "correct": true,
        "feedback": "Correct. \\(35\\) cm is \\(0.35\\) m, so the area is \\(2.6 × 0.35\\). \\(26 × 35 = 910\\) with \\(1 + 2 = 3\\) places gives \\(0.91\\) square metres."
      },
      {
        "text": "\\(9.1\\) square metres",
        "correct": false,
        "feedback": "Chose \\(9.1\\) square metres. Changed \\(35\\) cm to \\(3.5\\) m by dividing by \\(10\\) instead of \\(100\\), then \\(2.6 × 3.5 = 9.1\\). \\(100\\) cm make \\(1\\) m, so \\(35\\) cm is \\(0.35\\) m and \\(2.6 × 0.35 = 0.91\\).",
        "misconceptionId": "G7-WRONGOP:d11-B"
      },
      {
        "text": "\\(2.95\\) square metres",
        "correct": false,
        "feedback": "Chose \\(2.95\\) square metres. Added the lengths \\(2.6 + 0.35 = 2.95\\) instead of multiplying them for area. Area is length times width: \\(2.6 × 0.35 = 0.91\\) square metres.",
        "misconceptionId": "G7-SHIFT10:d11-C"
      },
      {
        "text": "\\(91\\) square metres",
        "correct": false,
        "feedback": "Chose \\(91\\) square metres. Multiplied \\(2.6 × 35 = 91\\) without changing \\(35\\) cm to metres. \\(35\\) cm is \\(0.35\\) m, so the area is \\(2.6 × 0.35 = 0.91\\) square metres.",
        "misconceptionId": "G7-INCOMPLETE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d11-B",
        "description": "Chose \\(9.1\\) square metres",
        "rootCause": "Wrong Operation Substituted — Changed \\(35\\) cm to \\(3.5\\) m by dividing by \\(10\\) instead of \\(100\\), then \\(2.6 × 3.5 = 9.1\\).",
        "remediation": "\\(100\\) cm make \\(1\\) m, so \\(35\\) cm is \\(0.35\\) m and \\(2.6 × 0.35 = 0.91\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-C",
        "description": "Chose \\(2.95\\) square metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the lengths \\(2.6 + 0.35 = 2.95\\) instead of multiplying them for area.",
        "remediation": "Area is length times width: \\(2.6 × 0.35 = 0.91\\) square metres."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-D",
        "description": "Chose \\(91\\) square metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(2.6 × 35 = 91\\) without changing \\(35\\) cm to metres.",
        "remediation": "\\(35\\) cm is \\(0.35\\) m, so the area is \\(2.6 × 0.35 = 0.91\\) square metres."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Check: \\(−3.4 + 0.5 × 0.2 = −0.58\\) and \\(6.5 ÷ 0.1 = 0.65\\). Which verdict is right?",
    "options": [
      {
        "text": "Only the first is false; it equals \\(−3.3\\)",
        "correct": false,
        "feedback": "Chose Only the first is false; it equals \\(−3.3\\). Divided \\(6.5\\) by \\(0.1\\) by moving the point one place left, \\(0.65\\), and called the second claim true; ÷ \\(0.1\\) moves it right: \\(6.5 ÷ 0.1 = 65\\).",
        "misconceptionId": "G7-SHIFT10:d12-A"
      },
      {
        "text": "Both are false; they equal \\(−3.3\\) and \\(65\\)",
        "correct": true,
        "feedback": "Correct. \\(0.5 × 0.2 = 0.1\\) comes first, then \\(−3.4 + 0.1 = −3.3\\), not \\(−0.58\\); and \\(6.5 ÷ 0.1 = 65\\), not \\(0.65\\)."
      },
      {
        "text": "Only the second is false; it equals \\(65\\)",
        "correct": false,
        "feedback": "Chose Only the second is false; it equals \\(65\\). Added before multiplying, \\(−3.4 + 0.5 = −2.9\\) and \\(−2.9 × 0.2 = −0.58\\), so the first claim looked true; multiplication comes first: \\(0.5 × 0.2 = 0.1\\), then \\(−3.4 + 0.1 = −3.3\\).",
        "misconceptionId": "G7-MULTISTEP:d12-C"
      },
      {
        "text": "Both are false; they equal \\(−3.5\\) and \\(65\\)",
        "correct": false,
        "feedback": "Chose Both are false; they equal \\(−3.5\\) and \\(65\\). Subtracted \\(0.1\\) from \\(−3.4\\) instead of adding it, \\(−3.4 + (−0.1) = −3.5\\); the product \\(0.5 × 0.2 = 0.1\\) is positive, so \\(−3.4 + 0.1 = −3.3\\).",
        "misconceptionId": "G7-OPSWAP:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d12-A",
        "description": "Chose Only the first is false; it equals \\(−3.3\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(6.5\\) by \\(0.1\\) by moving the point one place left, \\(0.65\\), and called the second claim true; ÷ \\(0.1\\) moves it right: \\(6.5 ÷ 0.1 = 65\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-MULTISTEP:d12-C",
        "description": "Chose Only the second is false; it equals \\(65\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Added before multiplying, \\(−3.4 + 0.5 = −2.9\\) and \\(−2.9 × 0.2 = −0.58\\), so the first claim looked true; multiplication comes first: \\(0.5 × 0.2 = 0.1\\), then \\(−3.4 + 0.1 = −3.3\\).",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-D",
        "description": "Chose Both are false; they equal \\(−3.5\\) and \\(65\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(0.1\\) from \\(−3.4\\) instead of adding it, \\(−3.4 + (−0.1) = −3.5\\); the product \\(0.5 × 0.2 = 0.1\\) is positive, so \\(−3.4 + 0.1 = −3.3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "What goes in the box: \\(0.073\\) × ☐ = \\(7.3 ÷ 0.01\\)?",
    "options": [
      {
        "text": "\\(10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{2}\\). Skipped the ÷ \\(0.01\\) step and solved \\(0.073\\) × ☐ = \\(7.3\\), which gives \\(0.073 × 100 = 7.3\\). The right side is \\(7.3 ÷ 0.01 = 730\\), so the box holds \\(10^{4}\\).",
        "misconceptionId": "G7-MULTISTEP:d13-A"
      },
      {
        "text": "\\(10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{3}\\). Took ÷ \\(0.01\\) as ÷ \\(0.1\\), so the right side became \\(7.3 ÷ 0.1 = 73\\) and the box \\(10^{3}\\). Dividing by \\(0.01\\) gives \\(730\\), not \\(73\\), and \\(0.073 × 10^{4} = 730\\).",
        "misconceptionId": "G7-OTHER:d13-B"
      },
      {
        "text": "\\(10^{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(7.3 ÷ 0.01 = 730\\), and \\(0.073 × 10^{4} = 730\\), so the box holds \\(10^{4}\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Took ÷ \\(0.01\\) as × \\(0.01\\), so the right side became \\(7.3 × 0.01 = 0.073\\) and the box \\(1\\). Dividing by \\(0.01\\) makes the number bigger: \\(7.3 ÷ 0.01 = 730\\), so the box holds \\(10^{4}\\).",
        "misconceptionId": "G7-COMPARE:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by \\(0.01\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:d13-A",
        "description": "Chose \\(10^{2}\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Skipped the ÷ \\(0.01\\) step and solved \\(0.073\\) × ☐ = \\(7.3\\), which gives \\(0.073 × 100 = 7.3\\).",
        "remediation": "The right side is \\(7.3 ÷ 0.01 = 730\\), so the box holds \\(10^{4}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d13-B",
        "description": "Chose \\(10^{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took ÷ \\(0.01\\) as ÷ \\(0.1\\), so the right side became \\(7.3 ÷ 0.1 = 73\\) and the box \\(10^{3}\\).",
        "remediation": "Dividing by \\(0.01\\) gives \\(730\\), not \\(73\\), and \\(0.073 × 10^{4} = 730\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d13-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Values Not Actually Compared — Took ÷ \\(0.01\\) as × \\(0.01\\), so the right side became \\(7.3 × 0.01 = 0.073\\) and the box \\(1\\).",
        "remediation": "Dividing by \\(0.01\\) makes the number bigger: \\(7.3 ÷ 0.01 = 730\\), so the box holds \\(10^{4}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Estimate first, then find \\(9.8 ÷ 0.5\\) exactly.",
    "options": [
      {
        "text": "\\(196\\)",
        "correct": false,
        "feedback": "Chose \\(196\\). Moved the point in the dividend only, \\(98 ÷ 0.5 = 196\\), far from the estimate \\(20\\).",
        "misconceptionId": "G7-ROUND:d14-A"
      },
      {
        "text": "\\(19.6\\)",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ 0.5 = 20\\) is the estimate, and \\(98 ÷ 5 = 19.6\\) is the exact value, close to it."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Divided the rounded numbers, \\(10 ÷ 0.5 = 20\\), and gave the estimate as the exact value.",
        "misconceptionId": "G7-ROUND:d14-C"
      },
      {
        "text": "\\(19.3\\)",
        "correct": false,
        "feedback": "Chose \\(19.3\\). Divided \\(98\\) by \\(5\\) to get \\(19\\) remainder \\(3\\), and wrote the \\(3\\) as the tenths digit instead of continuing with \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G7-DECPLACE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "Level 4 D14.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d14-A",
        "description": "Chose \\(196\\)",
        "rootCause": "Rounding or Significant Figures Error — Moved the point in the dividend only, \\(98 ÷ 0.5 = 196\\), far from the estimate \\(20\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d14-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the rounded numbers, \\(10 ÷ 0.5 = 20\\), and gave the estimate as the exact value.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-DECPLACE:d14-D",
        "description": "Chose \\(19.3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(98\\) by \\(5\\) to get \\(19\\) remainder \\(3\\), and wrote the \\(3\\) as the tenths digit instead of continuing with \\(30 ÷ 5 = 6\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Pick the number between \\(0.46\\) and \\(0.47\\) that rounds to \\(0.46\\) to \\(2\\) \\(d\\).\\(p\\).",
    "options": [
      {
        "text": "\\(0.463\\)",
        "correct": true,
        "feedback": "Correct. \\(0.463\\) is above \\(0.460\\) and below \\(0.470\\), and its thousandths digit \\(3\\) rounds down, so it rounds to \\(0.46\\)."
      },
      {
        "text": "\\(0.468\\)",
        "correct": false,
        "feedback": "Chose \\(0.468\\). Checked only that it lies between \\(0.46\\) and \\(0.47\\) and never rounded it. The \\(8\\) in the thousandths rounds the \\(6\\) up, so \\(0.468\\) rounds to \\(0.47\\).",
        "misconceptionId": "G7-ROUND:d15-B"
      },
      {
        "text": "\\(0.457\\)",
        "correct": false,
        "feedback": "Chose \\(0.457\\). Checked only that it rounds to \\(0.46\\) and not that it lies between. \\(0.457\\) is below \\(0.46\\), so it is outside the range.",
        "misconceptionId": "G7-ROUND:d15-C"
      },
      {
        "text": "\\(0.46\\)",
        "correct": false,
        "feedback": "Chose \\(0.46\\). Handed back the lower end, taking between to include the ends. \\(0.46\\) is equal to \\(0.46\\), not greater, so it is not between.",
        "misconceptionId": "G7-WORKBACK:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d15-B",
        "description": "Chose \\(0.468\\)",
        "rootCause": "Rounding or Significant Figures Error — Checked only that it lies between \\(0.46\\) and \\(0.47\\) and never rounded it.",
        "remediation": "The \\(8\\) in the thousandths rounds the \\(6\\) up, so \\(0.468\\) rounds to \\(0.47\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d15-C",
        "description": "Chose \\(0.457\\)",
        "rootCause": "Rounding or Significant Figures Error — Checked only that it rounds to \\(0.46\\) and not that it lies between.",
        "remediation": "\\(0.457\\) is below \\(0.46\\), so it is outside the range."
      },
      {
        "misconceptionId": "G7-WORKBACK:d15-D",
        "description": "Chose \\(0.46\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Handed back the lower end, taking between to include the ends.",
        "remediation": "\\(0.46\\) is equal to \\(0.46\\), not greater, so it is not between."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Evaluate \\(8.35 − 1.5 × (5.2 − 3.8)\\).",
    "options": [
      {
        "text": "\\(9.59\\)",
        "correct": false,
        "feedback": "Chose \\(9.59\\). Worked from left to right, \\(8.35 − 1.5 = 6.85\\), then multiplied by the bracket, \\(6.85 × 1.4 = 9.59\\). The multiplication comes before the subtraction: \\(1.5 × 1.4 = 2.1\\) and \\(8.35 − 2.1 = 6.25\\).",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "\\(8.14\\)",
        "correct": false,
        "feedback": "Chose \\(8.14\\). Multiplied \\(1.5 × 1.4\\) as \\(15 × 14 = 210\\) and put the point three places in, giving \\(0.21\\), so \\(8.35 − 0.21 = 8.14\\). There are two decimal places: \\(1.5 × 1.4 = 2.1\\) and \\(8.35 − 2.1 = 6.25\\).",
        "misconceptionId": "G7-SHIFT10:d16-B"
      },
      {
        "text": "\\(−3.25\\)",
        "correct": false,
        "feedback": "Chose \\(−3.25\\). Ignored the bracket, so \\(1.5 × 5.2 = 7.8\\), then \\(8.35 − 7.8 = 0.55\\) and \\(0.55 − 3.8 = −3.25\\). The bracket is worked first: \\(5.2 − 3.8 = 1.4\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(6.25\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(5.2 − 3.8 = 1.4\\). Then multiply before subtracting: \\(1.5 × 1.4 = 2.1\\), and \\(8.35 − 2.1 = 6.25\\)."
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with decimals; new at Stage 8.",
    "forward": "Level 4 D4.",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose \\(9.59\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Worked from left to right, \\(8.35 − 1.5 = 6.85\\), then multiplied by the bracket, \\(6.85 × 1.4 = 9.59\\).",
        "remediation": "The multiplication comes before the subtraction: \\(1.5 × 1.4 = 2.1\\) and \\(8.35 − 2.1 = 6.25\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d16-B",
        "description": "Chose \\(8.14\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(1.5 × 1.4\\) as \\(15 × 14 = 210\\) and put the point three places in, giving \\(0.21\\), so \\(8.35 − 0.21 = 8.14\\).",
        "remediation": "There are two decimal places: \\(1.5 × 1.4 = 2.1\\) and \\(8.35 − 2.1 = 6.25\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-C",
        "description": "Chose \\(−3.25\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the bracket, so \\(1.5 × 5.2 = 7.8\\), then \\(8.35 − 7.8 = 0.55\\) and \\(0.55 − 3.8 = −3.25\\).",
        "remediation": "The bracket is worked first: \\(5.2 − 3.8 = 1.4\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which step is first wrong? \\(0.27 × 3.4\\): Step 1: \\(27 × 34 = 918\\). Step 2: \\(2\\) places and \\(1\\) place, so use the larger count, \\(2\\) places. Step 3: \\(918\\) with \\(2\\) places is \\(9.18\\).",
    "options": [
      {
        "text": "Step 2: use the larger count, \\(2\\) places",
        "correct": true,
        "feedback": "Correct. The places of the factors add: \\(0.27\\) has \\(2\\) and \\(3.4\\) has \\(1\\), so \\(2 + 1 = 3\\), not the larger count of \\(2\\). With \\(3\\) places, \\(918\\) becomes \\(0.918\\)."
      },
      {
        "text": "Step 1: \\(27 × 34 = 918\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(27 × 34 = 918\\). Doubted the digit product because the points were dropped before multiplying. The digits are multiplied as whole numbers, \\(27 × 34 = 918\\) is true, and the points come back at the end.",
        "misconceptionId": "G7-DECPLACE:d17-B"
      },
      {
        "text": "Step 3: \\(918\\) with \\(2\\) places is \\(9.18\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(918\\) with \\(2\\) places is \\(9.18\\). Blamed the last step because \\(9.18\\) looks too big for \\(0.27 × 3.4\\), though that line follows correctly from the \\(2\\) places in Step 2. The fault is earlier: the places add, \\(2 + 1 = 3\\), so \\(918\\) becomes \\(0.918\\).",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that each line follows from the one before and did not count the places again. Counting again, \\(0.27\\) has \\(2\\) places and \\(3.4\\) has \\(1\\), and \\(2 + 1 = 3\\), so Step 2 is wrong.",
        "misconceptionId": "G7-COUNT:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers placing the point in a decimal × decimal product; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d17-B",
        "description": "Chose Step 1: \\(27 × 34 = 918\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Doubted the digit product because the points were dropped before multiplying.",
        "remediation": "The digits are multiplied as whole numbers, \\(27 × 34 = 918\\) is true, and the points come back at the end."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 3: \\(918\\) with \\(2\\) places is \\(9.18\\)",
        "rootCause": "Error Location Misidentified — Blamed the last step because \\(9.18\\) looks too big for \\(0.27 × 3.4\\), though that line follows correctly from the \\(2\\) places in Step 2.",
        "remediation": "The fault is earlier: the places add, \\(2 + 1 = 3\\), so \\(918\\) becomes \\(0.918\\)."
      },
      {
        "misconceptionId": "G7-COUNT:d17-D",
        "description": "Chose No step is wrong",
        "rootCause": "Counting Off-By-One — Checked that each line follows from the one before and did not count the places again.",
        "remediation": "Counting again, \\(0.27\\) has \\(2\\) places and \\(3.4\\) has \\(1\\), and \\(2 + 1 = 3\\), so Step 2 is wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: for every number, multiplying by \\(0.5\\) makes it smaller. Which response is right?",
    "options": [
      {
        "text": "True; \\(6.4 × 0.5 = 3.2\\), which is smaller than \\(6.4\\)",
        "correct": false,
        "feedback": "Chose True; \\(6.4 × 0.5 = 3.2\\), which is smaller than \\(6.4\\). Multiplied one positive number and let it stand for every number; one example cannot prove always, and \\(−3.2 × 0.5 = −1.6\\) is greater than \\(−3.2\\).",
        "misconceptionId": "G7-COMPARE:d18-A"
      },
      {
        "text": "False; \\(4 × 0.5 = 2\\), which is not smaller than \\(0.5\\)",
        "correct": false,
        "feedback": "Chose False; \\(4 × 0.5 = 2\\), which is not smaller than \\(0.5\\). Compared the product \\(2\\) with the multiplier \\(0.5\\) instead of with the starting number \\(4\\); \\(4 × 0.5 = 2\\) is smaller than \\(4\\), so this is no counterexample.",
        "misconceptionId": "G7-WRONGOP:d18-B"
      },
      {
        "text": "True; half of any number is smaller than the number",
        "correct": false,
        "feedback": "Chose True; half of any number is smaller than the number. Took half of a number as always smaller and forgot negatives; half of \\(−3.2\\) is \\(−1.6\\), which is greater than \\(−3.2\\).",
        "misconceptionId": "G7-COMPARE:d18-C"
      },
      {
        "text": "False; \\(−3.2 × 0.5 = −1.6\\), which is greater than \\(−3.2\\)",
        "correct": true,
        "feedback": "Correct. \\(−3.2 × 0.5 = −1.6\\), and \\(−1.6\\) is greater than \\(−3.2\\), so multiplying by \\(0.5\\) did not make it smaller; one counterexample is enough."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d18-A",
        "description": "Chose True; \\(6.4 × 0.5 = 3.2\\), which is smaller than \\(6.4\\)",
        "rootCause": "Values Not Actually Compared — Multiplied one positive number and let it stand for every number; one example cannot prove always, and \\(−3.2 × 0.5 = −1.6\\) is greater than \\(−3.2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-WRONGOP:d18-B",
        "description": "Chose False; \\(4 × 0.5 = 2\\), which is not smaller than \\(0.5\\)",
        "rootCause": "Wrong Operation Substituted — Compared the product \\(2\\) with the multiplier \\(0.5\\) instead of with the starting number \\(4\\); \\(4 × 0.5 = 2\\) is smaller than \\(4\\), so this is no counterexample.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COMPARE:d18-C",
        "description": "Chose True; half of any number is smaller than the number",
        "rootCause": "Values Not Actually Compared — Took half of a number as always smaller and forgot negatives; half of \\(−3.2\\) is \\(−1.6\\), which is greater than \\(−3.2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "How many times the \\(3\\) in \\(0.036\\) is the \\(9\\) in \\(79.4 × 0.1\\)?",
    "options": [
      {
        "text": "\\(300\\) times",
        "correct": false,
        "feedback": "Chose \\(300\\) times. Took the \\(9\\) in \\(79.4\\) itself, worth \\(9\\), without applying × \\(0.1\\), so \\(9 ÷ 0.03 = 300\\). After × \\(0.1\\) the number is \\(7.94\\) and its \\(9\\) is worth \\(0.9\\), so \\(0.9 ÷ 0.03 = 30\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(30\\) times",
        "correct": true,
        "feedback": "Correct. \\(79.4 × 0.1 = 7.94\\), so its \\(9\\) is worth \\(0.9\\); the \\(3\\) in \\(0.036\\) is worth \\(0.03\\); \\(0.9 ÷ 0.03 = 30\\)."
      },
      {
        "text": "\\(27\\) times",
        "correct": false,
        "feedback": "Chose \\(27\\) times. Multiplied the digits, \\(9 × 3 = 27\\), and ignored where each digit sits. The values are \\(0.9\\) and \\(0.03\\), so the quotient is \\(0.9 ÷ 0.03 = 30\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(10\\) times",
        "correct": false,
        "feedback": "Chose \\(10\\) times. Compared only the place names, tenths and hundredths, which differ by a factor of \\(10\\). The digits \\(9\\) and \\(3\\) differ as well, so the quotient is \\(0.9 ÷ 0.03 = 30\\).",
        "misconceptionId": "G7-RATIO:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers multiplying by \\(0.1\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d19-A",
        "description": "Chose \\(300\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(9\\) in \\(79.4\\) itself, worth \\(9\\), without applying × \\(0.1\\), so \\(9 ÷ 0.03 = 300\\).",
        "remediation": "After × \\(0.1\\) the number is \\(7.94\\) and its \\(9\\) is worth \\(0.9\\), so \\(0.9 ÷ 0.03 = 30\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(27\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the digits, \\(9 × 3 = 27\\), and ignored where each digit sits.",
        "remediation": "The values are \\(0.9\\) and \\(0.03\\), so the quotient is \\(0.9 ÷ 0.03 = 30\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d19-D",
        "description": "Chose \\(10\\) times",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Compared only the place names, tenths and hundredths, which differ by a factor of \\(10\\).",
        "remediation": "The digits \\(9\\) and \\(3\\) differ as well, so the quotient is \\(0.9 ÷ 0.03 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which step is first wrong? Step 1: \\(5.46 ÷ 0.6 = 54.6 ÷ 6\\); Step 2: \\(54.6 ÷ 6 = 0.91\\); Step 3: so \\(5.46 ÷ 0.6 = 0.91\\).",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Judged Step 1 wrong, thinking only the divisor's point may move; multiplying both numbers by \\(10\\) keeps the quotient, and \\(54.6 ÷ 6 = 9.1\\) as \\(5.46 ÷ 0.6 = 9.1\\).",
        "misconceptionId": "G7-STEP:d20-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Blamed Step 3 because \\(0.91\\) is far smaller than \\(5.46\\), but that line only repeats Step 2, so the point error started a line earlier.",
        "misconceptionId": "G7-STEP:d20-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 1 is right, but \\(54.6 ÷ 6 = 9.1\\), not \\(0.91\\), because \\(546 ÷ 6 = 91\\) puts the point after the \\(9\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line after checking only the digits, \\(546 ÷ 6 = 91\\), and never checked where the point goes.",
        "misconceptionId": "G7-DECPLACE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers dividing by a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d20-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Judged Step 1 wrong, thinking only the divisor's point may move; multiplying both numbers by \\(10\\) keeps the quotient, and \\(54.6 ÷ 6 = 9.1\\) as \\(5.46 ÷ 0.6 = 9.1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d20-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Blamed Step 3 because \\(0.91\\) is far smaller than \\(5.46\\), but that line only repeats Step 2, so the point error started a line earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-DECPLACE:d20-D",
        "description": "Chose No step is wrong",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Accepted every line after checking only the digits, \\(546 ÷ 6 = 91\\), and never checked where the point goes.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Find the list whose numbers all round to \\(0.074\\) to \\(2\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(0.07349\\); \\(0.0738\\); \\(0.0744\\)",
        "correct": false,
        "feedback": "Chose \\(0.07349\\); \\(0.0738\\); \\(0.0744\\). Rounded \\(0.07349\\) in two stages, first to \\(0.0735\\) and then to \\(0.074\\). Rounding in stages is wrong: the digit after the second figure is \\(4\\), so \\(0.07349\\) rounds to \\(0.073\\).",
        "misconceptionId": "G7-ROUND:d21-A"
      },
      {
        "text": "\\(0.0735\\); \\(0.0738\\); \\(0.0744\\)",
        "correct": true,
        "feedback": "Correct. Numbers from \\(0.0735\\) up to but not including \\(0.0745\\) round to \\(0.074\\), and \\(0.0735\\), \\(0.0738\\) and \\(0.0744\\) all lie in that range."
      },
      {
        "text": "\\(0.0736\\); \\(0.0741\\); \\(0.0745\\)",
        "correct": false,
        "feedback": "Chose \\(0.0736\\); \\(0.0741\\); \\(0.0745\\). Rounded the halfway case \\(0.0745\\) down to \\(0.074\\). A halfway digit rounds up, so \\(0.0745\\) rounds to \\(0.075\\).",
        "misconceptionId": "G7-ROUND:d21-C"
      },
      {
        "text": "\\(0.0741\\); \\(0.0744\\); \\(0.0747\\)",
        "correct": false,
        "feedback": "Chose \\(0.0741\\); \\(0.0744\\); \\(0.0747\\). Cut each number off after \\(0.074\\) without rounding. For \\(0.0747\\) the next digit is \\(7\\), so it rounds up to \\(0.075\\).",
        "misconceptionId": "G7-ROUND:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d21-A",
        "description": "Chose \\(0.07349\\); \\(0.0738\\); \\(0.0744\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.07349\\) in two stages, first to \\(0.0735\\) and then to \\(0.074\\).",
        "remediation": "Rounding in stages is wrong: the digit after the second figure is \\(4\\), so \\(0.07349\\) rounds to \\(0.073\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d21-C",
        "description": "Chose \\(0.0736\\); \\(0.0741\\); \\(0.0745\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(0.0745\\) down to \\(0.074\\).",
        "remediation": "A halfway digit rounds up, so \\(0.0745\\) rounds to \\(0.075\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d21-D",
        "description": "Chose \\(0.0741\\); \\(0.0744\\); \\(0.0747\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut each number off after \\(0.074\\) without rounding.",
        "remediation": "For \\(0.0747\\) the next digit is \\(7\\), so it rounds up to \\(0.075\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Which step is first wrong? \\(5.7 − 3.5 × (0.8 − 1.6)\\). Check the methods only. Working: Step 1: \\(0.8 − 1.6 = −0.8\\). Step 2: \\(3.5 × (−0.8) = −2.8\\). Step 3: \\(5.7 − 2.8 = 2.9\\).",
    "options": [
      {
        "text": "Step 3: \\(5.7 − 2.8 = 2.9\\)",
        "correct": true,
        "feedback": "Correct. Step 2 gave \\(−2.8\\), so Step 3 must take away \\(−2.8\\): \\(5.7 − (−2.8) = 5.7 + 2.8 = 8.5\\). Step 3 dropped the minus and did \\(5.7 − 2.8 = 2.9\\)."
      },
      {
        "text": "Step 2: \\(3.5 × (−0.8) = −2.8\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(3.5 × (−0.8) = −2.8\\). Counted three decimal places in \\(35 × 8 = 280\\) and expected \\(0.28\\), so \\(−2.8\\) looked wrong. There are two places, so \\(3.5 × 0.8 = 2.8\\), and one negative factor gives \\(−2.8\\).",
        "misconceptionId": "G7-ROUND:d22-B"
      },
      {
        "text": "Step 1: \\(0.8 − 1.6 = −0.8\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(0.8 − 1.6 = −0.8\\). Re-did \\(0.8 − 1.6\\) as \\(1.6 − 0.8 = 0.8\\), so the printed \\(−0.8\\) looked wrong. But \\(0.8\\) is less than \\(1.6\\), so \\(0.8 − 1.6 = −0.8\\) and the step is right.",
        "misconceptionId": "G7-STEP:d22-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked each line as plain arithmetic, found \\(0.8 − 1.6 = −0.8\\), \\(3.5 × (−0.8) = −2.8\\) and \\(5.7 − 2.8 = 2.9\\) all true, and saw no error. But Step 3 does not take away \\(−2.8\\): \\(5.7 − (−2.8) = 8.5\\).",
        "misconceptionId": "G7-ARITH:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with negative decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d22-B",
        "description": "Chose Step 2: \\(3.5 × (−0.8) = −2.8\\)",
        "rootCause": "Rounding or Significant Figures Error — Counted three decimal places in \\(35 × 8 = 280\\) and expected \\(0.28\\), so \\(−2.8\\) looked wrong.",
        "remediation": "There are two places, so \\(3.5 × 0.8 = 2.8\\), and one negative factor gives \\(−2.8\\)."
      },
      {
        "misconceptionId": "G7-STEP:d22-C",
        "description": "Chose Step 1: \\(0.8 − 1.6 = −0.8\\)",
        "rootCause": "Error Location Misidentified — Re-did \\(0.8 − 1.6\\) as \\(1.6 − 0.8 = 0.8\\), so the printed \\(−0.8\\) looked wrong.",
        "remediation": "But \\(0.8\\) is less than \\(1.6\\), so \\(0.8 − 1.6 = −0.8\\) and the step is right."
      },
      {
        "misconceptionId": "G7-ARITH:d22-D",
        "description": "Chose No step is wrong",
        "rootCause": "Computation Error — Checked each line as plain arithmetic, found \\(0.8 − 1.6 = −0.8\\), \\(3.5 × (−0.8) = −2.8\\) and \\(5.7 − 2.8 = 2.9\\) all true, and saw no error.",
        "remediation": "But Step 3 does not take away \\(−2.8\\): \\(5.7 − (−2.8) = 8.5\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "A pupil says \\(7.9 × 0.48 = 37.92\\). Is that sensible, and why?",
    "options": [
      {
        "text": "Yes: its digits match the digits of \\(79 × 48\\)",
        "correct": false,
        "feedback": "Chose Yes: its digits match the digits of \\(79 × 48\\). Matched the digits of \\(79 × 48\\) with the pupil's \\(37.92\\) and never placed the point. \\(7.9\\) has \\(1\\) place and \\(0.48\\) has \\(2\\), so \\(3\\) places give \\(3.792\\), not \\(37.92\\).",
        "misconceptionId": "G7-DECPLACE:d23-A"
      },
      {
        "text": "No: \\(8 × 0.05 = 0.4\\), so about \\(0.4\\), not \\(38\\)",
        "correct": false,
        "feedback": "Chose No: \\(8 × 0.05 = 0.4\\), so about \\(0.4\\), not \\(38\\). Rounded \\(0.48\\) to \\(0.05\\) instead of \\(0.5\\), taking the \\(4\\) as hundredths. \\(0.48\\) is nearly one half, \\(0.5\\), so \\(8 × 0.5 = 4\\) is the estimate.",
        "misconceptionId": "G7-ROUND:d23-B"
      },
      {
        "text": "No: \\(8 × 0.5 = 4\\), so about \\(4\\), not \\(38\\)",
        "correct": true,
        "feedback": "Correct. \\(7.9\\) rounds to \\(8\\) and \\(0.48\\) rounds to \\(0.5\\), and \\(8 × 0.5 = 4\\), so the product is about \\(4\\). \\(37.92\\) is nowhere near \\(4\\); the exact product is \\(3.792\\)."
      },
      {
        "text": "Yes: multiplying always makes the number bigger",
        "correct": false,
        "feedback": "Chose Yes: multiplying always makes the number bigger. Assumed the product must exceed \\(7.9\\), so \\(37.92\\) looked fine. But \\(0.48\\) is below \\(1\\), so \\(7.9 × 0.48\\) is smaller than \\(7.9\\), and the estimate \\(8 × 0.5 = 4\\) shows it.",
        "misconceptionId": "G7-ROUND:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers estimating a product of two decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d23-A",
        "description": "Chose Yes: its digits match the digits of \\(79 × 48\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Matched the digits of \\(79 × 48\\) with the pupil's \\(37.92\\) and never placed the point.",
        "remediation": "\\(7.9\\) has \\(1\\) place and \\(0.48\\) has \\(2\\), so \\(3\\) places give \\(3.792\\), not \\(37.92\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d23-B",
        "description": "Chose No: \\(8 × 0.05 = 0.4\\), so about \\(0.4\\), not \\(38\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.48\\) to \\(0.05\\) instead of \\(0.5\\), taking the \\(4\\) as hundredths.",
        "remediation": "\\(0.48\\) is nearly one half, \\(0.5\\), so \\(8 × 0.5 = 4\\) is the estimate."
      },
      {
        "misconceptionId": "G7-ROUND:d23-D",
        "description": "Chose Yes: multiplying always makes the number bigger",
        "rootCause": "Rounding or Significant Figures Error — Assumed the product must exceed \\(7.9\\), so \\(37.92\\) looked fine.",
        "remediation": "But \\(0.48\\) is below \\(1\\), so \\(7.9 × 0.48\\) is smaller than \\(7.9\\), and the estimate \\(8 × 0.5 = 4\\) shows it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A number ÷ \\(0.1 = 0.472\\). Round the number to \\(1\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). Rounded \\(0.472\\) itself to \\(1\\) s.\\(f\\). without working back to the number; the number is \\(0.472 × 0.1 = 0.0472\\).",
        "misconceptionId": "G7-ROUND:d24-A"
      },
      {
        "text": "\\(0.04\\)",
        "correct": false,
        "feedback": "Chose \\(0.04\\). Cut \\(0.0472\\) after the first non-zero digit \\(4\\) without rounding; the next digit \\(7\\) rounds the \\(4\\) up, so \\(0.0472\\) is \\(0.05\\) to \\(1\\) s.\\(f\\).",
        "misconceptionId": "G7-ROUND:d24-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Divided \\(0.472 ÷ 0.1 = 4.72\\) to undo the step, but undoing ÷ \\(0.1\\) needs × \\(0.1\\); \\(4.72\\) rounds to \\(5\\), while the number is \\(0.0472\\).",
        "misconceptionId": "G7-ROUND:d24-C"
      },
      {
        "text": "\\(0.05\\)",
        "correct": true,
        "feedback": "Correct. ÷ \\(0.1\\) is undone by × \\(0.1\\): \\(0.472 × 0.1 = 0.0472\\). The first significant figure is \\(4\\) and the next digit \\(7\\) rounds it up, so \\(0.05\\)."
      }
    ],
    "backward": "No Stage 7 source covers significant figures; new at Stage 8.",
    "forward": "Level 4 D18.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d24-A",
        "description": "Chose \\(0.5\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.472\\) itself to \\(1\\) s.\\(f\\). without working back to the number; the number is \\(0.472 × 0.1 = 0.0472\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d24-B",
        "description": "Chose \\(0.04\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(0.0472\\) after the first non-zero digit \\(4\\) without rounding; the next digit \\(7\\) rounds the \\(4\\) up, so \\(0.0472\\) is \\(0.05\\) to \\(1\\) s.\\(f\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d24-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(0.472 ÷ 0.1 = 4.72\\) to undo the step, but undoing ÷ \\(0.1\\) needs × \\(0.1\\); \\(4.72\\) rounds to \\(5\\), while the number is \\(0.0472\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
    "question": "The \\(6\\) in \\(0.769 ÷ 0.1\\) is worth how many times the \\(5\\) in \\(0.058\\)?",
    "options": [
      {
        "text": "\\(1.2\\) times",
        "correct": false,
        "feedback": "Chose \\(1.2\\) times. Took the \\(6\\) in \\(0.769\\) itself, worth \\(0.06\\), without applying ÷ \\(0.1\\), so \\(0.06 ÷ 0.05 = 1.2\\). After ÷ \\(0.1\\) the number is \\(7.69\\) and its \\(6\\) is worth \\(0.6\\), so \\(0.6 ÷ 0.05 = 12\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(11\\) times",
        "correct": false,
        "feedback": "Chose \\(11\\) times. Added the digits, \\(6 + 5 = 11\\), ignoring where each digit sits. 'How many times' needs a division of the values: \\(0.6 ÷ 0.05 = 12\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(0.12\\) times",
        "correct": false,
        "feedback": "Chose \\(0.12\\) times. Divided by \\(10\\) in place of \\(0.1\\), so the \\(6\\) was worth \\(0.006\\) and \\(0.006 ÷ 0.05 = 0.12\\). Dividing by \\(0.1\\) multiplies by \\(10\\): \\(0.769 ÷ 0.1 = 7.69\\) and \\(0.6 ÷ 0.05 = 12\\).",
        "misconceptionId": "G7-WRONGOP:r1-C"
      },
      {
        "text": "\\(12\\) times",
        "correct": true,
        "feedback": "Correct. \\(0.769 ÷ 0.1 = 7.69\\), so its \\(6\\) is worth \\(0.6\\); the \\(5\\) in \\(0.058\\) is worth \\(0.05\\); \\(0.6 ÷ 0.05 = 12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the values of two digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose \\(1.2\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(6\\) in \\(0.769\\) itself, worth \\(0.06\\), without applying ÷ \\(0.1\\), so \\(0.06 ÷ 0.05 = 1.2\\).",
        "remediation": "After ÷ \\(0.1\\) the number is \\(7.69\\) and its \\(6\\) is worth \\(0.6\\), so \\(0.6 ÷ 0.05 = 12\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-B",
        "description": "Chose \\(11\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the digits, \\(6 + 5 = 11\\), ignoring where each digit sits. 'How many times' needs a division of the values: \\(0.6 ÷ 0.05 = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:r1-C",
        "description": "Chose \\(0.12\\) times",
        "rootCause": "Wrong Operation Substituted — Divided by \\(10\\) in place of \\(0.1\\), so the \\(6\\) was worth \\(0.006\\) and \\(0.006 ÷ 0.05 = 0.12\\).",
        "remediation": "Dividing by \\(0.1\\) multiplies by \\(10\\): \\(0.769 ÷ 0.1 = 7.69\\) and \\(0.6 ÷ 0.05 = 12\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which step is first wrong? Step 1: \\(7.28 ÷ 1.4 = 7.28 ÷ 14\\); Step 2: \\(7.28 ÷ 14 = 0.52\\); Step 3: so \\(7.28 ÷ 1.4 = 0.52\\).",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Doubted Step 2 because \\(14\\) does not go into \\(7\\), expecting a larger answer, but \\(14 × 0.52 = 7.28\\) is true.",
        "misconceptionId": "G7-STEP:r2-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 moves the point in the divisor only; \\(7.28 ÷ 14 = 0.52\\) but \\(7.28 ÷ 1.4 = 5.2\\). (bw: earlier in this chapter the same skill was used for finding the first wrong step in a decimal division)"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Questioned Step 3 because \\(0.52\\) is smaller than the divisor \\(1.4\\), thinking a quotient must exceed the divisor; that line only repeats Step 2.",
        "misconceptionId": "G7-STEP:r2-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Approved every line after checking the arithmetic of Step 2, \\(7.28 ÷ 14 = 0.52\\), without comparing the two divisors in Step 1.",
        "misconceptionId": "G7-STEP:r2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r2-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Doubted Step 2 because \\(14\\) does not go into \\(7\\), expecting a larger answer, but \\(14 × 0.52 = 7.28\\) is true.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r2-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Questioned Step 3 because \\(0.52\\) is smaller than the divisor \\(1.4\\), thinking a quotient must exceed the divisor; that line only repeats Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r2-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Approved every line after checking the arithmetic of Step 2, \\(7.28 ÷ 14 = 0.52\\), without comparing the two divisors in Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "From \\(0.0613\\); \\(0.0618\\); \\(0.0624\\); \\(0.0625\\) select those rounding to \\(0.062\\) (\\(2\\) s.\\(f\\).).",
    "options": [
      {
        "text": "\\(0.0624\\) and \\(0.0625\\)",
        "correct": false,
        "feedback": "Chose \\(0.0624\\) and \\(0.0625\\). Cut each number off after \\(0.062\\) without rounding. \\(0.0625\\) has a \\(5\\) after the second figure \\(2\\), so it rounds up to \\(0.063\\), and \\(0.0618\\) rounds up to \\(0.062\\).",
        "misconceptionId": "G7-ROUND:r3-A"
      },
      {
        "text": "\\(0.0613\\) and \\(0.0618\\)",
        "correct": false,
        "feedback": "Chose \\(0.0613\\) and \\(0.0618\\). Rounded every number up whatever the next digit. \\(0.0613\\) has \\(3\\) after the \\(1\\), so it rounds down to \\(0.061\\), and \\(0.0624\\) has \\(4\\) after the \\(2\\), so it rounds down to \\(0.062\\).",
        "misconceptionId": "G7-ROUND:r3-B"
      },
      {
        "text": "\\(0.0618\\) and \\(0.0624\\)",
        "correct": true,
        "feedback": "Correct. \\(0.0618\\) rounds up to \\(0.062\\) and \\(0.0624\\) rounds down to \\(0.062\\), while \\(0.0613\\) gives \\(0.061\\) and \\(0.0625\\) gives \\(0.063\\)."
      },
      {
        "text": "\\(0.0613\\); \\(0.0618\\); \\(0.0624\\) and \\(0.0625\\)",
        "correct": false,
        "feedback": "Chose \\(0.0613\\); \\(0.0618\\); \\(0.0624\\) and \\(0.0625\\). Rounded each to \\(2\\) decimal places, got \\(0.06\\) every time, and took all four as matching. Two significant figures stop after the second figure, giving \\(0.061\\), \\(0.062\\), \\(0.062\\) and \\(0.063\\).",
        "misconceptionId": "G7-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding to significant figures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r3-A",
        "description": "Chose \\(0.0624\\) and \\(0.0625\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut each number off after \\(0.062\\) without rounding.",
        "remediation": "\\(0.0625\\) has a \\(5\\) after the second figure \\(2\\), so it rounds up to \\(0.063\\), and \\(0.0618\\) rounds up to \\(0.062\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r3-B",
        "description": "Chose \\(0.0613\\) and \\(0.0618\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded every number up whatever the next digit.",
        "remediation": "\\(0.0613\\) has \\(3\\) after the \\(1\\), so it rounds down to \\(0.061\\), and \\(0.0624\\) has \\(4\\) after the \\(2\\), so it rounds down to \\(0.062\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r3-D",
        "description": "Chose \\(0.0613\\); \\(0.0618\\); \\(0.0624\\) and \\(0.0625\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded each to \\(2\\) decimal places, got \\(0.06\\) every time, and took all four as matching.",
        "remediation": "Two significant figures stop after the second figure, giving \\(0.061\\), \\(0.062\\), \\(0.062\\) and \\(0.063\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Which step is first wrong? \\(7.2 − 4 × (2.35 − 1.6) + 0.55\\). Check the arithmetic only. Working: Step 1: \\(2.35 − 1.6 = 0.75\\). Step 2: \\(4 × 0.75 = 0.3\\). Step 3: \\(7.2 − 0.3 = 6.9\\). Step 4: \\(6.9 + 0.55 = 7.45\\).",
    "options": [
      {
        "text": "Step 2: \\(4 × 0.75 = 0.3\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 0.75 = 3\\), not \\(0.3\\), since \\(4 × 75 = 300\\) gives \\(3.00\\). Step 2 misplaced the point; the right working is \\(7.2 − 3 = 4.2\\), then \\(4.2 + 0.55 = 4.75\\)."
      },
      {
        "text": "Step 1: \\(2.35 − 1.6 = 0.75\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(2.35 − 1.6 = 0.75\\). Read \\(1.6\\) as \\(1.06\\), so \\(2.35 − 1.06 = 1.29\\) and the line looked wrong. But \\(1.6\\) is \\(1.60\\), and \\(2.35 − 1.60 = 0.75\\).",
        "misconceptionId": "G7-STEP:r4-B"
      },
      {
        "text": "Step 3: \\(7.2 − 0.3 = 6.9\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(7.2 − 0.3 = 6.9\\). Read \\(0.3\\) as \\(3\\), so \\(7.2 − 3 = 4.2\\) and \\(6.9\\) looked wrong. But \\(0.3\\) is three tenths, and \\(7.2 − 0.3 = 6.9\\) for the \\(0.3\\) it was given.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "Step 4: \\(6.9 + 0.55 = 7.45\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(6.9 + 0.55 = 7.45\\). Lined the digits up on the right, \\(69 + 55 = 124\\), and read \\(1.24\\), so \\(7.45\\) looked wrong. Lined up at the point, \\(6.90 + 0.55 = 7.45\\), and the step is right.",
        "misconceptionId": "G7-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a signed or bracketed calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-B",
        "description": "Chose Step 1: \\(2.35 − 1.6 = 0.75\\)",
        "rootCause": "Error Location Misidentified — Read \\(1.6\\) as \\(1.06\\), so \\(2.35 − 1.06 = 1.29\\) and the line looked wrong.",
        "remediation": "But \\(1.6\\) is \\(1.60\\), and \\(2.35 − 1.60 = 0.75\\)."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: \\(7.2 − 0.3 = 6.9\\)",
        "rootCause": "Error Location Misidentified — Read \\(0.3\\) as \\(3\\), so \\(7.2 − 3 = 4.2\\) and \\(6.9\\) looked wrong.",
        "remediation": "But \\(0.3\\) is three tenths, and \\(7.2 − 0.3 = 6.9\\) for the \\(0.3\\) it was given."
      },
      {
        "misconceptionId": "G7-STEP:r4-D",
        "description": "Chose Step 4: \\(6.9 + 0.55 = 7.45\\)",
        "rootCause": "Error Location Misidentified — Lined the digits up on the right, \\(69 + 55 = 124\\), and read \\(1.24\\), so \\(7.45\\) looked wrong.",
        "remediation": "Lined up at the point, \\(6.90 + 0.55 = 7.45\\), and the step is right."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Sam says \\(0.62 × 4.8 = 29.76\\). Which comment is correct?",
    "options": [
      {
        "text": "It is wrong: \\(0.6 × 5 = 3\\), so about \\(3\\), not \\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(0.62\\) rounds to \\(0.6\\) and \\(4.8\\) rounds to \\(5\\), and \\(0.6 × 5 = 3\\), so the product is about \\(3\\), not \\(30\\). The exact product is \\(2.976\\)."
      },
      {
        "text": "It is wrong: \\(0.6 × 4 = 2.4\\), so about \\(2.4\\), not \\(30\\)",
        "correct": false,
        "feedback": "Chose It is wrong: \\(0.6 × 4 = 2.4\\), so about \\(2.4\\), not \\(30\\). Cut \\(4.8\\) off at \\(4\\) instead of rounding it up to \\(5\\), which gives an estimate of \\(2.4\\). Rounding gives \\(0.6 × 5 = 3\\), and the exact product is \\(2.976\\).",
        "misconceptionId": "G7-ROUND:r5-B"
      },
      {
        "text": "It is right: its digits match the digits of \\(62 × 48\\)",
        "correct": false,
        "feedback": "Chose It is right: its digits match the digits of \\(62 × 48\\). Matched the digits of \\(62 × 48\\) with Sam's \\(29.76\\) and never placed the point. \\(0.62\\) has \\(2\\) places and \\(4.8\\) has \\(1\\), so \\(3\\) places give \\(2.976\\), not \\(29.76\\).",
        "misconceptionId": "G7-DECPLACE:r5-C"
      },
      {
        "text": "It is right: \\(6 × 5 = 30\\), so about \\(30\\)",
        "correct": false,
        "feedback": "Chose It is right: \\(6 × 5 = 30\\), so about \\(30\\). Rounded \\(0.62\\) to \\(6\\) instead of \\(0.6\\), ignoring that it is six tenths, and so agreed with \\(29.76\\). \\(0.62\\) is about \\(0.6\\), and \\(0.6 × 5 = 3\\).",
        "misconceptionId": "G7-ROUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a product by estimating.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r5-B",
        "description": "Chose It is wrong: \\(0.6 × 4 = 2.4\\), so about \\(2.4\\), not \\(30\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(4.8\\) off at \\(4\\) instead of rounding it up to \\(5\\), which gives an estimate of \\(2.4\\).",
        "remediation": "Rounding gives \\(0.6 × 5 = 3\\), and the exact product is \\(2.976\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:r5-C",
        "description": "Chose It is right: its digits match the digits of \\(62 × 48\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Matched the digits of \\(62 × 48\\) with Sam's \\(29.76\\) and never placed the point.",
        "remediation": "\\(0.62\\) has \\(2\\) places and \\(4.8\\) has \\(1\\), so \\(3\\) places give \\(2.976\\), not \\(29.76\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r5-D",
        "description": "Chose It is right: \\(6 × 5 = 30\\), so about \\(30\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.62\\) to \\(6\\) instead of \\(0.6\\), ignoring that it is six tenths, and so agreed with \\(29.76\\).",
        "remediation": "\\(0.62\\) is about \\(0.6\\), and \\(0.6 × 5 = 3\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A number ÷ \\(0.01 = 6.18\\). Round the number to \\(2\\) s.\\(f\\).",
    "options": [
      {
        "text": "\\(0.62\\)",
        "correct": false,
        "feedback": "Chose \\(0.62\\). Multiplied \\(6.18\\) by \\(0.1\\) instead of \\(0.01\\), moving the point one place, \\(0.618\\), and rounded that to \\(2\\) s.\\(f\\).; undoing ÷ \\(0.01\\) needs two places: \\(6.18 × 0.01 = 0.0618\\).",
        "misconceptionId": "G7-ROUND:r6-A"
      },
      {
        "text": "\\(0.062\\)",
        "correct": true,
        "feedback": "Correct. ÷ \\(0.01\\) is undone by × \\(0.01\\): \\(6.18 × 0.01 = 0.0618\\). The first two significant figures are \\(6\\) and \\(1\\) and the next digit \\(8\\) rounds up, so \\(0.062\\)."
      },
      {
        "text": "\\(0.06\\)",
        "correct": false,
        "feedback": "Chose \\(0.06\\). Rounded \\(0.0618\\) to \\(2\\) \\(d\\).\\(p\\)., not \\(2\\) s.\\(f\\).; the zero after the point is not significant, so \\(2\\) s.\\(f\\). keeps the \\(6\\) and the \\(1\\) and rounds on the \\(8\\).",
        "misconceptionId": "G7-ROUND:r6-C"
      },
      {
        "text": "\\(0.061\\)",
        "correct": false,
        "feedback": "Chose \\(0.061\\). Cut \\(0.0618\\) after two significant figures without rounding; the next digit \\(8\\) rounds the \\(1\\) up, so \\(0.0618\\) is \\(0.062\\) to \\(2\\) s.\\(f\\).",
        "misconceptionId": "G7-ROUND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through a division by a power of ten and rounding to significant figures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r6-A",
        "description": "Chose \\(0.62\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(6.18\\) by \\(0.1\\) instead of \\(0.01\\), moving the point one place, \\(0.618\\), and rounded that to \\(2\\) s.\\(f\\).; undoing ÷ \\(0.01\\) needs two places: \\(6.18 × 0.01 = 0.0618\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r6-C",
        "description": "Chose \\(0.06\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.0618\\) to \\(2\\) \\(d\\).\\(p\\)., not \\(2\\) s.\\(f\\).; the zero after the point is not significant, so \\(2\\) s.\\(f\\). keeps the \\(6\\) and the \\(1\\) and rounds on the \\(8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r6-D",
        "description": "Chose \\(0.061\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(0.0618\\) after two significant figures without rounding; the next digit \\(8\\) rounds the \\(1\\) up, so \\(0.0618\\) is \\(0.062\\) to \\(2\\) s.\\(f\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Which number fills the box: \\(63\\) ÷ ☐ = \\(0.63 ÷ 0.1\\)?",
    "options": [
      {
        "text": "\\(10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{2}\\). Skipped the ÷ \\(0.1\\) step and solved \\(63\\) ÷ ☐ = \\(0.63\\), which gives \\(63 ÷ 100 = 0.63\\). The right side is \\(0.63 ÷ 0.1 = 6.3\\), so \\(63 ÷ 10 = 6.3\\) and the box holds \\(10\\).",
        "misconceptionId": "G7-MULTISTEP:r7-A"
      },
      {
        "text": "\\(6.3\\)",
        "correct": false,
        "feedback": "Chose \\(6.3\\). Gave the value of the right side, \\(0.63 ÷ 0.1 = 6.3\\), as the number in the box. The box is the divisor, not the answer: \\(63 ÷ 10 = 6.3\\), so the box holds \\(10\\).",
        "misconceptionId": "G7-WRONGQ:r7-B"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(0.63 ÷ 0.1 = 6.3\\), and \\(63 ÷ 10 = 6.3\\), so the box holds \\(10\\)."
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Handed back the dividend, \\(63\\), as the divisor. \\(63 ÷ 63 = 1\\), which is not \\(6.3\\), so the box holds \\(10\\).",
        "misconceptionId": "G7-WORKBACK:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing power of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:r7-A",
        "description": "Chose \\(10^{2}\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Skipped the ÷ \\(0.1\\) step and solved \\(63\\) ÷ ☐ = \\(0.63\\), which gives \\(63 ÷ 100 = 0.63\\).",
        "remediation": "The right side is \\(0.63 ÷ 0.1 = 6.3\\), so \\(63 ÷ 10 = 6.3\\) and the box holds \\(10\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:r7-B",
        "description": "Chose \\(6.3\\)",
        "rootCause": "Wrong Value Reported — Gave the value of the right side, \\(0.63 ÷ 0.1 = 6.3\\), as the number in the box.",
        "remediation": "The box is the divisor, not the answer: \\(63 ÷ 10 = 6.3\\), so the box holds \\(10\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:r7-D",
        "description": "Chose \\(63\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Handed back the dividend, \\(63\\), as the divisor.",
        "remediation": "\\(63 ÷ 63 = 1\\), which is not \\(6.3\\), so the box holds \\(10\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "\\(11.8 ÷ 0.4\\) is about \\(30\\). Which is its exact value?",
    "options": [
      {
        "text": "\\(295\\)",
        "correct": false,
        "feedback": "Chose \\(295\\). Moved the point in the dividend only, \\(118 ÷ 0.4 = 295\\), far from about \\(30\\).",
        "misconceptionId": "G7-SHIFT10:r8-A"
      },
      {
        "text": "\\(23.6\\)",
        "correct": false,
        "feedback": "Chose \\(23.6\\). Replaced \\(0.4\\) by \\(0.5\\) when rounding up, then divided \\(11.8 ÷ 0.5 = 23.6\\).",
        "misconceptionId": "G7-ROUND:r8-B"
      },
      {
        "text": "\\(27.5\\)",
        "correct": false,
        "feedback": "Chose \\(27.5\\). Replaced \\(11.8\\) by \\(11\\) when rounding down, then divided \\(11 ÷ 0.4 = 27.5\\).",
        "misconceptionId": "G7-ROUND:r8-C"
      },
      {
        "text": "\\(29.5\\)",
        "correct": true,
        "feedback": "Correct. Multiplying both numbers by \\(10\\) gives \\(118 ÷ 4 = 29.5\\), close to the estimate \\(30\\). (bw: earlier in this chapter the same skill was used for estimating a quotient and then finding it exactly)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r8-A",
        "description": "Chose \\(295\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point in the dividend only, \\(118 ÷ 0.4 = 295\\), far from about \\(30\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-ROUND:r8-B",
        "description": "Chose \\(23.6\\)",
        "rootCause": "Rounding or Significant Figures Error — Replaced \\(0.4\\) by \\(0.5\\) when rounding up, then divided \\(11.8 ÷ 0.5 = 23.6\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r8-C",
        "description": "Chose \\(27.5\\)",
        "rootCause": "Rounding or Significant Figures Error — Replaced \\(11.8\\) by \\(11\\) when rounding down, then divided \\(11 ÷ 0.4 = 27.5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which satisfies \\(5.72\\) \\(&lt;\\) ☐ \\(&lt;\\) \\(5.76\\) and rounds to \\(5.7\\) to \\(1\\) \\(d\\).\\(p\\).?",
    "options": [
      {
        "text": "\\(5.734\\)",
        "correct": true,
        "feedback": "Correct. \\(5.734\\) is above \\(5.720\\) and below \\(5.760\\), and its hundredths digit \\(3\\) rounds down, so it rounds to \\(5.7\\)."
      },
      {
        "text": "\\(5.707\\)",
        "correct": false,
        "feedback": "Chose \\(5.707\\). Compared \\(707\\) with \\(72\\) as whole numbers and took \\(5.707\\) as above \\(5.72\\) because it is longer. On thousandths \\(5.707\\) is below \\(5.720\\), so it is outside the range.",
        "misconceptionId": "G7-DECCOMPARE:r9-B"
      },
      {
        "text": "\\(5.7\\)",
        "correct": false,
        "feedback": "Chose \\(5.7\\). Gave the value the number rounds to instead of a number that rounds to it. \\(5.7\\) is below \\(5.72\\), so it is not in the range.",
        "misconceptionId": "G7-ROUND:r9-C"
      },
      {
        "text": "\\(5.752\\)",
        "correct": false,
        "feedback": "Chose \\(5.752\\). Looked at the last digit, \\(2\\), to decide the rounding and rounded down to \\(5.7\\). The digit that decides is the \\(5\\) in the hundredths place, so \\(5.752\\) rounds up to \\(5.8\\).",
        "misconceptionId": "G7-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for numbers between two decimals that also round to a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r9-B",
        "description": "Chose \\(5.707\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(707\\) with \\(72\\) as whole numbers and took \\(5.707\\) as above \\(5.72\\) because it is longer.",
        "remediation": "On thousandths \\(5.707\\) is below \\(5.720\\), so it is outside the range."
      },
      {
        "misconceptionId": "G7-ROUND:r9-C",
        "description": "Chose \\(5.7\\)",
        "rootCause": "Rounding or Significant Figures Error — Gave the value the number rounds to instead of a number that rounds to it.",
        "remediation": "\\(5.7\\) is below \\(5.72\\), so it is not in the range."
      },
      {
        "misconceptionId": "G7-ROUND:r9-D",
        "description": "Chose \\(5.752\\)",
        "rootCause": "Rounding or Significant Figures Error — Looked at the last digit, \\(2\\), to decide the rounding and rounded down to \\(5.7\\).",
        "remediation": "The digit that decides is the \\(5\\) in the hundredths place, so \\(5.752\\) rounds up to \\(5.8\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Calculate \\(9.6 − (7 − 2.8) × 0.45\\).",
    "options": [
      {
        "text": "\\(7.44\\)",
        "correct": false,
        "feedback": "Chose \\(7.44\\). Took \\(7 − 2.8\\) as \\(4.8\\), so \\(4.8 × 0.45 = 2.16\\) and \\(9.6 − 2.16 = 7.44\\). The bracket is \\(7.0 − 2.8 = 4.2\\), not \\(4.8\\).",
        "misconceptionId": "G7-OTHER:r10-A"
      },
      {
        "text": "\\(2.43\\)",
        "correct": false,
        "feedback": "Chose \\(2.43\\). Worked from left to right, \\(9.6 − 4.2 = 5.4\\), then multiplied, \\(5.4 × 0.45 = 2.43\\). The multiplication comes before the subtraction: \\(4.2 × 0.45 = 1.89\\) and \\(9.6 − 1.89 = 7.71\\).",
        "misconceptionId": "G7-OTHER:r10-B"
      },
      {
        "text": "\\(7.71\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(7 − 2.8 = 4.2\\). Then multiply before subtracting: \\(4.2 × 0.45 = 1.89\\), and \\(9.6 − 1.89 = 7.71\\)."
      },
      {
        "text": "\\(11.49\\)",
        "correct": false,
        "feedback": "Chose \\(11.49\\). Added the product, \\(9.6 + 1.89 = 11.49\\), instead of subtracting it. The minus sign stays: \\(9.6 − 1.89 = 7.71\\).",
        "misconceptionId": "G7-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations with decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r10-A",
        "description": "Chose \\(7.44\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(7 − 2.8\\) as \\(4.8\\), so \\(4.8 × 0.45 = 2.16\\) and \\(9.6 − 2.16 = 7.44\\).",
        "remediation": "The bracket is \\(7.0 − 2.8 = 4.2\\), not \\(4.8\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r10-B",
        "description": "Chose \\(2.43\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Worked from left to right, \\(9.6 − 4.2 = 5.4\\), then multiplied, \\(5.4 × 0.45 = 2.43\\).",
        "remediation": "The multiplication comes before the subtraction: \\(4.2 × 0.45 = 1.89\\) and \\(9.6 − 1.89 = 7.71\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-D",
        "description": "Chose \\(11.49\\)",
        "rootCause": "Wrong Operation Substituted — Added the product, \\(9.6 + 1.89 = 11.49\\), instead of subtracting it.",
        "remediation": "The minus sign stays: \\(9.6 − 1.89 = 7.71\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which step is first wrong? \\(0.24 × 3.5\\): Step 1: \\(24 × 35 = 840\\). Step 2: \\(2 + 1 = 3\\) places. Step 3: drop the \\(0\\) from \\(840\\), then \\(84\\) with \\(3\\) places is \\(0.084\\).",
    "options": [
      {
        "text": "Step 1: \\(24 × 35 = 840\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(24 × 35 = 840\\). Re-multiplied \\(24 × 3 = 72\\) and added \\(24 × 5 = 120\\) without shifting, got \\(192\\), and rejected \\(840\\). The \\(3\\) is \\(30\\), so \\(24 × 30 = 720\\) and \\(720 + 120 = 840\\).",
        "misconceptionId": "G7-INCOMPLETE:r11-A"
      },
      {
        "text": "Step 3: drop the \\(0\\) from \\(840\\), then \\(84\\) with \\(3\\) places is \\(0.084\\)",
        "correct": true,
        "feedback": "Correct. The \\(0\\) in \\(840\\) is a place-holder: dropping it makes the number ten times smaller. With \\(3\\) places, \\(840\\) becomes \\(0.84\\), so \\(0.084\\) in Step 3 is the first wrong line."
      },
      {
        "text": "Step 2: \\(2 + 1 = 3\\) places",
        "correct": false,
        "feedback": "Chose Step 2: \\(2 + 1 = 3\\) places. Counted only the larger of the two place counts, \\(2\\), and doubted the \\(3\\). The places of both factors add: \\(0.24\\) has \\(2\\), \\(3.5\\) has \\(1\\), so \\(2 + 1 = 3\\).",
        "misconceptionId": "G7-SHIFT10:r11-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that each line follows from the one before and did not re-multiply the digits or test the zero in Step 3. Dropping the \\(0\\) from \\(840\\) divides it by ten, so \\(3\\) places in \\(84\\) give \\(0.084\\), ten times too small.",
        "misconceptionId": "G7-STEP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a decimal multiplication.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r11-A",
        "description": "Chose Step 1: \\(24 × 35 = 840\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Re-multiplied \\(24 × 3 = 72\\) and added \\(24 × 5 = 120\\) without shifting, got \\(192\\), and rejected \\(840\\).",
        "remediation": "The \\(3\\) is \\(30\\), so \\(24 × 30 = 720\\) and \\(720 + 120 = 840\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r11-C",
        "description": "Chose Step 2: \\(2 + 1 = 3\\) places",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Counted only the larger of the two place counts, \\(2\\), and doubted the \\(3\\).",
        "remediation": "The places of both factors add: \\(0.24\\) has \\(2\\), \\(3.5\\) has \\(1\\), so \\(2 + 1 = 3\\)."
      },
      {
        "misconceptionId": "G7-STEP:r11-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that each line follows from the one before and did not re-multiply the digits or test the zero in Step 3.",
        "remediation": "Dropping the \\(0\\) from \\(840\\) divides it by ten, so \\(3\\) places in \\(84\\) give \\(0.084\\), ten times too small."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is it true that × \\(0.1\\) always gives a smaller number? Pick the best response.",
    "options": [
      {
        "text": "True; \\(8 × 0.1 = 0.8\\), which is smaller than \\(8\\)",
        "correct": false,
        "feedback": "Chose True; \\(8 × 0.1 = 0.8\\), which is smaller than \\(8\\). Multiplied one positive number and let it stand for every number; one example cannot prove always, and \\(−5 × 0.1 = −0.5\\) is greater than \\(−5\\).",
        "misconceptionId": "G7-COMPARE:r12-A"
      },
      {
        "text": "True; × \\(0.1\\) shifts the point left, which always shrinks the number",
        "correct": false,
        "feedback": "Chose True; × \\(0.1\\) shifts the point left, which always shrinks the number. Shifted the point left and assumed the number must shrink; for \\(−5\\) the shift gives \\(−0.5\\), which sits to the right of \\(−5\\) and is greater.",
        "misconceptionId": "G7-DECPLACE:r12-B"
      },
      {
        "text": "False; \\(0.3 × 0.1 = 0.03\\), which is smaller than \\(0.3\\)",
        "correct": false,
        "feedback": "Chose False; \\(0.3 × 0.1 = 0.03\\), which is smaller than \\(0.3\\). Offered an example that fits the claim as the counterexample; \\(0.03\\) is smaller than \\(0.3\\), which supports smaller, so it cannot show the claim false.",
        "misconceptionId": "G7-COMPARE:r12-C"
      },
      {
        "text": "False; \\(−5 × 0.1 = −0.5\\), which is greater than \\(−5\\)",
        "correct": true,
        "feedback": "Correct. \\(−5 × 0.1 = −0.5\\), and \\(−0.5\\) is greater than \\(−5\\), so multiplying by \\(0.1\\) did not make it smaller; one counterexample is enough."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about multiplying by a decimal below \\(1\\) with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r12-A",
        "description": "Chose True; \\(8 × 0.1 = 0.8\\), which is smaller than \\(8\\)",
        "rootCause": "Values Not Actually Compared — Multiplied one positive number and let it stand for every number; one example cannot prove always, and \\(−5 × 0.1 = −0.5\\) is greater than \\(−5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-DECPLACE:r12-B",
        "description": "Chose True; × \\(0.1\\) shifts the point left, which always shrinks the number",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Shifted the point left and assumed the number must shrink; for \\(−5\\) the shift gives \\(−0.5\\), which sits to the right of \\(−5\\) and is greater.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-COMPARE:r12-C",
        "description": "Chose False; \\(0.3 × 0.1 = 0.03\\), which is smaller than \\(0.3\\)",
        "rootCause": "Values Not Actually Compared — Offered an example that fits the claim as the counterexample; \\(0.03\\) is smaller than \\(0.3\\), which supports smaller, so it cannot show the claim false.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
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
  title: "Decimals — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Place value and powers of ten, comparing, ordering and rounding, multiplying decimals, dividing decimals, adding, subtracting and simplifying, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, finding every number that fits a condition, judging whether a statement holds for any such number, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a decimal is written with a point, like 4.25, and a negative number with a minus sign, like −0.6. A power of ten is written like 10³. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
