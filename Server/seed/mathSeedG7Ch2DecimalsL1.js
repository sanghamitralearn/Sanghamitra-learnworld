// Decimals — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-decimals-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch2DecimalsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-2-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 1;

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
    "question": "How many hundredths are in \\(0.37\\)?",
    "options": [
      {
        "text": "\\(3\\) hundredths",
        "correct": false,
        "feedback": "Chose \\(3\\) hundredths. Counted only the tenths digit, \\(3\\), as the number of hundredths. The \\(3\\) tenths are worth \\(30\\) hundredths, and with the \\(7\\) that makes \\(37\\) hundredths.",
        "misconceptionId": "G7-DECALIGN:w1-A"
      },
      {
        "text": "\\(7\\) hundredths",
        "correct": false,
        "feedback": "Chose \\(7\\) hundredths. Counted only the hundredths digit, \\(7\\), and left out the \\(3\\) tenths. The \\(3\\) tenths are \\(30\\) hundredths, so the total is \\(30 + 7 = 37\\) hundredths.",
        "misconceptionId": "G7-DECALIGN:w1-B"
      },
      {
        "text": "\\(37\\) hundredths",
        "correct": true,
        "feedback": "Correct. \\(0.37\\) is \\(3\\) tenths and \\(7\\) hundredths, and \\(0.37 × 100 = 37\\), so there are \\(37\\) hundredths."
      },
      {
        "text": "\\(370\\) hundredths",
        "correct": false,
        "feedback": "Chose \\(370\\) hundredths. Multiplied \\(0.37\\) by \\(1000\\) to get \\(370\\), which counts thousandths, and kept the word hundredths. Hundredths need \\(0.37 × 100 = 37\\), so there are \\(37\\) hundredths.",
        "misconceptionId": "G7-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Write \\(0.37\\) as tenths and hundredths, then count how many hundredths each tenth is worth.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECALIGN:w1-A",
        "description": "Chose \\(3\\) hundredths",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted only the tenths digit, \\(3\\), as the number of hundredths.",
        "remediation": "The \\(3\\) tenths are worth \\(30\\) hundredths, and with the \\(7\\) that makes \\(37\\) hundredths."
      },
      {
        "misconceptionId": "G7-DECALIGN:w1-B",
        "description": "Chose \\(7\\) hundredths",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted only the hundredths digit, \\(7\\), and left out the \\(3\\) tenths.",
        "remediation": "The \\(3\\) tenths are \\(30\\) hundredths, so the total is \\(30 + 7 = 37\\) hundredths."
      },
      {
        "misconceptionId": "G7-DECPLACE:w1-D",
        "description": "Chose \\(370\\) hundredths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied \\(0.37\\) by \\(1000\\) to get \\(370\\), which counts thousandths, and kept the word hundredths.",
        "remediation": "Hundredths need \\(0.37 × 100 = 37\\), so there are \\(37\\) hundredths."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Find \\(0.63 ÷ 9\\).",
    "options": [
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Divided \\(63\\) by \\(9 = 7\\) and put the point one place too far right, ten times the true answer. The quotient keeps two places, a hundredth of \\(7\\).",
        "misconceptionId": "G7-SHIFT10:w2-A"
      },
      {
        "text": "\\(0.07\\)",
        "correct": true,
        "feedback": "Correct. \\(63 ÷ 9 = 7\\), and \\(0.63\\) has two places, so \\(0.63 ÷ 9 = 0.07\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Divided \\(63\\) by \\(9 = 7\\) and dropped the point, treating \\(0.63\\) as a whole number. The quotient must keep the two places of \\(0.63\\).",
        "misconceptionId": "G7-DECPLACE:w2-C"
      },
      {
        "text": "\\(0.63\\)",
        "correct": false,
        "feedback": "Chose \\(0.63\\). Divided only the whole part, \\(0 ÷ 9 = 0\\), and copied the digits after the point undivided. The \\(0.63\\) must be shared by \\(9\\) as well.",
        "misconceptionId": "G7-DECPLACE:w2-D"
      }
    ],
    "retryHint": "Divide the digits \\(63\\) by \\(9\\) first, then count the places in \\(0.63\\).",
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w2-A",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(63\\) by \\(9 = 7\\) and put the point one place too far right, ten times the true answer.",
        "remediation": "The quotient keeps two places, a hundredth of \\(7\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w2-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(63\\) by \\(9 = 7\\) and dropped the point, treating \\(0.63\\) as a whole number.",
        "remediation": "The quotient must keep the two places of \\(0.63\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w2-D",
        "description": "Chose \\(0.63\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided only the whole part, \\(0 ÷ 9 = 0\\), and copied the digits after the point undivided.",
        "remediation": "The \\(0.63\\) must be shared by \\(9\\) as well."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "In which number is the \\(5\\) worth \\(5\\) hundredths?",
    "options": [
      {
        "text": "\\(0.35\\)",
        "correct": true,
        "feedback": "Correct. The digits after the point are \\(3\\) tenths and \\(5\\) hundredths, so the \\(5\\) is worth \\(5\\) hundredths."
      },
      {
        "text": "\\(0.53\\)",
        "correct": false,
        "feedback": "Chose \\(0.53\\). Read the \\(5\\) as the first digit after the point and called it hundredths. In \\(0.53\\) the \\(5\\) is in the tenths place, worth \\(5\\) tenths.",
        "misconceptionId": "G7-DECPLACE:w3-B"
      },
      {
        "text": "\\(0.305\\)",
        "correct": false,
        "feedback": "Chose \\(0.305\\). Counted three digits along and called the last one hundredths. In \\(0.305\\) the \\(5\\) is in the third place, worth \\(5\\) thousandths.",
        "misconceptionId": "G7-DECPLACE:w3-C"
      },
      {
        "text": "\\(5.3\\)",
        "correct": false,
        "feedback": "Chose \\(5.3\\). Took the \\(5\\) as the digit furthest left and called it hundredths. In \\(5.3\\) the \\(5\\) is before the point and is worth \\(5\\) ones.",
        "misconceptionId": "G7-DECPLACE:w3-D"
      }
    ],
    "retryHint": "Name the places after the point in order, tenths then hundredths then thousandths, and find where each \\(5\\) sits.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:w3-B",
        "description": "Chose \\(0.53\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(5\\) as the first digit after the point and called it hundredths.",
        "remediation": "In \\(0.53\\) the \\(5\\) is in the tenths place, worth \\(5\\) tenths."
      },
      {
        "misconceptionId": "G7-DECPLACE:w3-C",
        "description": "Chose \\(0.305\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted three digits along and called the last one hundredths.",
        "remediation": "In \\(0.305\\) the \\(5\\) is in the third place, worth \\(5\\) thousandths."
      },
      {
        "misconceptionId": "G7-DECPLACE:w3-D",
        "description": "Chose \\(5.3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the \\(5\\) as the digit furthest left and called it hundredths.",
        "remediation": "In \\(5.3\\) the \\(5\\) is before the point and is worth \\(5\\) ones."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Work out \\(3.75 + 8.6\\).",
    "options": [
      {
        "text": "\\(4.61\\)",
        "correct": false,
        "feedback": "Chose \\(4.61\\). Lined the digits up on the right instead of at the point, adding \\(375 + 86 = 461\\) and putting the point two places in. With \\(8.6\\) written as \\(8.60\\), \\(3.75 + 8.60 = 12.35\\).",
        "misconceptionId": "G7-SHIFT10:w4-A"
      },
      {
        "text": "\\(11.35\\)",
        "correct": false,
        "feedback": "Chose \\(11.35\\). Added the tenths \\(7 + 6 = 13\\), wrote \\(3\\) and did not carry the \\(1\\) into the ones. With the carry, \\(3 + 8 + 1 = 12\\) ones, so \\(3.75 + 8.60 = 12.35\\).",
        "misconceptionId": "G7-CARRY:w4-B"
      },
      {
        "text": "\\(11.81\\)",
        "correct": false,
        "feedback": "Chose \\(11.81\\). Read \\(8.6\\) as \\(8.06\\), with the \\(6\\) in the hundredths place, then added \\(3.75 + 8.06 = 11.81\\). The \\(6\\) is \\(6\\) tenths, so \\(3.75 + 8.60 = 12.35\\).",
        "misconceptionId": "G7-DECPLACE:w4-C"
      },
      {
        "text": "\\(12.35\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(8.6\\) as \\(8.60\\) puts tenths under tenths: \\(3.75 + 8.60 = 12.35\\)."
      }
    ],
    "retryHint": "Write both numbers with the same number of decimal places, then add column by column from the right, carrying when a column passes \\(9\\).",
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w4-A",
        "description": "Chose \\(4.61\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Lined the digits up on the right instead of at the point, adding \\(375 + 86 = 461\\) and putting the point two places in.",
        "remediation": "With \\(8.6\\) written as \\(8.60\\), \\(3.75 + 8.60 = 12.35\\)."
      },
      {
        "misconceptionId": "G7-CARRY:w4-B",
        "description": "Chose \\(11.35\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths \\(7 + 6 = 13\\), wrote \\(3\\) and did not carry the \\(1\\) into the ones.",
        "remediation": "With the carry, \\(3 + 8 + 1 = 12\\) ones, so \\(3.75 + 8.60 = 12.35\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w4-C",
        "description": "Chose \\(11.81\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(8.6\\) as \\(8.06\\), with the \\(6\\) in the hundredths place, then added \\(3.75 + 8.06 = 11.81\\).",
        "remediation": "The \\(6\\) is \\(6\\) tenths, so \\(3.75 + 8.60 = 12.35\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Work out \\(9 × 0.8\\).",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Multiplied the digits \\(9 × 8 = 72\\) and left out the decimal point. \\(0.8\\) is eight tenths, so \\(72\\) tenths is \\(7.2\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(7.2\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 8 = 72\\), and \\(0.8\\) has one decimal place, so \\(72\\) tenths is \\(7.2\\)."
      },
      {
        "text": "\\(9.8\\)",
        "correct": false,
        "feedback": "Chose \\(9.8\\). Added \\(9 + 0.8 = 9.8\\) instead of multiplying. Multiplying \\(9 × 8 = 72\\) tenths gives \\(7.2\\).",
        "misconceptionId": "G7-SHIFT10:w5-C"
      },
      {
        "text": "\\(0.8\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\). Multiplied only the whole-number part, \\(9 × 0 = 0\\), and added the \\(0.8\\) back unchanged. The \\(0.8\\) must be multiplied too: \\(9 × 8 = 72\\) tenths, which is \\(7.2\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Multiply the digits \\(9\\) and \\(8\\) first, then use the one decimal place of \\(0.8\\) to place the point.",
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w5-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the digits \\(9 × 8 = 72\\) and left out the decimal point.",
        "remediation": "\\(0.8\\) is eight tenths, so \\(72\\) tenths is \\(7.2\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w5-C",
        "description": "Chose \\(9.8\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(9 + 0.8 = 9.8\\) instead of multiplying.",
        "remediation": "Multiplying \\(9 × 8 = 72\\) tenths gives \\(7.2\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w5-D",
        "description": "Chose \\(0.8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole-number part, \\(9 × 0 = 0\\), and added the \\(0.8\\) back unchanged.",
        "remediation": "The \\(0.8\\) must be multiplied too: \\(9 × 8 = 72\\) tenths, which is \\(7.2\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Which expression equals \\(0.37\\)?",
    "options": [
      {
        "text": "\\(37 × 0.1\\)",
        "correct": false,
        "feedback": "Chose \\(37 × 0.1\\). Multiplied \\(37\\) by \\(0.1\\) and moved the point two places left, as if × \\(0.1\\) were ÷ \\(100\\), but × \\(0.1\\) moves it one place: \\(37 × 0.1 = 3.7\\).",
        "misconceptionId": "G7-SHIFT10:w6-A"
      },
      {
        "text": "\\(3.7 ÷ 0.1\\)",
        "correct": false,
        "feedback": "Chose \\(3.7 ÷ 0.1\\). Divided \\(3.7\\) by \\(0.1\\) and moved the point one place left, as if ÷ \\(0.1\\) were ÷ \\(10\\), but ÷ \\(0.1\\) moves it right: \\(3.7 ÷ 0.1 = 37\\).",
        "misconceptionId": "G7-SHIFT10:w6-B"
      },
      {
        "text": "\\(3.7 × 0.1\\)",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(0.1\\) moves each digit one place right, so \\(3.7 × 0.1 = 0.37\\)."
      },
      {
        "text": "\\(3.7 × 0.01\\)",
        "correct": false,
        "feedback": "Chose \\(3.7 × 0.01\\). Multiplied \\(3.7\\) by \\(0.01\\) and moved the point one place left, but \\(0.01\\) needs two places: \\(3.7 × 0.01 = 0.037\\).",
        "misconceptionId": "G7-SHIFT10:w6-D"
      }
    ],
    "retryHint": "Work out each expression, then compare it with \\(0.37\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w6-A",
        "description": "Chose \\(37 × 0.1\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(37\\) by \\(0.1\\) and moved the point two places left, as if × \\(0.1\\) were ÷ \\(100\\), but × \\(0.1\\) moves it one place: \\(37 × 0.1 = 3.7\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-B",
        "description": "Chose \\(3.7 ÷ 0.1\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(3.7\\) by \\(0.1\\) and moved the point one place left, as if ÷ \\(0.1\\) were ÷ \\(10\\), but ÷ \\(0.1\\) moves it right: \\(3.7 ÷ 0.1 = 37\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-D",
        "description": "Chose \\(3.7 × 0.01\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(3.7\\) by \\(0.01\\) and moved the point one place left, but \\(0.01\\) needs two places: \\(3.7 × 0.01 = 0.037\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Work out \\(0.58 × 10\\).",
    "options": [
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). Multiplied by \\(100\\) instead of \\(10\\), moving the point two places right. Ten has one zero, so the point moves one place: \\(0.58 × 10 = 5.8\\).",
        "misconceptionId": "G7-SHIFT10:w7-A"
      },
      {
        "text": "\\(0.058\\)",
        "correct": false,
        "feedback": "Chose \\(0.058\\). Divided by \\(10\\) in place of multiplying, moving the point one place left. Multiplying makes the number bigger, so \\(0.58 × 10 = 5.8\\).",
        "misconceptionId": "G7-SHIFT10:w7-B"
      },
      {
        "text": "\\(5.08\\)",
        "correct": false,
        "feedback": "Chose \\(5.08\\). Wrote the digits \\(5\\) and \\(8\\) with a placeholder zero between them to show the shift. No placeholder is needed here: the \\(5\\) moves up to the ones place, \\(0.58 × 10 = 5.8\\).",
        "misconceptionId": "G7-DECPLACE:w7-C"
      },
      {
        "text": "\\(5.8\\)",
        "correct": true,
        "feedback": "Correct. \\(0.58 × 10\\) moves the point one place right, so \\(0.58 × 10 = 5.8\\)."
      }
    ],
    "retryHint": "Count the zeros in \\(10\\), then move every digit that many places to the left of the point.",
    "backward": "Multiplying and dividing by powers of \\(10\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w7-A",
        "description": "Chose \\(58\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied by \\(100\\) instead of \\(10\\), moving the point two places right.",
        "remediation": "Ten has one zero, so the point moves one place: \\(0.58 × 10 = 5.8\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w7-B",
        "description": "Chose \\(0.058\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided by \\(10\\) in place of multiplying, moving the point one place left.",
        "remediation": "Multiplying makes the number bigger, so \\(0.58 × 10 = 5.8\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:w7-C",
        "description": "Chose \\(5.08\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the digits \\(5\\) and \\(8\\) with a placeholder zero between them to show the shift.",
        "remediation": "No placeholder is needed here: the \\(5\\) moves up to the ones place, \\(0.58 × 10 = 5.8\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "What is \\(1.44 ÷ 8\\)?",
    "options": [
      {
        "text": "\\(0.18\\)",
        "correct": true,
        "feedback": "Correct. \\(144 ÷ 8 = 18\\), and \\(1.44\\) has two places, so \\(1.44 ÷ 8 = 0.18\\)."
      },
      {
        "text": "\\(1.8\\)",
        "correct": false,
        "feedback": "Chose \\(1.8\\). Divided \\(144\\) by \\(8 = 18\\) and set the point after the first digit, one place short of the two places that \\(1.44\\) needs.",
        "misconceptionId": "G7-SHIFT10:w8-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Divided \\(144\\) by \\(8 = 18\\) and ignored the point, as if \\(1.44\\) were a whole number.",
        "misconceptionId": "G7-DECPLACE:w8-C"
      },
      {
        "text": "\\(11.52\\)",
        "correct": false,
        "feedback": "Chose \\(11.52\\). Multiplied \\(1.44 × 8 = 11.52\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Share the digits \\(144\\) by \\(8\\), then decide how many places the answer needs.",
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:w8-B",
        "description": "Chose \\(1.8\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(144\\) by \\(8 = 18\\) and set the point after the first digit, one place short of the two places that \\(1.44\\) needs.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-DECPLACE:w8-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(144\\) by \\(8 = 18\\) and ignored the point, as if \\(1.44\\) were a whole number.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OPSWAP:w8-D",
        "description": "Chose \\(11.52\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(1.44 × 8 = 11.52\\) instead of dividing.",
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
    "clusterName": "Place value and powers of ten",
    "question": "What is the value of the \\(6\\) in \\(25.063\\)?",
    "options": [
      {
        "text": "\\(6\\) tenths",
        "correct": false,
        "feedback": "Chose \\(6\\) tenths. Called the first non-zero digit after the point the tenths digit, skipping the \\(0\\). The \\(0\\) is the tenths digit, so the \\(6\\) is in the next place and is worth \\(6 × 0.01 = 0.06\\).",
        "misconceptionId": "G7-DECPLACE:d1-A"
      },
      {
        "text": "\\(6\\) hundredths",
        "correct": true,
        "feedback": "Correct. After the point the places run tenths \\(0\\), hundredths \\(6\\), thousandths \\(3\\), so the \\(6\\) is worth \\(6 × 0.01 = 0.06\\), that is \\(6\\) hundredths."
      },
      {
        "text": "\\(6\\) ones",
        "correct": false,
        "feedback": "Chose \\(6\\) ones. Read the \\(6\\) at its face value, ignoring which place it sits in. The \\(6\\) is two places to the right of the point, so it is worth \\(6 × 0.01 = 0.06\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(6\\) hundreds",
        "correct": false,
        "feedback": "Chose \\(6\\) hundreds. Mixed up hundredths with hundreds, naming a place on the wrong side of the point. Two places to the right of the point is hundredths, so the \\(6\\) is worth \\(6 × 0.01 = 0.06\\).",
        "misconceptionId": "G7-DECPLACE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d1-A",
        "description": "Chose \\(6\\) tenths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Called the first non-zero digit after the point the tenths digit, skipping the \\(0\\).",
        "remediation": "The \\(0\\) is the tenths digit, so the \\(6\\) is in the next place and is worth \\(6 × 0.01 = 0.06\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose \\(6\\) ones",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(6\\) at its face value, ignoring which place it sits in.",
        "remediation": "The \\(6\\) is two places to the right of the point, so it is worth \\(6 × 0.01 = 0.06\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d1-D",
        "description": "Chose \\(6\\) hundreds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Mixed up hundredths with hundreds, naming a place on the wrong side of the point.",
        "remediation": "Two places to the right of the point is hundredths, so the \\(6\\) is worth \\(6 × 0.01 = 0.06\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Work out \\(9.45 ÷ 5\\).",
    "options": [
      {
        "text": "\\(18.9\\)",
        "correct": false,
        "feedback": "Chose \\(18.9\\). Divided \\(945\\) by \\(5 = 189\\) and set the point after two digits, one place too far right; \\(5 × 18.9 = 94.5\\), not \\(9.45\\).",
        "misconceptionId": "G7-SHIFT10:d2-A"
      },
      {
        "text": "\\(1.01\\)",
        "correct": false,
        "feedback": "Chose \\(1.01\\). Divided each digit by \\(5\\) separately and kept only the whole number part of each, giving \\(1\\), \\(0\\) and \\(1\\), so the remainders were thrown away.",
        "misconceptionId": "G7-DECROUND:d2-B"
      },
      {
        "text": "\\(1.45\\)",
        "correct": false,
        "feedback": "Chose \\(1.45\\). Divided only the whole part, keeping \\(1\\) from \\(9 ÷ 5\\), and copied the \\(0.45\\) undivided: \\(1 + 0.45 = 1.45\\). The \\(0.45\\) must be divided by \\(5\\) as well.",
        "misconceptionId": "G7-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(1.89\\)",
        "correct": true,
        "feedback": "Correct. \\(945 ÷ 5 = 189\\), and \\(9.45\\) has two places, so \\(9.45 ÷ 5 = 1.89\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d2-A",
        "description": "Chose \\(18.9\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(945\\) by \\(5 = 189\\) and set the point after two digits, one place too far right; \\(5 × 18.9 = 94.5\\), not \\(9.45\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-DECROUND:d2-B",
        "description": "Chose \\(1.01\\)",
        "rootCause": "Rounded to the Wrong Whole Number — Divided each digit by \\(5\\) separately and kept only the whole number part of each, giving \\(1\\), \\(0\\) and \\(1\\), so the remainders were thrown away.",
        "remediation": "Look only at the tenths digit: 5 or more rounds up, less than 5 keeps the whole number. Round once, straight to the whole number."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d2-C",
        "description": "Chose \\(1.45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the whole part, keeping \\(1\\) from \\(9 ÷ 5\\), and copied the \\(0.45\\) undivided: \\(1 + 0.45 = 1.45\\).",
        "remediation": "The \\(0.45\\) must be divided by \\(5\\) as well."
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
        "text": "\\(0.8 &lt; 0.795\\)",
        "correct": false,
        "feedback": "Chose \\(0.8 &lt; 0.795\\). Compared \\(795\\) with \\(8\\) as whole numbers and took the longer numeral as the larger, so \\(0.795\\) looked bigger. Written with the same places \\(0.8 = 0.800\\), and \\(800 &gt; 795\\), so \\(0.8\\) is greater.",
        "misconceptionId": "G7-DECCOMPARE:d3-A"
      },
      {
        "text": "\\(0.8 = 0.795\\)",
        "correct": false,
        "feedback": "Chose \\(0.8 = 0.795\\). Rounded \\(0.795\\) to one decimal place, \\(0.8\\), and then called the two numbers equal. They differ: \\(0.8 = 0.800\\) is greater than \\(0.795\\).",
        "misconceptionId": "G7-ROUND:d3-B"
      },
      {
        "text": "\\(0.8 &gt; 0.795\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(0.8\\) as \\(0.800\\) puts both on thousandths, and \\(800 &gt; 795\\), so \\(0.8 &gt; 0.795\\)."
      },
      {
        "text": "\\(0.8 ≤ 0.795\\)",
        "correct": false,
        "feedback": "Chose \\(0.8 ≤ 0.795\\). Swapped the meaning of \\(≤\\) and \\(≥\\), reading \\(≤\\) as \"is at least\". Here \\(0.800 &gt; 0.795\\), so the first number is the greater and \\(≤\\) is false.",
        "misconceptionId": "G7-COMPARE:d3-D"
      }
    ],
    "backward": "Comparing and ordering positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d3-A",
        "description": "Chose \\(0.8 &lt; 0.795\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(795\\) with \\(8\\) as whole numbers and took the longer numeral as the larger, so \\(0.795\\) looked bigger.",
        "remediation": "Written with the same places \\(0.8 = 0.800\\), and \\(800 &gt; 795\\), so \\(0.8\\) is greater."
      },
      {
        "misconceptionId": "G7-ROUND:d3-B",
        "description": "Chose \\(0.8 = 0.795\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.795\\) to one decimal place, \\(0.8\\), and then called the two numbers equal.",
        "remediation": "They differ: \\(0.8 = 0.800\\) is greater than \\(0.795\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-D",
        "description": "Chose \\(0.8 ≤ 0.795\\)",
        "rootCause": "Values Not Actually Compared — Swapped the meaning of \\(≤\\) and \\(≥\\), reading \\(≤\\) as \"is at least\".",
        "remediation": "Here \\(0.800 &gt; 0.795\\), so the first number is the greater and \\(≤\\) is false."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Calculate \\(0.84 + 6.7\\).",
    "options": [
      {
        "text": "\\(7.54\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(6.7\\) as \\(6.70\\), \\(0.84 + 6.70 = 7.54\\)."
      },
      {
        "text": "\\(1.51\\)",
        "correct": false,
        "feedback": "Chose \\(1.51\\). Lined the digits up on the right instead of at the point, adding \\(84 + 67 = 151\\) and putting the point two places in. With \\(6.7\\) written as \\(6.70\\), \\(0.84 + 6.70 = 7.54\\).",
        "misconceptionId": "G7-SHIFT10:d4-B"
      },
      {
        "text": "\\(6.91\\)",
        "correct": false,
        "feedback": "Chose \\(6.91\\). Read \\(6.7\\) as \\(6.07\\), with the \\(7\\) in the hundredths place, then added \\(0.84 + 6.07 = 6.91\\). The \\(7\\) is \\(7\\) tenths, so \\(0.84 + 6.70 = 7.54\\).",
        "misconceptionId": "G7-DECPLACE:d4-C"
      },
      {
        "text": "\\(6.54\\)",
        "correct": false,
        "feedback": "Chose \\(6.54\\). Added the tenths \\(8 + 7 = 15\\), wrote \\(5\\) and did not carry the \\(1\\) into the ones. With the carry, \\(0 + 6 + 1 = 7\\) ones, so \\(0.84 + 6.70 = 7.54\\).",
        "misconceptionId": "G7-CARRY:d4-D"
      }
    ],
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d4-B",
        "description": "Chose \\(1.51\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Lined the digits up on the right instead of at the point, adding \\(84 + 67 = 151\\) and putting the point two places in.",
        "remediation": "With \\(6.7\\) written as \\(6.70\\), \\(0.84 + 6.70 = 7.54\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d4-C",
        "description": "Chose \\(6.91\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(6.7\\) as \\(6.07\\), with the \\(7\\) in the hundredths place, then added \\(0.84 + 6.07 = 6.91\\).",
        "remediation": "The \\(7\\) is \\(7\\) tenths, so \\(0.84 + 6.70 = 7.54\\)."
      },
      {
        "misconceptionId": "G7-CARRY:d4-D",
        "description": "Chose \\(6.54\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths \\(8 + 7 = 15\\), wrote \\(5\\) and did not carry the \\(1\\) into the ones.",
        "remediation": "With the carry, \\(0 + 6 + 1 = 7\\) ones, so \\(0.84 + 6.70 = 7.54\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Work out \\(6.3 × 7\\).",
    "options": [
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). Multiplied the digits \\(63 × 7 = 441\\) and left out the decimal point. \\(6.3\\) has one decimal place, so \\(441\\) tenths is \\(44.1\\).",
        "misconceptionId": "G7-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(42.3\\)",
        "correct": false,
        "feedback": "Chose \\(42.3\\). Multiplied only the whole part, \\(6 × 7 = 42\\), and added the \\(0.3\\) without multiplying it. The \\(0.3\\) also needs × \\(7\\): \\(0.3 × 7 = 2.1\\), and \\(42 + 2.1 = 44.1\\).",
        "misconceptionId": "G7-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(42.21\\)",
        "correct": false,
        "feedback": "Chose \\(42.21\\). Split \\(6.3\\) into \\(6\\) and \\(0.3\\), then wrote \\(0.3 × 7\\) as \\(0.21\\) instead of \\(2.1\\), so \\(42 + 0.21 = 42.21\\). The partial product is \\(2.1\\), and \\(42 + 2.1 = 44.1\\).",
        "misconceptionId": "G7-WRONGOP:d5-C"
      },
      {
        "text": "\\(44.1\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\) and \\(0.3 × 7 = 2.1\\), so \\(42 + 2.1 = 44.1\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d5-A",
        "description": "Chose \\(441\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the digits \\(63 × 7 = 441\\) and left out the decimal point.",
        "remediation": "\\(6.3\\) has one decimal place, so \\(441\\) tenths is \\(44.1\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d5-B",
        "description": "Chose \\(42.3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part, \\(6 × 7 = 42\\), and added the \\(0.3\\) without multiplying it.",
        "remediation": "The \\(0.3\\) also needs × \\(7\\): \\(0.3 × 7 = 2.1\\), and \\(42 + 2.1 = 44.1\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d5-C",
        "description": "Chose \\(42.21\\)",
        "rootCause": "Wrong Operation Substituted — Split \\(6.3\\) into \\(6\\) and \\(0.3\\), then wrote \\(0.3 × 7\\) as \\(0.21\\) instead of \\(2.1\\), so \\(42 + 0.21 = 42.21\\).",
        "remediation": "The partial product is \\(2.1\\), and \\(42 + 2.1 = 44.1\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find \\(7.46 × 0.1\\), correct to \\(1\\) \\(d\\).\\(p\\).",
    "options": [
      {
        "text": "\\(74.6\\)",
        "correct": false,
        "feedback": "Chose \\(74.6\\). Multiplied \\(7.46\\) by \\(10\\) instead of \\(0.1\\), so the point moved right; × \\(0.1\\) moves it left: \\(7.46 × 0.1 = 0.746\\).",
        "misconceptionId": "G7-DECPLACE:d6-A"
      },
      {
        "text": "\\(0.7\\)",
        "correct": true,
        "feedback": "Correct. \\(7.46 × 0.1 = 0.746\\); the hundredths digit \\(4\\) is below \\(5\\), so it is \\(0.7\\) to \\(1\\) \\(d\\).\\(p\\)."
      },
      {
        "text": "\\(0.1\\)",
        "correct": false,
        "feedback": "Chose \\(0.1\\). Moved the point two places left, \\(0.0746\\), and rounded that to \\(1\\) \\(d\\).\\(p\\).; × \\(0.1\\) moves it one place, so \\(7.46 × 0.1 = 0.746\\).",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "\\(0.8\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\). Rounded \\(0.746\\) to \\(0.75\\) first and then \\(0.75\\) to \\(0.8\\), rounding twice; only the hundredths digit \\(4\\) decides, so \\(0.746\\) is \\(0.7\\) to \\(1\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-ROUND:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d6-A",
        "description": "Chose \\(74.6\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied \\(7.46\\) by \\(10\\) instead of \\(0.1\\), so the point moved right; × \\(0.1\\) moves it left: \\(7.46 × 0.1 = 0.746\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose \\(0.1\\)",
        "rootCause": "Rounding or Significant Figures Error — Moved the point two places left, \\(0.0746\\), and rounded that to \\(1\\) \\(d\\).\\(p\\).; × \\(0.1\\) moves it one place, so \\(7.46 × 0.1 = 0.746\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d6-D",
        "description": "Chose \\(0.8\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.746\\) to \\(0.75\\) first and then \\(0.75\\) to \\(0.8\\), rounding twice; only the hundredths digit \\(4\\) decides, so \\(0.746\\) is \\(0.7\\) to \\(1\\) \\(d\\).\\(p\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Work out \\(0.006 × 1000\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(1000\\) has three zeros, so the point moves three places right: \\(0.006 × 1000 = 6\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Shifted the point four places, counting the four digits of \\(1000\\) instead of its three zeros. Only the zeros count, so \\(0.006 × 1000 = 6\\).",
        "misconceptionId": "G7-DECPLACE:d7-B"
      },
      {
        "text": "\\(0.06\\)",
        "correct": false,
        "feedback": "Chose \\(0.06\\). Shifted the point one place right, as for × \\(10\\). Three zeros in \\(1000\\) mean three places, so \\(0.006 × 1000 = 6\\).",
        "misconceptionId": "G7-SHIFT10:d7-C"
      },
      {
        "text": "\\(0.006\\)",
        "correct": false,
        "feedback": "Chose \\(0.006\\). Multiplied by \\(1\\) in place of \\(1000\\), treating the zeros as nothing. Multiplying by \\(1000\\) makes the number bigger: \\(0.006 × 1000 = 6\\).",
        "misconceptionId": "G7-COMPARE:d7-D"
      }
    ],
    "backward": "Multiplying and dividing by powers of \\(10\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d7-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Shifted the point four places, counting the four digits of \\(1000\\) instead of its three zeros.",
        "remediation": "Only the zeros count, so \\(0.006 × 1000 = 6\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d7-C",
        "description": "Chose \\(0.06\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Shifted the point one place right, as for × \\(10\\).",
        "remediation": "Three zeros in \\(1000\\) mean three places, so \\(0.006 × 1000 = 6\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d7-D",
        "description": "Chose \\(0.006\\)",
        "rootCause": "Values Not Actually Compared — Multiplied by \\(1\\) in place of \\(1000\\), treating the zeros as nothing.",
        "remediation": "Multiplying by \\(1000\\) makes the number bigger: \\(0.006 × 1000 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Calculate \\(6.24 ÷ 6\\).",
    "options": [
      {
        "text": "\\(1.4\\)",
        "correct": false,
        "feedback": "Chose \\(1.4\\). Divided \\(6\\) by \\(6 = 1\\) and \\(24\\) by \\(6 = 4\\), then wrote the \\(4\\) as the tenths digit, losing the zero tenths. Six does not go into \\(2\\), so a \\(0\\) is needed.",
        "misconceptionId": "G7-DECPLACE:d8-A"
      },
      {
        "text": "\\(10.4\\)",
        "correct": false,
        "feedback": "Chose \\(10.4\\). Divided \\(624\\) by \\(6 = 104\\) and set the point one place too far right; \\(6 × 10.4 = 62.4\\), not \\(6.24\\).",
        "misconceptionId": "G7-SHIFT10:d8-B"
      },
      {
        "text": "\\(1.04\\)",
        "correct": true,
        "feedback": "Correct. \\(624 ÷ 6 = 104\\), and \\(6.24\\) has two places, so \\(6.24 ÷ 6 = 1.04\\)."
      },
      {
        "text": "\\(1.24\\)",
        "correct": false,
        "feedback": "Chose \\(1.24\\). Divided only the whole part, \\(6 ÷ 6 = 1\\), and copied the \\(0.24\\) undivided: \\(1 + 0.24 = 1.24\\). The \\(0.24\\) must be divided by \\(6\\) as well.",
        "misconceptionId": "G7-INCOMPLETE:d8-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d8-A",
        "description": "Chose \\(1.4\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(6\\) by \\(6 = 1\\) and \\(24\\) by \\(6 = 4\\), then wrote the \\(4\\) as the tenths digit, losing the zero tenths.",
        "remediation": "Six does not go into \\(2\\), so a \\(0\\) is needed."
      },
      {
        "misconceptionId": "G7-SHIFT10:d8-B",
        "description": "Chose \\(10.4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(624\\) by \\(6 = 104\\) and set the point one place too far right; \\(6 × 10.4 = 62.4\\), not \\(6.24\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-D",
        "description": "Chose \\(1.24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the whole part, \\(6 ÷ 6 = 1\\), and copied the \\(0.24\\) undivided: \\(1 + 0.24 = 1.24\\).",
        "remediation": "The \\(0.24\\) must be divided by \\(6\\) as well."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(14.738\\) to \\(2\\) decimal places.",
    "options": [
      {
        "text": "\\(14.73\\)",
        "correct": false,
        "feedback": "Chose \\(14.73\\). Cut off the \\(8\\) without looking at it, keeping \\(14.73\\). The \\(8\\) is \\(5\\) or more, so the \\(3\\) in the hundredths goes up to \\(4\\), giving \\(14.74\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(14.7\\)",
        "correct": false,
        "feedback": "Chose \\(14.7\\). Rounded to one decimal place, \\(14.7\\), instead of two. Two places keep the hundredths digit, and the \\(8\\) after it rounds that \\(3\\) up: \\(14.74\\).",
        "misconceptionId": "G7-ROUND:d9-B"
      },
      {
        "text": "\\(14.74\\)",
        "correct": true,
        "feedback": "Correct. The digit after the hundredths is \\(8\\), which is \\(5\\) or more, so \\(14.73\\) rounds up to \\(14.74\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Rounded to \\(2\\) significant figures, giving \\(15\\), instead of \\(2\\) decimal places. Two decimal places keep \\(14.73\\) before rounding, and the \\(8\\) makes it \\(14.74\\).",
        "misconceptionId": "G7-ROUND:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d9-A",
        "description": "Chose \\(14.73\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off the \\(8\\) without looking at it, keeping \\(14.73\\).",
        "remediation": "The \\(8\\) is \\(5\\) or more, so the \\(3\\) in the hundredths goes up to \\(4\\), giving \\(14.74\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d9-B",
        "description": "Chose \\(14.7\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to one decimal place, \\(14.7\\), instead of two.",
        "remediation": "Two places keep the hundredths digit, and the \\(8\\) after it rounds that \\(3\\) up: \\(14.74\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d9-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to \\(2\\) significant figures, giving \\(15\\), instead of \\(2\\) decimal places.",
        "remediation": "Two decimal places keep \\(14.73\\) before rounding, and the \\(8\\) makes it \\(14.74\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Find \\(100 − 0.37\\).",
    "options": [
      {
        "text": "\\(0.63\\)",
        "correct": false,
        "feedback": "Chose \\(0.63\\). Lined the digits up on the right instead of at the point, taking \\(100 − 37 = 63\\) and putting the point two places in. With \\(100\\) written as \\(100.00\\), \\(100.00 − 0.37 = 99.63\\).",
        "misconceptionId": "G7-SHIFT10:d10-A"
      },
      {
        "text": "\\(99.62\\)",
        "correct": false,
        "feedback": "Chose \\(99.62\\). Subtracted from \\(99.99\\) instead of \\(100.00\\), \\(99.99 − 0.37 = 99.62\\), and did not add back the last \\(0.01\\). So \\(100.00 − 0.37 = 99.63\\).",
        "misconceptionId": "G7-WRONGOP:d10-B"
      },
      {
        "text": "\\(99.37\\)",
        "correct": false,
        "feedback": "Chose \\(99.37\\). Took \\(1\\) off the \\(100\\) to make \\(99\\) and kept \\(0.37\\) as the decimal part. The decimal part should be \\(1 − 0.37 = 0.63\\), so \\(99 + 0.63 = 99.63\\).",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(99.63\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(100\\) as \\(100.00\\), \\(100.00 − 0.37 = 99.63\\)."
      }
    ],
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d10-A",
        "description": "Chose \\(0.63\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Lined the digits up on the right instead of at the point, taking \\(100 − 37 = 63\\) and putting the point two places in.",
        "remediation": "With \\(100\\) written as \\(100.00\\), \\(100.00 − 0.37 = 99.63\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-B",
        "description": "Chose \\(99.62\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted from \\(99.99\\) instead of \\(100.00\\), \\(99.99 − 0.37 = 99.62\\), and did not add back the last \\(0.01\\).",
        "remediation": "So \\(100.00 − 0.37 = 99.63\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(99.37\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(1\\) off the \\(100\\) to make \\(99\\) and kept \\(0.37\\) as the decimal part.",
        "remediation": "The decimal part should be \\(1 − 0.37 = 0.63\\), so \\(99 + 0.63 = 99.63\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Work out \\(0.6 × 0.9\\).",
    "options": [
      {
        "text": "\\(5.4\\)",
        "correct": false,
        "feedback": "Chose \\(5.4\\). Multiplied \\(6 × 9 = 54\\) and pointed off one place, the places of just one factor. Both factors have a place, so the point goes \\(1 + 1 = 2\\) places in: \\(0.54\\).",
        "misconceptionId": "G7-RATIO:d11-A"
      },
      {
        "text": "\\(0.54\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 9 = 54\\), and \\(1 + 1 = 2\\) decimal places, so \\(0.6 × 0.9 = 0.54\\)."
      },
      {
        "text": "\\(0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\). Subtracted \\(0.9 − 0.6 = 0.3\\) instead of multiplying the factors. Multiplying \\(6 × 9 = 54\\) with \\(1 + 1 = 2\\) places gives \\(0.54\\).",
        "misconceptionId": "G7-SHIFT10:d11-C"
      },
      {
        "text": "\\(0.15\\)",
        "correct": false,
        "feedback": "Chose \\(0.15\\). Added the digits \\(6 + 9 = 15\\) instead of multiplying them, then pointed off two places. The digits multiply, \\(6 × 9 = 54\\), so the product is \\(0.54\\).",
        "misconceptionId": "G7-SHIFT10:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers decimal × decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d11-A",
        "description": "Chose \\(5.4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(6 × 9 = 54\\) and pointed off one place, the places of just one factor.",
        "remediation": "Both factors have a place, so the point goes \\(1 + 1 = 2\\) places in: \\(0.54\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-C",
        "description": "Chose \\(0.3\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Subtracted \\(0.9 − 0.6 = 0.3\\) instead of multiplying the factors.",
        "remediation": "Multiplying \\(6 × 9 = 54\\) with \\(1 + 1 = 2\\) places gives \\(0.54\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-D",
        "description": "Chose \\(0.15\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the digits \\(6 + 9 = 15\\) instead of multiplying them, then pointed off two places.",
        "remediation": "The digits multiply, \\(6 × 9 = 54\\), so the product is \\(0.54\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which whole numbers from \\(1\\) to \\(9\\) are below \\(0.7\\) after × \\(0.1\\)?",
    "options": [
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\)",
        "correct": true,
        "feedback": "Correct. Each whole number × \\(0.1\\) gives \\(0.1\\), \\(0.2\\), \\(0.3\\), \\(0.4\\), \\(0.5\\) and \\(0.6\\) for \\(1\\) to \\(6\\), all below \\(0.7\\), while \\(7 × 0.1 = 0.7\\) is not below it."
      },
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\). Included \\(7\\) because \\(7 × 0.1 = 0.7\\) reaches the limit, but below \\(0.7\\) excludes \\(0.7\\) itself, so \\(7\\) is not on the list.",
        "misconceptionId": "G7-OTHER:d12-B"
      },
      {
        "text": "\\(8\\); \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(8\\); \\(9\\). Listed the numbers whose product is above \\(0.7\\) instead of below, reversing the inequality: \\(8 × 0.1 = 0.8\\) and \\(9 × 0.1 = 0.9\\) are above.",
        "misconceptionId": "G7-WRONGOP:d12-C"
      },
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\). Read × \\(0.1\\) as putting a zero after the point and kept the digit, so every number looked tiny; but \\(8 × 0.1 = 0.8\\) is above \\(0.7\\).",
        "misconceptionId": "G7-DECPLACE:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d12-B",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Included \\(7\\) because \\(7 × 0.1 = 0.7\\) reaches the limit, but below \\(0.7\\) excludes \\(0.7\\) itself, so \\(7\\) is not on the list.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGOP:d12-C",
        "description": "Chose \\(8\\); \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Listed the numbers whose product is above \\(0.7\\) instead of below, reversing the inequality: \\(8 × 0.1 = 0.8\\) and \\(9 × 0.1 = 0.9\\) are above.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-DECPLACE:d12-D",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read × \\(0.1\\) as putting a zero after the point and kept the digit, so every number looked tiny; but \\(8 × 0.1 = 0.8\\) is above \\(0.7\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "Write \\(3 + 0.07 + 0.008\\) as one decimal.",
    "options": [
      {
        "text": "\\(3.78\\)",
        "correct": false,
        "feedback": "Chose \\(3.78\\). Joined the digits \\(3\\), \\(7\\) and \\(8\\) after the point with no placeholder zeros. \\(0.07\\) and \\(0.008\\) need a \\(0\\) in the tenths place, so \\(3 + 0.07 + 0.008 = 3.078\\).",
        "misconceptionId": "G7-DECPLACE:d13-A"
      },
      {
        "text": "\\(3.087\\)",
        "correct": false,
        "feedback": "Chose \\(3.087\\). Swapped the places of the two small parts, writing the \\(8\\) in hundredths and the \\(7\\) in thousandths. That gives \\(3 + 0.08 + 0.007 = 3.087\\), but \\(0.07\\) is \\(7\\) hundredths and \\(0.008\\) is \\(8\\) thousandths, so the total is \\(3.078\\).",
        "misconceptionId": "G7-DECPLACE:d13-B"
      },
      {
        "text": "\\(3.708\\)",
        "correct": false,
        "feedback": "Chose \\(3.708\\). Read \\(0.07\\) as \\(0.7\\), putting the \\(7\\) in the tenths place. \\(3 + 0.7 + 0.008 = 3.708\\) would need \\(0.7\\), but \\(0.07\\) is \\(7\\) hundredths, so the total is \\(3.078\\).",
        "misconceptionId": "G7-DECPLACE:d13-C"
      },
      {
        "text": "\\(3.078\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 0.07 + 0.008 = 3.078\\): the \\(7\\) is in hundredths and the \\(8\\) in thousandths, with a \\(0\\) in the tenths place."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d13-A",
        "description": "Chose \\(3.78\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Joined the digits \\(3\\), \\(7\\) and \\(8\\) after the point with no placeholder zeros.",
        "remediation": "\\(0.07\\) and \\(0.008\\) need a \\(0\\) in the tenths place, so \\(3 + 0.07 + 0.008 = 3.078\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d13-B",
        "description": "Chose \\(3.087\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Swapped the places of the two small parts, writing the \\(8\\) in hundredths and the \\(7\\) in thousandths.",
        "remediation": "That gives \\(3 + 0.08 + 0.007 = 3.087\\), but \\(0.07\\) is \\(7\\) hundredths and \\(0.008\\) is \\(8\\) thousandths, so the total is \\(3.078\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d13-C",
        "description": "Chose \\(3.708\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(0.07\\) as \\(0.7\\), putting the \\(7\\) in the tenths place.",
        "remediation": "\\(3 + 0.7 + 0.008 = 3.708\\) would need \\(0.7\\), but \\(0.07\\) is \\(7\\) hundredths, so the total is \\(3.078\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Evaluate \\(3.15 ÷ 5\\).",
    "options": [
      {
        "text": "\\(6.3\\)",
        "correct": false,
        "feedback": "Chose \\(6.3\\). Divided \\(315\\) by \\(5 = 63\\) and set the point one place too far right; \\(5 × 6.3 = 31.5\\), not \\(3.15\\).",
        "misconceptionId": "G7-SHIFT10:d14-A"
      },
      {
        "text": "\\(0.63\\)",
        "correct": true,
        "feedback": "Correct. \\(315 ÷ 5 = 63\\), and \\(3.15\\) has two places, so \\(3.15 ÷ 5 = 0.63\\)."
      },
      {
        "text": "\\(0.61\\)",
        "correct": false,
        "feedback": "Chose \\(0.61\\). Divided \\(31\\) by \\(5\\), kept \\(6\\) and discarded the remainder \\(1\\), so the next step was only \\(5 ÷ 5 = 1\\), which gives \\(0.61\\) instead of carrying \\(15 ÷ 5 = 3\\).",
        "misconceptionId": "G7-CARRY:d14-C"
      },
      {
        "text": "\\(0.75\\)",
        "correct": false,
        "feedback": "Chose \\(0.75\\). Divided only the whole part, \\(3 ÷ 5 = 0.6\\), and added the \\(0.15\\) undivided: \\(0.6 + 0.15 = 0.75\\). The \\(0.15\\) must be divided by \\(5\\) as well.",
        "misconceptionId": "G7-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d14-A",
        "description": "Chose \\(6.3\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(315\\) by \\(5 = 63\\) and set the point one place too far right; \\(5 × 6.3 = 31.5\\), not \\(3.15\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-CARRY:d14-C",
        "description": "Chose \\(0.61\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Divided \\(31\\) by \\(5\\), kept \\(6\\) and discarded the remainder \\(1\\), so the next step was only \\(5 ÷ 5 = 1\\), which gives \\(0.61\\) instead of carrying \\(15 ÷ 5 = 3\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-D",
        "description": "Chose \\(0.75\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the whole part, \\(3 ÷ 5 = 0.6\\), and added the \\(0.15\\) undivided: \\(0.6 + 0.15 = 0.75\\).",
        "remediation": "The \\(0.15\\) must be divided by \\(5\\) as well."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number lies between \\(0.36\\) and \\(0.37\\)?",
    "options": [
      {
        "text": "\\(0.365\\)",
        "correct": true,
        "feedback": "Correct. Written on thousandths, \\(0.36 = 0.360\\) and \\(0.37 = 0.370\\), and \\(0.365\\) sits between \\(0.360\\) and \\(0.370\\)."
      },
      {
        "text": "\\(0.375\\)",
        "correct": false,
        "feedback": "Chose \\(0.375\\). Put the extra \\(5\\) after the upper end \\(0.37\\) instead of after \\(0.36\\), so \\(0.375\\) is above \\(0.37\\). Between needs \\(0.36\\) followed by a digit, such as \\(0.365\\).",
        "misconceptionId": "G7-WRONGOP:d15-B"
      },
      {
        "text": "\\(0.37\\)",
        "correct": false,
        "feedback": "Chose \\(0.37\\). Handed back the upper end of the range, as if between allowed the ends. The number must be greater than \\(0.36\\) and less than \\(0.37\\).",
        "misconceptionId": "G7-WORKBACK:d15-C"
      },
      {
        "text": "\\(0.356\\)",
        "correct": false,
        "feedback": "Chose \\(0.356\\). Took the midpoint \\(36.5\\) of \\(36\\) and \\(37\\) and wrote its digits as \\(0.356\\), swapping the \\(5\\) and the \\(6\\). \\(0.356\\) is below \\(0.36\\), so it is not between.",
        "misconceptionId": "G7-OTHER:d15-D"
      }
    ],
    "backward": "Comparing and ordering positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d15-B",
        "description": "Chose \\(0.375\\)",
        "rootCause": "Wrong Operation Substituted — Put the extra \\(5\\) after the upper end \\(0.37\\) instead of after \\(0.36\\), so \\(0.375\\) is above \\(0.37\\).",
        "remediation": "Between needs \\(0.36\\) followed by a digit, such as \\(0.365\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:d15-C",
        "description": "Chose \\(0.37\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Handed back the upper end of the range, as if between allowed the ends.",
        "remediation": "The number must be greater than \\(0.36\\) and less than \\(0.37\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d15-D",
        "description": "Chose \\(0.356\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the midpoint \\(36.5\\) of \\(36\\) and \\(37\\) and wrote its digits as \\(0.356\\), swapping the \\(5\\) and the \\(6\\).",
        "remediation": "\\(0.356\\) is below \\(0.36\\), so it is not between."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "What is \\(15.2 − 6.74\\)?",
    "options": [
      {
        "text": "\\(11.54\\)",
        "correct": false,
        "feedback": "Chose \\(11.54\\). Took the smaller digit from the larger in every column, \\(7 − 2 = 5\\) in the tenths and \\(6 − 5 = 1\\) in the ones, instead of borrowing. Borrowing properly gives \\(15.20 − 6.74 = 8.46\\).",
        "misconceptionId": "G7-BORROW:d16-A"
      },
      {
        "text": "\\(8.56\\)",
        "correct": false,
        "feedback": "Chose \\(8.56\\). Borrowed in the hundredths, \\(10 − 4 = 6\\), but did not reduce the \\(2\\) tenths to \\(1\\), so took \\(12 − 7 = 5\\) in the tenths. After the borrow the tenths digit is \\(1\\), and \\(11 − 7 = 4\\), so \\(15.20 − 6.74 = 8.46\\).",
        "misconceptionId": "G7-BORROW:d16-B"
      },
      {
        "text": "\\(8.46\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(15.2\\) as \\(15.20\\), \\(15.20 − 6.74 = 8.46\\)."
      },
      {
        "text": "\\(8.28\\)",
        "correct": false,
        "feedback": "Chose \\(8.28\\). Read \\(15.2\\) as \\(15.02\\), with the \\(2\\) in the hundredths place, so \\(15.02 − 6.74 = 8.28\\). The \\(2\\) is \\(2\\) tenths, so \\(15.20 − 6.74 = 8.46\\).",
        "misconceptionId": "G7-DECPLACE:d16-D"
      }
    ],
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:d16-A",
        "description": "Chose \\(11.54\\)",
        "rootCause": "Borrowing Error in Subtraction — Took the smaller digit from the larger in every column, \\(7 − 2 = 5\\) in the tenths and \\(6 − 5 = 1\\) in the ones, instead of borrowing.",
        "remediation": "Borrowing properly gives \\(15.20 − 6.74 = 8.46\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d16-B",
        "description": "Chose \\(8.56\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed in the hundredths, \\(10 − 4 = 6\\), but did not reduce the \\(2\\) tenths to \\(1\\), so took \\(12 − 7 = 5\\) in the tenths.",
        "remediation": "After the borrow the tenths digit is \\(1\\), and \\(11 − 7 = 4\\), so \\(15.20 − 6.74 = 8.46\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d16-D",
        "description": "Chose \\(8.28\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(15.2\\) as \\(15.02\\), with the \\(2\\) in the hundredths place, so \\(15.02 − 6.74 = 8.28\\).",
        "remediation": "The \\(2\\) is \\(2\\) tenths, so \\(15.20 − 6.74 = 8.46\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Which is smaller than \\(8.4\\)?",
    "options": [
      {
        "text": "\\(8.4 × 1.07\\)",
        "correct": false,
        "feedback": "Chose \\(8.4 × 1.07\\). Read \\(1.07\\) as a number below \\(1\\) because of the \\(0\\) after the point. But \\(1.07\\) is more than \\(1\\) (\\(1\\) and \\(7\\) hundredths), so \\(8.4 × 1.07\\) is more than \\(8.4\\).",
        "misconceptionId": "G7-DECPLACE:d17-A"
      },
      {
        "text": "\\(8.4 × 1.7\\)",
        "correct": false,
        "feedback": "Chose \\(8.4 × 1.7\\). Applied \"a bigger divisor gives a smaller answer\" to a multiplication, treating the larger factor \\(1.7\\) as the one that shrinks. A factor above \\(1\\) makes \\(8.4\\) larger: \\(8.4 × 1.7 = 14.28\\).",
        "misconceptionId": "G7-RATIO:d17-B"
      },
      {
        "text": "\\(8.4 × 1\\)",
        "correct": false,
        "feedback": "Chose \\(8.4 × 1\\). Took multiplying by \\(1\\) as making a number smaller. Multiplying by \\(1\\) leaves the number as it was, \\(8.4 × 1 = 8.4\\), which is equal, not smaller.",
        "misconceptionId": "G7-COMPARE:d17-C"
      },
      {
        "text": "\\(8.4 × 0.7\\)",
        "correct": true,
        "feedback": "Correct. \\(0.7\\) is less than \\(1\\), so \\(8.4 × 0.7 = 5.88\\) is smaller than \\(8.4\\); the other factors are \\(1\\) or more."
      }
    ],
    "backward": "No Stage 7 source covers comparing a product with its factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d17-A",
        "description": "Chose \\(8.4 × 1.07\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(1.07\\) as a number below \\(1\\) because of the \\(0\\) after the point.",
        "remediation": "But \\(1.07\\) is more than \\(1\\) (\\(1\\) and \\(7\\) hundredths), so \\(8.4 × 1.07\\) is more than \\(8.4\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d17-B",
        "description": "Chose \\(8.4 × 1.7\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Applied \"a bigger divisor gives a smaller answer\" to a multiplication, treating the larger factor \\(1.7\\) as the one that shrinks.",
        "remediation": "A factor above \\(1\\) makes \\(8.4\\) larger: \\(8.4 × 1.7 = 14.28\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d17-C",
        "description": "Chose \\(8.4 × 1\\)",
        "rootCause": "Values Not Actually Compared — Took multiplying by \\(1\\) as making a number smaller.",
        "remediation": "Multiplying by \\(1\\) leaves the number as it was, \\(8.4 × 1 = 8.4\\), which is equal, not smaller."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: \\(0.4 × 0.1 &gt; 0.04\\). Correct it if false.",
    "options": [
      {
        "text": "True, because \\(0.4 × 0.1\\) is \\(4\\)",
        "correct": false,
        "feedback": "Chose True, because \\(0.4 × 0.1\\) is \\(4\\). Multiplied \\(0.4\\) by \\(10\\) instead of \\(0.1\\), getting \\(4\\), which is above \\(0.04\\); but \\(0.4 × 0.1 = 0.04\\).",
        "misconceptionId": "G7-WRONGOP:d18-A"
      },
      {
        "text": "False, because it is less than \\(0.04\\)",
        "correct": false,
        "feedback": "Chose False, because it is less than \\(0.04\\). Moved the point two places, giving \\(0.004\\), which is below \\(0.04\\); × \\(0.1\\) moves one place, so \\(0.4 × 0.1 = 0.04\\), equal and not less.",
        "misconceptionId": "G7-SHIFT10:d18-B"
      },
      {
        "text": "False, because it equals \\(0.04\\)",
        "correct": true,
        "feedback": "Correct. \\(0.4 × 0.1 = 0.04\\), which equals \\(0.04\\) and is not greater, so the claim is false and the corrected statement is \\(0.4 × 0.1 = 0.04\\)."
      },
      {
        "text": "True, because \\(0.4\\) is greater than \\(0.04\\)",
        "correct": false,
        "feedback": "Chose True, because \\(0.4\\) is greater than \\(0.04\\). Compared \\(0.4\\) with \\(0.04\\) and skipped the × \\(0.1\\); the product is \\(0.4 × 0.1 = 0.04\\), which equals \\(0.04\\) and so is not greater.",
        "misconceptionId": "G7-COMPARE:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d18-A",
        "description": "Chose True, because \\(0.4 × 0.1\\) is \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(0.4\\) by \\(10\\) instead of \\(0.1\\), getting \\(4\\), which is above \\(0.04\\); but \\(0.4 × 0.1 = 0.04\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SHIFT10:d18-B",
        "description": "Chose False, because it is less than \\(0.04\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places, giving \\(0.004\\), which is below \\(0.04\\); × \\(0.1\\) moves one place, so \\(0.4 × 0.1 = 0.04\\), equal and not less.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-COMPARE:d18-D",
        "description": "Chose True, because \\(0.4\\) is greater than \\(0.04\\)",
        "rootCause": "Values Not Actually Compared — Compared \\(0.4\\) with \\(0.04\\) and skipped the × \\(0.1\\); the product is \\(0.4 × 0.1 = 0.04\\), which equals \\(0.04\\) and so is not greater.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "How many grams are in \\(0.46\\) kg?",
    "options": [
      {
        "text": "\\(46\\) g",
        "correct": false,
        "feedback": "Chose \\(46\\) g. Multiplied \\(0.46\\) by \\(100\\), using \\(100\\) g in a kilogram. A kilogram holds \\(1000\\) g, so \\(0.46 × 1000 = 460\\) g.",
        "misconceptionId": "G7-UNITCONV:d19-A"
      },
      {
        "text": "\\(460\\) g",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg = \\(1000\\) g, so \\(0.46 × 1000 = 460\\) g."
      },
      {
        "text": "\\(406\\) g",
        "correct": false,
        "feedback": "Chose \\(406\\) g. Moved the point three places but put the placeholder zero between the \\(4\\) and the \\(6\\). The \\(4\\) and \\(6\\) stay together and the zero goes after them, so \\(0.46 × 1000 = 460\\) g.",
        "misconceptionId": "G7-SHIFT10:d19-C"
      },
      {
        "text": "\\(0.46\\) g",
        "correct": false,
        "feedback": "Chose \\(0.46\\) g. Kept the number \\(0.46\\) and changed only the unit label to grams. Changing kilograms to grams changes the number too: \\(0.46 × 1000 = 460\\) g.",
        "misconceptionId": "G7-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Multiplying and dividing by powers of \\(10\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:d19-A",
        "description": "Chose \\(46\\) g",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(0.46\\) by \\(100\\), using \\(100\\) g in a kilogram.",
        "remediation": "A kilogram holds \\(1000\\) g, so \\(0.46 × 1000 = 460\\) g."
      },
      {
        "misconceptionId": "G7-SHIFT10:d19-C",
        "description": "Chose \\(406\\) g",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point three places but put the placeholder zero between the \\(4\\) and the \\(6\\).",
        "remediation": "The \\(4\\) and \\(6\\) stay together and the zero goes after them, so \\(0.46 × 1000 = 460\\) g."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-D",
        "description": "Chose \\(0.46\\) g",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept the number \\(0.46\\) and changed only the unit label to grams.",
        "remediation": "Changing kilograms to grams changes the number too: \\(0.46 × 1000 = 460\\) g."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Which is \\(9.12 ÷ 24\\)?",
    "options": [
      {
        "text": "\\(0.38\\)",
        "correct": true,
        "feedback": "Correct. \\(912 ÷ 24 = 38\\), and \\(9.12\\) has two places, so \\(9.12 ÷ 24 = 0.38\\); check \\(24 × 0.38 = 9.12\\)."
      },
      {
        "text": "\\(1.14\\)",
        "correct": false,
        "feedback": "Chose \\(1.14\\). Divided \\(9.12\\) by \\(2 = 4.56\\) and then \\(4.56\\) by \\(4 = 1.14\\), treating \\(24\\) as the two numbers \\(2\\) and \\(4\\) instead of one divisor.",
        "misconceptionId": "G7-WRONGOP:d20-B"
      },
      {
        "text": "\\(3.8\\)",
        "correct": false,
        "feedback": "Chose \\(3.8\\). Divided \\(9.12\\) by \\(2.4 = 3.8\\), reading the divisor \\(24\\) as \\(2.4\\), so the answer is ten times too big.",
        "misconceptionId": "G7-WRONGOP:d20-C"
      },
      {
        "text": "\\(4.56\\)",
        "correct": false,
        "feedback": "Chose \\(4.56\\). Divided \\(9.12\\) by \\(2 = 4.56\\), using only the tens digit of \\(24\\) as the divisor and ignoring the \\(4\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d20-B",
        "description": "Chose \\(1.14\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(9.12\\) by \\(2 = 4.56\\) and then \\(4.56\\) by \\(4 = 1.14\\), treating \\(24\\) as the two numbers \\(2\\) and \\(4\\) instead of one divisor.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d20-C",
        "description": "Chose \\(3.8\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(9.12\\) by \\(2.4 = 3.8\\), reading the divisor \\(24\\) as \\(2.4\\), so the answer is ten times too big.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose \\(4.56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(9.12\\) by \\(2 = 4.56\\), using only the tens digit of \\(24\\) as the divisor and ignoring the \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Order smallest to largest: \\(0.6\\); \\(0.065\\); \\(0.66\\); \\(0.606\\).",
    "options": [
      {
        "text": "\\(0.6\\); \\(0.065\\); \\(0.66\\); \\(0.606\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\); \\(0.065\\); \\(0.66\\); \\(0.606\\). Ignored the point and the zeros after it and ordered \\(6\\), \\(65\\), \\(66\\) and \\(606\\) as whole numbers. As decimals \\(0.065\\) is only \\(65\\) thousandths, below \\(0.6 = 0.600\\).",
        "misconceptionId": "G7-DECCOMPARE:d21-A"
      },
      {
        "text": "\\(0.66\\); \\(0.606\\); \\(0.6\\); \\(0.065\\)",
        "correct": false,
        "feedback": "Chose \\(0.66\\); \\(0.606\\); \\(0.6\\); \\(0.065\\). Ordered the numbers correctly but largest first, so the list runs the wrong way. Smallest first starts with \\(0.065\\).",
        "misconceptionId": "G7-OTHER:d21-B"
      },
      {
        "text": "\\(0.065\\); \\(0.6\\); \\(0.606\\); \\(0.66\\)",
        "correct": true,
        "feedback": "Correct. Written as thousandths the numbers are \\(600\\), \\(65\\), \\(660\\) and \\(606\\), which run \\(65\\), \\(600\\), \\(606\\), \\(660\\)."
      },
      {
        "text": "\\(0.6\\); \\(0.66\\); \\(0.065\\); \\(0.606\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\); \\(0.66\\); \\(0.065\\); \\(0.606\\). Sorted by the number of decimal places, fewest first, and used size only to split ties. Size comes first: \\(0.065\\) is below \\(0.6\\), so it leads.",
        "misconceptionId": "G7-ROUND:d21-D"
      }
    ],
    "backward": "Comparing and ordering positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d21-A",
        "description": "Chose \\(0.6\\); \\(0.065\\); \\(0.66\\); \\(0.606\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ignored the point and the zeros after it and ordered \\(6\\), \\(65\\), \\(66\\) and \\(606\\) as whole numbers.",
        "remediation": "As decimals \\(0.065\\) is only \\(65\\) thousandths, below \\(0.6 = 0.600\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d21-B",
        "description": "Chose \\(0.66\\); \\(0.606\\); \\(0.6\\); \\(0.065\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Ordered the numbers correctly but largest first, so the list runs the wrong way.",
        "remediation": "Smallest first starts with \\(0.065\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d21-D",
        "description": "Chose \\(0.6\\); \\(0.66\\); \\(0.065\\); \\(0.606\\)",
        "rootCause": "Rounding or Significant Figures Error — Sorted by the number of decimal places, fewest first, and used size only to split ties.",
        "remediation": "Size comes first: \\(0.065\\) is below \\(0.6\\), so it leads."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Find \\(9.3 − 4.678\\).",
    "options": [
      {
        "text": "\\(4.352\\)",
        "correct": false,
        "feedback": "Chose \\(4.352\\). Read \\(9.3\\) as \\(9.03\\), with the \\(3\\) in the hundredths place, so \\(9.03 − 4.678 = 4.352\\). The \\(3\\) is \\(3\\) tenths, so \\(9.300 − 4.678 = 4.622\\).",
        "misconceptionId": "G7-DECPLACE:d22-A"
      },
      {
        "text": "\\(4.632\\)",
        "correct": false,
        "feedback": "Chose \\(4.632\\). Borrowed \\(10 − 8 = 2\\) in the thousandths but left the hundredths at \\(0\\) instead of making it \\(9\\), so took \\(10 − 7 = 3\\) there. With the hundredths at \\(9\\), \\(9 − 7 = 2\\), and \\(9.300 − 4.678 = 4.622\\).",
        "misconceptionId": "G7-BORROW:d22-B"
      },
      {
        "text": "\\(5.378\\)",
        "correct": false,
        "feedback": "Chose \\(5.378\\). Took the smaller digit from the larger in every column, \\(8 − 0 = 8\\), \\(7 − 0 = 7\\), \\(6 − 3 = 3\\) and \\(9 − 4 = 5\\), instead of borrowing. Borrowing properly gives \\(9.300 − 4.678 = 4.622\\).",
        "misconceptionId": "G7-BORROW:d22-C"
      },
      {
        "text": "\\(4.622\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(9.3\\) as \\(9.300\\), \\(9.300 − 4.678 = 4.622\\)."
      }
    ],
    "backward": "Adding and subtracting positive decimals, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d22-A",
        "description": "Chose \\(4.352\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(9.3\\) as \\(9.03\\), with the \\(3\\) in the hundredths place, so \\(9.03 − 4.678 = 4.352\\).",
        "remediation": "The \\(3\\) is \\(3\\) tenths, so \\(9.300 − 4.678 = 4.622\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d22-B",
        "description": "Chose \\(4.632\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed \\(10 − 8 = 2\\) in the thousandths but left the hundredths at \\(0\\) instead of making it \\(9\\), so took \\(10 − 7 = 3\\) there.",
        "remediation": "With the hundredths at \\(9\\), \\(9 − 7 = 2\\), and \\(9.300 − 4.678 = 4.622\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d22-C",
        "description": "Chose \\(5.378\\)",
        "rootCause": "Borrowing Error in Subtraction — Took the smaller digit from the larger in every column, \\(8 − 0 = 8\\), \\(7 − 0 = 7\\), \\(6 − 3 = 3\\) and \\(9 − 4 = 5\\), instead of borrowing.",
        "remediation": "Borrowing properly gives \\(9.300 − 4.678 = 4.622\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "Work out \\(0.267 × 3\\).",
    "options": [
      {
        "text": "\\(0.801\\)",
        "correct": true,
        "feedback": "Correct. \\(267 × 3 = 801\\), and \\(0.267\\) has three decimal places, so the product is \\(0.801\\)."
      },
      {
        "text": "\\(8.01\\)",
        "correct": false,
        "feedback": "Chose \\(8.01\\). Multiplied \\(267 × 3 = 801\\) and pointed off two places instead of three. \\(0.267\\) has three decimal places, so \\(801\\) becomes \\(0.801\\).",
        "misconceptionId": "G7-SHIFT10:d23-B"
      },
      {
        "text": "\\(0.78\\)",
        "correct": false,
        "feedback": "Chose \\(0.78\\). Ignored the thousandths digit \\(7\\) and multiplied \\(0.26 × 3 = 0.78\\). The \\(7\\) thousandths also count: \\(0.007 × 3 = 0.021\\), and \\(0.78 + 0.021 = 0.801\\).",
        "misconceptionId": "G7-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(3.267\\)",
        "correct": false,
        "feedback": "Chose \\(3.267\\). Added \\(0.267 + 3 = 3.267\\) instead of multiplying. Multiplying \\(267 × 3 = 801\\) with three places gives \\(0.801\\).",
        "misconceptionId": "G7-SHIFT10:d23-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d23-B",
        "description": "Chose \\(8.01\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(267 × 3 = 801\\) and pointed off two places instead of three.",
        "remediation": "\\(0.267\\) has three decimal places, so \\(801\\) becomes \\(0.801\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-C",
        "description": "Chose \\(0.78\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the thousandths digit \\(7\\) and multiplied \\(0.26 × 3 = 0.78\\).",
        "remediation": "The \\(7\\) thousandths also count: \\(0.007 × 3 = 0.021\\), and \\(0.78 + 0.021 = 0.801\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d23-D",
        "description": "Chose \\(3.267\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(0.267 + 3 = 3.267\\) instead of multiplying.",
        "remediation": "Multiplying \\(267 × 3 = 801\\) with three places gives \\(0.801\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is above \\(0.4\\) and, after × \\(10\\), rounds to \\(4\\) (nearest whole)?",
    "options": [
      {
        "text": "\\(0.36\\)",
        "correct": false,
        "feedback": "Chose \\(0.36\\). Multiplied \\(0.36 × 10 = 3.6\\), rounded to \\(4\\) and stopped; it passes the rounding clue, but \\(0.36\\) is below \\(0.4\\), not above.",
        "misconceptionId": "G7-ROUND:d24-A"
      },
      {
        "text": "\\(0.43\\)",
        "correct": true,
        "feedback": "Correct. \\(0.43 × 10 = 4.3\\), which rounds to \\(4\\), and \\(0.43\\) is above \\(0.4\\); each other number breaks one clue."
      },
      {
        "text": "\\(0.45\\)",
        "correct": false,
        "feedback": "Chose \\(0.45\\). Rounded the halfway \\(4.5\\) down to \\(4\\); halfway rounds up, so \\(0.45 × 10 = 4.5\\) rounds to \\(5\\), not \\(4\\).",
        "misconceptionId": "G7-ROUND:d24-C"
      },
      {
        "text": "\\(0.40\\)",
        "correct": false,
        "feedback": "Chose \\(0.40\\). Took \\(0.40\\) as greater than \\(0.4\\) because it has more digits; the two are equal, so \\(0.40\\) is not above \\(0.4\\).",
        "misconceptionId": "G7-DECCOMPARE:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d24-A",
        "description": "Chose \\(0.36\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(0.36 × 10 = 3.6\\), rounded to \\(4\\) and stopped; it passes the rounding clue, but \\(0.36\\) is below \\(0.4\\), not above.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d24-C",
        "description": "Chose \\(0.45\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway \\(4.5\\) down to \\(4\\); halfway rounds up, so \\(0.45 × 10 = 4.5\\) rounds to \\(5\\), not \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d24-D",
        "description": "Chose \\(0.40\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Took \\(0.40\\) as greater than \\(0.4\\) because it has more digits; the two are equal, so \\(0.40\\) is not above \\(0.4\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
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
    "question": "How many paise are in ₹\\(3.45\\)?",
    "options": [
      {
        "text": "\\(300\\) paise",
        "correct": false,
        "feedback": "Chose \\(300\\) paise. Converted only the whole rupees, \\(3 × 100 = 300\\), and dropped the \\(0.45\\). The \\(0.45\\) is worth \\(45\\) paise more, so \\(3.45 × 100 = 345\\) paise.",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(34.5\\) paise",
        "correct": false,
        "feedback": "Chose \\(34.5\\) paise. Multiplied ₹\\(3.45\\) by \\(10\\), moving the point only one place. A rupee is \\(100\\) paise, so the point moves two places: \\(3.45 × 100 = 345\\) paise.",
        "misconceptionId": "G7-SHIFT10:r1-B"
      },
      {
        "text": "\\(45\\) paise",
        "correct": false,
        "feedback": "Chose \\(45\\) paise. Converted only the part after the point, \\(0.45 × 100 = 45\\), and dropped the ₹\\(3\\). The \\(3\\) rupees count too, so \\(3.45 × 100 = 345\\) paise.",
        "misconceptionId": "G7-DECPLACE:r1-C"
      },
      {
        "text": "\\(345\\) paise",
        "correct": true,
        "feedback": "Correct. One rupee is \\(100\\) paise, so \\(3.45 × 100 = 345\\) paise."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a mass to a smaller unit by a power of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose \\(300\\) paise",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted only the whole rupees, \\(3 × 100 = 300\\), and dropped the \\(0.45\\).",
        "remediation": "The \\(0.45\\) is worth \\(45\\) paise more, so \\(3.45 × 100 = 345\\) paise."
      },
      {
        "misconceptionId": "G7-SHIFT10:r1-B",
        "description": "Chose \\(34.5\\) paise",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied ₹\\(3.45\\) by \\(10\\), moving the point only one place.",
        "remediation": "A rupee is \\(100\\) paise, so the point moves two places: \\(3.45 × 100 = 345\\) paise."
      },
      {
        "misconceptionId": "G7-DECPLACE:r1-C",
        "description": "Chose \\(45\\) paise",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Converted only the part after the point, \\(0.45 × 100 = 45\\), and dropped the ₹\\(3\\).",
        "remediation": "The \\(3\\) rupees count too, so \\(3.45 × 100 = 345\\) paise."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "\\(6.72 ÷ 16\\) = ?",
    "options": [
      {
        "text": "\\(4.2\\)",
        "correct": false,
        "feedback": "Chose \\(4.2\\). Divided \\(6.72\\) by \\(1.6 = 4.2\\), reading the divisor \\(16\\) as \\(1.6\\), so the answer is ten times too big.",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "\\(0.42\\)",
        "correct": true,
        "feedback": "Correct. \\(672 ÷ 16 = 42\\), and \\(6.72\\) has two places, so \\(6.72 ÷ 16 = 0.42\\). (bw: earlier in this chapter the same skill was used for a decimal divided by a two digit whole number)"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Divided \\(672\\) by \\(16 = 42\\) and ignored the point, as if \\(6.72\\) were a whole number.",
        "misconceptionId": "G7-DECPLACE:r2-C"
      },
      {
        "text": "\\(107.52\\)",
        "correct": false,
        "feedback": "Chose \\(107.52\\). Multiplied \\(6.72 × 16 = 107.52\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:r2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose \\(4.2\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(6.72\\) by \\(1.6 = 4.2\\), reading the divisor \\(16\\) as \\(1.6\\), so the answer is ten times too big.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-DECPLACE:r2-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(672\\) by \\(16 = 42\\) and ignored the point, as if \\(6.72\\) were a whole number.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-D",
        "description": "Chose \\(107.52\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(6.72 × 16 = 107.52\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Write in order, largest first: \\(0.405\\); \\(0.45\\); \\(0.57\\); \\(0.054\\).",
    "options": [
      {
        "text": "\\(0.57\\); \\(0.45\\); \\(0.405\\); \\(0.054\\)",
        "correct": true,
        "feedback": "Correct. As thousandths the numbers are \\(570\\), \\(450\\), \\(405\\) and \\(54\\), which run from largest to smallest in that order."
      },
      {
        "text": "\\(0.57\\); \\(0.405\\); \\(0.45\\); \\(0.054\\)",
        "correct": false,
        "feedback": "Chose \\(0.57\\); \\(0.405\\); \\(0.45\\); \\(0.054\\). Ordered by the tenths digit alone and left the two numbers with \\(4\\) tenths in the order printed. The hundredths decide it: \\(0.45 = 0.450\\), which is greater than \\(0.405\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-B"
      },
      {
        "text": "\\(0.57\\); \\(0.054\\); \\(0.45\\); \\(0.405\\)",
        "correct": false,
        "feedback": "Chose \\(0.57\\); \\(0.054\\); \\(0.45\\); \\(0.405\\). Dropped the zero after the point and read \\(0.054\\) as \\(0.54\\), which sits just under \\(0.57\\). The zero makes \\(0.054\\) only \\(54\\) thousandths, the smallest here.",
        "misconceptionId": "G7-DECCOMPARE:r3-C"
      },
      {
        "text": "\\(0.054\\); \\(0.405\\); \\(0.45\\); \\(0.57\\)",
        "correct": false,
        "feedback": "Chose \\(0.054\\); \\(0.405\\); \\(0.45\\); \\(0.57\\). Ordered the numbers correctly but smallest first, when largest first was asked. The largest, \\(0.57\\), must lead.",
        "misconceptionId": "G7-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering positive decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r3-B",
        "description": "Chose \\(0.57\\); \\(0.405\\); \\(0.45\\); \\(0.054\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered by the tenths digit alone and left the two numbers with \\(4\\) tenths in the order printed.",
        "remediation": "The hundredths decide it: \\(0.45 = 0.450\\), which is greater than \\(0.405\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-C",
        "description": "Chose \\(0.57\\); \\(0.054\\); \\(0.45\\); \\(0.405\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero after the point and read \\(0.054\\) as \\(0.54\\), which sits just under \\(0.57\\).",
        "remediation": "The zero makes \\(0.054\\) only \\(54\\) thousandths, the smallest here."
      },
      {
        "misconceptionId": "G7-OTHER:r3-D",
        "description": "Chose \\(0.054\\); \\(0.405\\); \\(0.45\\); \\(0.57\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Ordered the numbers correctly but smallest first, when largest first was asked.",
        "remediation": "The largest, \\(0.57\\), must lead."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Evaluate \\(6.345 − 2.9\\).",
    "options": [
      {
        "text": "\\(6.316\\)",
        "correct": false,
        "feedback": "Chose \\(6.316\\). Lined the digits up on the right instead of at the point, so \\(2.9\\) was treated as \\(0.029\\) and \\(6.345 − 0.029 = 6.316\\). With \\(2.9\\) written as \\(2.900\\), \\(6.345 − 2.900 = 3.445\\).",
        "misconceptionId": "G7-DECPLACE:r4-A"
      },
      {
        "text": "\\(4.555\\)",
        "correct": false,
        "feedback": "Chose \\(4.555\\). Took the whole parts, \\(6 − 2 = 4\\), then the decimal parts the smaller from the larger, \\(0.9 − 0.345 = 0.555\\), and added to get \\(4.555\\). The \\(0.9\\) is taken from \\(6.345\\), which needs a borrow: \\(6.345 − 2.900 = 3.445\\).",
        "misconceptionId": "G7-COMPARE:r4-B"
      },
      {
        "text": "\\(3.445\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(2.9\\) as \\(2.900\\), \\(6.345 − 2.900 = 3.445\\)."
      },
      {
        "text": "\\(4.255\\)",
        "correct": false,
        "feedback": "Chose \\(4.255\\). Read \\(2.9\\) as \\(2.09\\), with the \\(9\\) in the hundredths place, so \\(6.345 − 2.09 = 4.255\\). The \\(9\\) is \\(9\\) tenths, so \\(6.345 − 2.900 = 3.445\\).",
        "misconceptionId": "G7-DECPLACE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting positive decimals with unlike places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:r4-A",
        "description": "Chose \\(6.316\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up on the right instead of at the point, so \\(2.9\\) was treated as \\(0.029\\) and \\(6.345 − 0.029 = 6.316\\).",
        "remediation": "With \\(2.9\\) written as \\(2.900\\), \\(6.345 − 2.900 = 3.445\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r4-B",
        "description": "Chose \\(4.555\\)",
        "rootCause": "Values Not Actually Compared — Took the whole parts, \\(6 − 2 = 4\\), then the decimal parts the smaller from the larger, \\(0.9 − 0.345 = 0.555\\), and added to get \\(4.555\\).",
        "remediation": "The \\(0.9\\) is taken from \\(6.345\\), which needs a borrow: \\(6.345 − 2.900 = 3.445\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:r4-D",
        "description": "Chose \\(4.255\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(2.9\\) as \\(2.09\\), with the \\(9\\) in the hundredths place, so \\(6.345 − 2.09 = 4.255\\).",
        "remediation": "The \\(9\\) is \\(9\\) tenths, so \\(6.345 − 2.900 = 3.445\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "What is \\(6 × 0.138\\)?",
    "options": [
      {
        "text": "\\(0.788\\)",
        "correct": false,
        "feedback": "Chose \\(0.788\\). Multiplied column by column and left out the \\(4\\) carried from \\(8 × 6 = 48\\) into the tens, so the tens column gave \\(18\\) instead of \\(22\\). With the carry, \\(138 × 6 = 828\\), giving \\(0.828\\).",
        "misconceptionId": "G7-CARRY:r5-A"
      },
      {
        "text": "\\(0.828\\)",
        "correct": true,
        "feedback": "Correct. \\(138 × 6 = 828\\), and \\(0.138\\) has three decimal places, so the product is \\(0.828\\)."
      },
      {
        "text": "\\(1.26\\)",
        "correct": false,
        "feedback": "Chose \\(1.26\\). Split \\(0.138\\) into \\(0.1\\), \\(0.03\\) and \\(0.008\\) and wrote \\(0.008 × 6 = 0.048\\) as \\(0.48\\), so \\(0.6 + 0.18 + 0.48 = 1.26\\). The last part is \\(0.048\\), and \\(0.6 + 0.18 + 0.048 = 0.828\\).",
        "misconceptionId": "G7-OTHER:r5-C"
      },
      {
        "text": "\\(8.28\\)",
        "correct": false,
        "feedback": "Chose \\(8.28\\). Multiplied \\(138 × 6 = 828\\) and pointed off two places instead of three. \\(0.138\\) has three decimal places, so \\(828\\) becomes \\(0.828\\).",
        "misconceptionId": "G7-SHIFT10:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a three-place decimal by a whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CARRY:r5-A",
        "description": "Chose \\(0.788\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied column by column and left out the \\(4\\) carried from \\(8 × 6 = 48\\) into the tens, so the tens column gave \\(18\\) instead of \\(22\\).",
        "remediation": "With the carry, \\(138 × 6 = 828\\), giving \\(0.828\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r5-C",
        "description": "Chose \\(1.26\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Split \\(0.138\\) into \\(0.1\\), \\(0.03\\) and \\(0.008\\) and wrote \\(0.008 × 6 = 0.048\\) as \\(0.48\\), so \\(0.6 + 0.18 + 0.48 = 1.26\\).",
        "remediation": "The last part is \\(0.048\\), and \\(0.6 + 0.18 + 0.048 = 0.828\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r5-D",
        "description": "Chose \\(8.28\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(138 × 6 = 828\\) and pointed off two places instead of three.",
        "remediation": "\\(0.138\\) has three decimal places, so \\(828\\) becomes \\(0.828\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is below \\(0.3\\) and, after × \\(100\\), rounds to \\(30\\) (nearest ten)?",
    "options": [
      {
        "text": "\\(0.32\\)",
        "correct": false,
        "feedback": "Chose \\(0.32\\). Multiplied \\(0.32 × 100 = 32\\) and rounded to \\(30\\), checking only the rounding clue; but \\(0.32\\) is above \\(0.3\\), not below.",
        "misconceptionId": "G7-ROUND:r6-A"
      },
      {
        "text": "\\(0.30\\)",
        "correct": false,
        "feedback": "Chose \\(0.30\\). Judged \\(0.30\\) smaller than \\(0.3\\), treating the two as different numbers; \\(0.30\\) equals \\(0.3\\), so it is not below \\(0.3\\).",
        "misconceptionId": "G7-COMPARE:r6-B"
      },
      {
        "text": "\\(0.24\\)",
        "correct": false,
        "feedback": "Chose \\(0.24\\). Rounded \\(24\\) up to \\(30\\), as if every number goes to the next ten above; \\(24\\) is closer to \\(20\\), so \\(0.24 × 100 = 24\\) rounds to \\(20\\).",
        "misconceptionId": "G7-ROUND:r6-C"
      },
      {
        "text": "\\(0.27\\)",
        "correct": true,
        "feedback": "Correct. \\(0.27 × 100 = 27\\), which rounds to \\(30\\) (nearest ten), and \\(0.27\\) is below \\(0.3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the number that meets a rounding clue and a comparison clue after a scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r6-A",
        "description": "Chose \\(0.32\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(0.32 × 100 = 32\\) and rounded to \\(30\\), checking only the rounding clue; but \\(0.32\\) is above \\(0.3\\), not below.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COMPARE:r6-B",
        "description": "Chose \\(0.30\\)",
        "rootCause": "Values Not Actually Compared — Judged \\(0.30\\) smaller than \\(0.3\\), treating the two as different numbers; \\(0.30\\) equals \\(0.3\\), so it is not below \\(0.3\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-ROUND:r6-C",
        "description": "Chose \\(0.24\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(24\\) up to \\(30\\), as if every number goes to the next ten above; \\(24\\) is closer to \\(20\\), so \\(0.24 × 100 = 24\\) rounds to \\(20\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and powers of ten",
    "question": "In \\(4.075\\), the digit \\(7\\) has what value?",
    "options": [
      {
        "text": "\\(7\\) ones",
        "correct": false,
        "feedback": "Chose \\(7\\) ones. Read the \\(7\\) at its face value, ignoring which place it sits in. The \\(7\\) is in the second place after the point, so it is worth \\(7 × 0.01 = 0.07\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(7\\) thousandths",
        "correct": false,
        "feedback": "Chose \\(7\\) thousandths. Named the place of the last digit, \\(5\\), as the place of every digit after the point. The \\(7\\) is second after the point, not last, so it is worth \\(7 × 0.01 = 0.07\\).",
        "misconceptionId": "G7-DECCOMPARE:r7-B"
      },
      {
        "text": "\\(7\\) hundredths",
        "correct": true,
        "feedback": "Correct. After the point the places run tenths \\(0\\), hundredths \\(7\\), thousandths \\(5\\), so the \\(7\\) is worth \\(7 × 0.01 = 0.07\\), that is \\(7\\) hundredths."
      },
      {
        "text": "\\(7\\) tens",
        "correct": false,
        "feedback": "Chose \\(7\\) tens. Counted two places to the left of the point to mirror the two places on its right. The \\(7\\) is on the right of the point, in hundredths, and is worth \\(7 × 0.01 = 0.07\\).",
        "misconceptionId": "G7-SHIFT10:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the place and value of a digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r7-A",
        "description": "Chose \\(7\\) ones",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(7\\) at its face value, ignoring which place it sits in.",
        "remediation": "The \\(7\\) is in the second place after the point, so it is worth \\(7 × 0.01 = 0.07\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r7-B",
        "description": "Chose \\(7\\) thousandths",
        "rootCause": "Decimals Compared as Whole Numbers — Named the place of the last digit, \\(5\\), as the place of every digit after the point.",
        "remediation": "The \\(7\\) is second after the point, not last, so it is worth \\(7 × 0.01 = 0.07\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r7-D",
        "description": "Chose \\(7\\) tens",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Counted two places to the left of the point to mirror the two places on its right.",
        "remediation": "The \\(7\\) is on the right of the point, in hundredths, and is worth \\(7 × 0.01 = 0.07\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing decimals",
    "question": "Choose the value of \\(7.48 ÷ 4\\).",
    "options": [
      {
        "text": "\\(1.87\\)",
        "correct": true,
        "feedback": "Correct. \\(748 ÷ 4 = 187\\), and \\(7.48\\) has two places, so \\(7.48 ÷ 4 = 1.87\\); check \\(4 × 1.87 = 7.48\\)."
      },
      {
        "text": "\\(1.12\\)",
        "correct": false,
        "feedback": "Chose \\(1.12\\). Divided the digits on each side of the point separately, keeping \\(1\\) from \\(7 ÷ 4\\) and writing \\(48 ÷ 4 = 12\\) as the two decimal places, which gives \\(1.12\\).",
        "misconceptionId": "G7-ROUND:r8-B"
      },
      {
        "text": "\\(3.48\\)",
        "correct": false,
        "feedback": "Chose \\(3.48\\). Subtracted \\(7.48 − 4 = 3.48\\) instead of dividing.",
        "misconceptionId": "G7-OPSWAP:r8-C"
      },
      {
        "text": "\\(18.7\\)",
        "correct": false,
        "feedback": "Chose \\(18.7\\). Divided \\(748\\) by \\(4 = 187\\) and set the point after two digits, one place too far right, ten times too big.",
        "misconceptionId": "G7-SHIFT10:r8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r8-B",
        "description": "Chose \\(1.12\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the digits on each side of the point separately, keeping \\(1\\) from \\(7 ÷ 4\\) and writing \\(48 ÷ 4 = 12\\) as the two decimal places, which gives \\(1.12\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-OPSWAP:r8-C",
        "description": "Chose \\(3.48\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7.48 − 4 = 3.48\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SHIFT10:r8-D",
        "description": "Chose \\(18.7\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(748\\) by \\(4 = 187\\) and set the point after two digits, one place too far right, ten times too big.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which comparison is correct?",
    "options": [
      {
        "text": "\\(0.52 &gt; 0.6\\)",
        "correct": false,
        "feedback": "Chose \\(0.52 &gt; 0.6\\). Compared \\(52\\) with \\(6\\) as whole numbers and took the longer numeral as larger. As hundredths \\(0.6 = 0.60\\), and \\(60 &gt; 52\\), so \\(0.6\\) is greater.",
        "misconceptionId": "G7-DECCOMPARE:r9-A"
      },
      {
        "text": "\\(0.09 &gt; 0.1\\)",
        "correct": false,
        "feedback": "Chose \\(0.09 &gt; 0.1\\). Compared the digits \\(9\\) and \\(1\\) and ignored that the \\(9\\) is in the hundredths place. As hundredths \\(0.1 = 0.10\\), and \\(10 &gt; 9\\), so \\(0.1\\) is greater.",
        "misconceptionId": "G7-DECCOMPARE:r9-B"
      },
      {
        "text": "\\(0.7 &gt; 0.68\\)",
        "correct": true,
        "feedback": "Correct. As hundredths \\(0.7 = 0.70\\), and \\(70 &gt; 68\\), so \\(0.7 &gt; 0.68\\)."
      },
      {
        "text": "\\(0.30\\) ≠ \\(0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.30\\) ≠ \\(0.3\\). Treated the extra zero as making a different number. A zero at the end of a decimal changes no value, so \\(0.30 = 0.3\\).",
        "misconceptionId": "G7-DECPLACE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing positive decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r9-A",
        "description": "Chose \\(0.52 &gt; 0.6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(52\\) with \\(6\\) as whole numbers and took the longer numeral as larger.",
        "remediation": "As hundredths \\(0.6 = 0.60\\), and \\(60 &gt; 52\\), so \\(0.6\\) is greater."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r9-B",
        "description": "Chose \\(0.09 &gt; 0.1\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the digits \\(9\\) and \\(1\\) and ignored that the \\(9\\) is in the hundredths place.",
        "remediation": "As hundredths \\(0.1 = 0.10\\), and \\(10 &gt; 9\\), so \\(0.1\\) is greater."
      },
      {
        "misconceptionId": "G7-DECPLACE:r9-D",
        "description": "Chose \\(0.30\\) ≠ \\(0.3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated the extra zero as making a different number.",
        "remediation": "A zero at the end of a decimal changes no value, so \\(0.30 = 0.3\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Adding, subtracting and simplifying",
    "question": "Find \\(5.07 + 18.4\\).",
    "options": [
      {
        "text": "\\(6.91\\)",
        "correct": false,
        "feedback": "Chose \\(6.91\\). Lined the digits up on the right instead of at the point, adding \\(507 + 184 = 691\\) and putting the point two places in. With \\(18.4\\) written as \\(18.40\\), \\(5.07 + 18.40 = 23.47\\).",
        "misconceptionId": "G7-SHIFT10:r10-A"
      },
      {
        "text": "\\(23.47\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(18.4\\) as \\(18.40\\), \\(5.07 + 18.40 = 23.47\\)."
      },
      {
        "text": "\\(23.11\\)",
        "correct": false,
        "feedback": "Chose \\(23.11\\). Added the whole parts, \\(5 + 18 = 23\\), and the decimal digits as whole numbers, \\(7 + 4 = 11\\), then joined them with a point. The \\(7\\) is \\(7\\) hundredths and the \\(4\\) is \\(4\\) tenths, so \\(0.07 + 0.40 = 0.47\\) and the total is \\(23.47\\).",
        "misconceptionId": "G7-DECCOMPARE:r10-C"
      },
      {
        "text": "\\(24.1\\)",
        "correct": false,
        "feedback": "Chose \\(24.1\\). Dropped the zero from \\(5.07\\) and added \\(5.7 + 18.4 = 24.1\\). The zero holds the tenths place, so \\(5.07\\) is \\(5\\) and \\(7\\) hundredths: \\(5.07 + 18.40 = 23.47\\).",
        "misconceptionId": "G7-DECCOMPARE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding positive decimals with unlike places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r10-A",
        "description": "Chose \\(6.91\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Lined the digits up on the right instead of at the point, adding \\(507 + 184 = 691\\) and putting the point two places in.",
        "remediation": "With \\(18.4\\) written as \\(18.40\\), \\(5.07 + 18.40 = 23.47\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r10-C",
        "description": "Chose \\(23.11\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Added the whole parts, \\(5 + 18 = 23\\), and the decimal digits as whole numbers, \\(7 + 4 = 11\\), then joined them with a point.",
        "remediation": "The \\(7\\) is \\(7\\) hundredths and the \\(4\\) is \\(4\\) tenths, so \\(0.07 + 0.40 = 0.47\\) and the total is \\(23.47\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r10-D",
        "description": "Chose \\(24.1\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero from \\(5.07\\) and added \\(5.7 + 18.4 = 24.1\\).",
        "remediation": "The zero holds the tenths place, so \\(5.07\\) is \\(5\\) and \\(7\\) hundredths: \\(5.07 + 18.40 = 23.47\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multiplying decimals",
    "question": "What is \\(12 × 5.4\\)?",
    "options": [
      {
        "text": "\\(60.48\\)",
        "correct": false,
        "feedback": "Chose \\(60.48\\). Split \\(5.4\\) into \\(5\\) and \\(0.4\\) and wrote \\(12 × 0.4 = 4.8\\) as \\(0.48\\), so \\(60 + 0.48 = 60.48\\). The partial product is \\(4.8\\), and \\(60 + 4.8 = 64.8\\).",
        "misconceptionId": "G7-OTHER:r11-A"
      },
      {
        "text": "\\(17.4\\)",
        "correct": false,
        "feedback": "Chose \\(17.4\\). Added \\(12 + 5.4 = 17.4\\) instead of multiplying. Multiplying \\(12 × 54 = 648\\) with one decimal place gives \\(64.8\\).",
        "misconceptionId": "G7-SHIFT10:r11-B"
      },
      {
        "text": "\\(16.2\\)",
        "correct": false,
        "feedback": "Chose \\(16.2\\). Multiplied \\(54 × 2 = 108\\), then added \\(54 × 1 = 54\\) without shifting it one place for the tens digit of \\(12\\), so \\(108 + 54 = 162\\). The shifted line is \\(540\\), and \\(108 + 540 = 648\\), which gives \\(64.8\\).",
        "misconceptionId": "G7-SHIFT10:r11-C"
      },
      {
        "text": "\\(64.8\\)",
        "correct": true,
        "feedback": "Correct. \\(12 × 5 = 60\\) and \\(12 × 0.4 = 4.8\\), so \\(60 + 4.8 = 64.8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a decimal with a whole part by a whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r11-A",
        "description": "Chose \\(60.48\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Split \\(5.4\\) into \\(5\\) and \\(0.4\\) and wrote \\(12 × 0.4 = 4.8\\) as \\(0.48\\), so \\(60 + 0.48 = 60.48\\).",
        "remediation": "The partial product is \\(4.8\\), and \\(60 + 4.8 = 64.8\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r11-B",
        "description": "Chose \\(17.4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(12 + 5.4 = 17.4\\) instead of multiplying.",
        "remediation": "Multiplying \\(12 × 54 = 648\\) with one decimal place gives \\(64.8\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r11-C",
        "description": "Chose \\(16.2\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(54 × 2 = 108\\), then added \\(54 × 1 = 54\\) without shifting it one place for the tens digit of \\(12\\), so \\(108 + 54 = 162\\).",
        "remediation": "The shifted line is \\(540\\), and \\(108 + 540 = 648\\), which gives \\(64.8\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Write \\(36.54 × 0.01\\) to \\(2\\) \\(d\\).\\(p\\).",
    "options": [
      {
        "text": "\\(0.37\\)",
        "correct": true,
        "feedback": "Correct. \\(36.54 × 0.01 = 0.3654\\); the third decimal digit \\(5\\) rounds the second up, so it is \\(0.37\\) to \\(2\\) \\(d\\).\\(p\\)."
      },
      {
        "text": "\\(0.365\\)",
        "correct": false,
        "feedback": "Chose \\(0.365\\). Rounded \\(0.3654\\) to \\(3\\) \\(d\\).\\(p\\)., not \\(2\\) \\(d\\).\\(p\\).; stopping at two decimal places means the third digit \\(5\\) rounds the \\(6\\) up, giving \\(0.37\\).",
        "misconceptionId": "G7-ROUND:r12-B"
      },
      {
        "text": "\\(3.65\\)",
        "correct": false,
        "feedback": "Chose \\(3.65\\). Moved the point one place left, \\(3.654\\), for × \\(0.01\\) and rounded that to \\(2\\) \\(d\\).\\(p\\).; × \\(0.01\\) needs two places: \\(36.54 × 0.01 = 0.3654\\).",
        "misconceptionId": "G7-ROUND:r12-C"
      },
      {
        "text": "\\(0.36\\)",
        "correct": false,
        "feedback": "Chose \\(0.36\\). Cut \\(0.3654\\) off after two places without rounding; the third decimal digit \\(5\\) rounds the \\(6\\) up, so \\(0.3654\\) is \\(0.37\\) to \\(2\\) \\(d\\).\\(p\\).",
        "misconceptionId": "G7-ROUND:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by a power of ten below \\(1\\) and then rounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r12-B",
        "description": "Chose \\(0.365\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.3654\\) to \\(3\\) \\(d\\).\\(p\\)., not \\(2\\) \\(d\\).\\(p\\).; stopping at two decimal places means the third digit \\(5\\) rounds the \\(6\\) up, giving \\(0.37\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r12-C",
        "description": "Chose \\(3.65\\)",
        "rootCause": "Rounding or Significant Figures Error — Moved the point one place left, \\(3.654\\), for × \\(0.01\\) and rounded that to \\(2\\) \\(d\\).\\(p\\).; × \\(0.01\\) needs two places: \\(36.54 × 0.01 = 0.3654\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:r12-D",
        "description": "Chose \\(0.36\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(0.3654\\) off after two places without rounding; the third decimal digit \\(5\\) rounds the \\(6\\) up, so \\(0.3654\\) is \\(0.37\\) to \\(2\\) \\(d\\).\\(p\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Decimals — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Place value and powers of ten, comparing, ordering and rounding, multiplying decimals, dividing decimals, adding, subtracting and simplifying, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: place value and powers of ten, comparing and ordering decimals, rounding, multiplying and dividing decimals, adding and subtracting decimals, simplifying calculations, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a decimal is written with a point, like 4.25, and a negative number with a minus sign, like −0.6. A power of ten is written like 10³. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
