// Large Numbers — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-large-numbers-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch1LargeNumbersL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-1-large-numbers";
const CHAPTER_NAME = "Large Numbers";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Place value and expanded form",
  "C2": "The two systems: Indian and international",
  "C3": "Comparing, ordering and rounding",
  "C4": "Powers of ten",
  "C5": "Whole numbers and their properties",
  "C6": "Large numbers in daily life"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "A kiln fired \\(3\\) crore + \\(5\\) ten thousand + \\(2\\) hundred bricks. How many?",
    "options": [
      {
        "text": "\\(3\\,00\\,05\\,200\\) bricks",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,05\\,200\\) bricks. Read \\(5\\) ten thousand as \\(5\\) thousand, one place too far right, so \\(3\\,00\\,00\\,000 + 5\\,000 + 200 = 3\\,00\\,05\\,200\\). Five ten thousand is \\(50\\,000\\), so the sum is \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\).",
        "misconceptionId": "G6-PLACEVALUE:w1-A"
      },
      {
        "text": "\\(3\\,00\\,50\\,020\\) bricks",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,50\\,020\\) bricks. Read \\(2\\) hundred as \\(2\\) tens, so \\(3\\,00\\,00\\,000 + 50\\,000 + 20 = 3\\,00\\,50\\,020\\). Two hundred is \\(200\\), so the sum is \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\).",
        "misconceptionId": "G6-OTHER:w1-B"
      },
      {
        "text": "\\(3\\,00\\,50\\,200\\) bricks",
        "correct": true,
        "feedback": "Correct. \\(3\\) crore is \\(3\\,00\\,00\\,000\\), \\(5\\) ten thousand is \\(50\\,000\\) and \\(2\\) hundred is \\(200\\), so \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\)."
      },
      {
        "text": "\\(35\\,200\\) bricks",
        "correct": false,
        "feedback": "Chose \\(35\\,200\\) bricks. Wrote \\(3\\), \\(5\\) and \\(2\\) side by side and added the two zeros of hundred, leaving no zeros for the empty places. The sum \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\) keeps them.",
        "misconceptionId": "G6-POW10:w1-D"
      }
    ],
    "retryHint": "Write each part as its own numeral, then lay them in one row and fill each gap with zeros.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:w1-A",
        "description": "Chose \\(3\\,00\\,05\\,200\\) bricks",
        "rootCause": "Place Value Confused (Digit Value) — Read \\(5\\) ten thousand as \\(5\\) thousand, one place too far right, so \\(3\\,00\\,00\\,000 + 5\\,000 + 200 = 3\\,00\\,05\\,200\\).",
        "remediation": "Five ten thousand is \\(50\\,000\\), so the sum is \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w1-B",
        "description": "Chose \\(3\\,00\\,50\\,020\\) bricks",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(2\\) hundred as \\(2\\) tens, so \\(3\\,00\\,00\\,000 + 50\\,000 + 20 = 3\\,00\\,50\\,020\\).",
        "remediation": "Two hundred is \\(200\\), so the sum is \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\)."
      },
      {
        "misconceptionId": "G6-POW10:w1-D",
        "description": "Chose \\(35\\,200\\) bricks",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote \\(3\\), \\(5\\) and \\(2\\) side by side and added the two zeros of hundred, leaving no zeros for the empty places.",
        "remediation": "The sum \\(3\\,00\\,00\\,000 + 50\\,000 + 200 = 3\\,00\\,50\\,200\\) keeps them."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(3\\,040\\,000\\) packets are bundled \\(1\\,000\\) to a line. How many lines?",
    "options": [
      {
        "text": "\\(30\\,400\\) lines",
        "correct": false,
        "feedback": "Chose \\(30\\,400\\) lines. Struck off two zeros, which divides by \\(100\\): \\(3\\,040\\,000 ÷ 100 = 30\\,400\\). Bundles of \\(1\\,000\\) need three zeros gone: \\(3\\,040\\,000 ÷ 1\\,000 = 3\\,040\\).",
        "misconceptionId": "G6-POW10:w2-A"
      },
      {
        "text": "\\(3\\,000\\) lines",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\) lines. Divided only the \\(3\\,000\\,000\\) by \\(1\\,000\\) and left the \\(40\\,000\\) out: \\(3\\,000\\,000 ÷ 1\\,000 = 3\\,000\\). The \\(40\\,000\\) is divided too: \\(40\\,000 ÷ 1\\,000 = 40\\), so \\(3\\,000 + 40 = 3\\,040\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(304\\,000\\) lines",
        "correct": false,
        "feedback": "Chose \\(304\\,000\\) lines. Struck off one zero, which divides by \\(10\\): \\(3\\,040\\,000 ÷ 10 = 304\\,000\\). Three zeros must go for \\(1\\,000\\): \\(3\\,040\\,000 ÷ 1\\,000 = 3\\,040\\).",
        "misconceptionId": "G6-POW10:w2-C"
      },
      {
        "text": "\\(3\\,040\\) lines",
        "correct": true,
        "feedback": "Correct. Take three zeros off the end and keep the zero between \\(3\\) and \\(4\\): \\(3\\,040\\,000 ÷ 1\\,000 = 3\\,040\\)."
      }
    ],
    "retryHint": "Count the zeros at the end of \\(1\\,000\\) and decide how many places the digits of \\(3\\,040\\,000\\) must move to the right.",
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:w2-A",
        "description": "Chose \\(30\\,400\\) lines",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off two zeros, which divides by \\(100\\): \\(3\\,040\\,000 ÷ 100 = 30\\,400\\).",
        "remediation": "Bundles of \\(1\\,000\\) need three zeros gone: \\(3\\,040\\,000 ÷ 1\\,000 = 3\\,040\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-B",
        "description": "Chose \\(3\\,000\\) lines",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(3\\,000\\,000\\) by \\(1\\,000\\) and left the \\(40\\,000\\) out: \\(3\\,000\\,000 ÷ 1\\,000 = 3\\,000\\).",
        "remediation": "The \\(40\\,000\\) is divided too: \\(40\\,000 ÷ 1\\,000 = 40\\), so \\(3\\,000 + 40 = 3\\,040\\)."
      },
      {
        "misconceptionId": "G6-POW10:w2-C",
        "description": "Chose \\(304\\,000\\) lines",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off one zero, which divides by \\(10\\): \\(3\\,040\\,000 ÷ 10 = 304\\,000\\).",
        "remediation": "Three zeros must go for \\(1\\,000\\): \\(3\\,040\\,000 ÷ 1\\,000 = 3\\,040\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A district has \\(52\\,70\\,000\\) people. Which shows it with international commas?",
    "options": [
      {
        "text": "\\(5\\,270\\,000\\) people",
        "correct": true,
        "feedback": "Correct. Remove the commas, then group in threes from the right: \\(5\\,270\\,000\\) people."
      },
      {
        "text": "\\(52\\,70\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(52\\,70\\,000\\) people. Kept the Indian grouping \\(52\\,70\\,000\\), so the commas still follow the Indian rule: three digits at the right, then pairs.",
        "misconceptionId": "G6-SYSTEMS:w3-B"
      },
      {
        "text": "\\(527\\,000\\,0\\) people",
        "correct": false,
        "feedback": "Chose \\(527\\,000\\,0\\) people. Grouped the digits in threes from the left instead of the right, so the last group has one digit: commas count from the right.",
        "misconceptionId": "G6-SYSTEMS:w3-C"
      },
      {
        "text": "\\(527\\,0000\\) people",
        "correct": false,
        "feedback": "Chose \\(527\\,0000\\) people. Placed the first comma after four digits from the right, then threes, so the right-hand group has four digits: international groups have three.",
        "misconceptionId": "G6-SYSTEMS:w3-D"
      }
    ],
    "retryHint": "Write the digits without commas, then count off three digits at a time from the right.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:w3-B",
        "description": "Chose \\(52\\,70\\,000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Kept the Indian grouping \\(52\\,70\\,000\\), so the commas still follow the Indian rule: three digits at the right, then pairs.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w3-C",
        "description": "Chose \\(527\\,000\\,0\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Grouped the digits in threes from the left instead of the right, so the last group has one digit: commas count from the right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w3-D",
        "description": "Chose \\(527\\,0000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the first comma after four digits from the right, then threes, so the right-hand group has four digits: international groups have three.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which rung comes just before rung \\(8\\,100\\)?",
    "options": [
      {
        "text": "rung \\(8\\,000\\)",
        "correct": false,
        "feedback": "Chose rung \\(8\\,000\\). Took \\(1\\) from the hundreds digit, \\(1 − 1 = 0\\), which takes off \\(100\\). \\(8\\,100 − 1 = 8\\,099\\).",
        "misconceptionId": "G6-OTHER:w4-A"
      },
      {
        "text": "rung \\(8\\,099\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\,100 − 1\\): borrow through the tens and units, so the hundreds \\(1\\) becomes \\(0\\) and both lower places become \\(9\\): \\(8\\,099\\)."
      },
      {
        "text": "rung \\(8\\,090\\)",
        "correct": false,
        "feedback": "Chose rung \\(8\\,090\\). Borrowed for the tens only and left the units as \\(0\\): the units \\(0\\) also needs a borrow. \\(8\\,100 − 1 = 8\\,099\\).",
        "misconceptionId": "G6-BORROW:w4-C"
      },
      {
        "text": "rung \\(8\\,101\\)",
        "correct": false,
        "feedback": "Chose rung \\(8\\,101\\). Added \\(1\\), which gives the rung after, not the rung before. \\(8\\,100 − 1 = 8\\,099\\).",
        "misconceptionId": "G6-OTHER:w4-D"
      }
    ],
    "retryHint": "The rung before is \\(1\\) less. Subtract \\(1\\) from the units; a \\(0\\) needs a borrow from the next column that is not \\(0\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w4-A",
        "description": "Chose rung \\(8\\,000\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(1\\) from the hundreds digit, \\(1 − 1 = 0\\), which takes off \\(100\\).",
        "remediation": "\\(8\\,100 − 1 = 8\\,099\\)."
      },
      {
        "misconceptionId": "G6-BORROW:w4-C",
        "description": "Chose rung \\(8\\,090\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the tens only and left the units as \\(0\\): the units \\(0\\) also needs a borrow.",
        "remediation": "\\(8\\,100 − 1 = 8\\,099\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w4-D",
        "description": "Chose rung \\(8\\,101\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(1\\), which gives the rung after, not the rung before.",
        "remediation": "\\(8\\,100 − 1 = 8\\,099\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(38\\,462\\) to the nearest ten thousand; give it in words.",
    "options": [
      {
        "text": "thirty thousand",
        "correct": false,
        "feedback": "Chose thirty thousand. Cut off \\(8\\,462\\) and kept \\(30\\,000\\) without checking the thousands digit. The thousands digit is \\(8\\), which rounds the ten thousands up.",
        "misconceptionId": "G6-INCOMPLETE:w5-A"
      },
      {
        "text": "thirty eight thousand",
        "correct": false,
        "feedback": "Chose thirty eight thousand. Rounded to the nearest thousand by looking at the \\(4\\) in the hundreds place, so \\(38\\,462\\) became \\(38\\,000\\). The question names the ten thousand, so the thousands digit decides.",
        "misconceptionId": "G6-ROUND:w5-B"
      },
      {
        "text": "forty thousand",
        "correct": true,
        "feedback": "Correct. The thousands digit is \\(8\\), so round up: \\(30\\,000 + 10\\,000 = 40\\,000\\), forty thousand."
      },
      {
        "text": "thirty eight thousand five hundred",
        "correct": false,
        "feedback": "Chose thirty eight thousand five hundred. Rounded to the nearest hundred by looking at the \\(6\\) in the tens place, so \\(38\\,462\\) became \\(38\\,500\\). The question names the ten thousand, so look at the thousands digit.",
        "misconceptionId": "G6-ROUND:w5-D"
      }
    ],
    "retryHint": "Find the ten thousands digit, then look one place to its right.",
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w5-A",
        "description": "Chose thirty thousand",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off \\(8\\,462\\) and kept \\(30\\,000\\) without checking the thousands digit.",
        "remediation": "The thousands digit is \\(8\\), which rounds the ten thousands up."
      },
      {
        "misconceptionId": "G6-ROUND:w5-B",
        "description": "Chose thirty eight thousand",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest thousand by looking at the \\(4\\) in the hundreds place, so \\(38\\,462\\) became \\(38\\,000\\).",
        "remediation": "The question names the ten thousand, so the thousands digit decides."
      },
      {
        "misconceptionId": "G6-ROUND:w5-D",
        "description": "Chose thirty eight thousand five hundred",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest hundred by looking at the \\(6\\) in the tens place, so \\(38\\,462\\) became \\(38\\,500\\).",
        "remediation": "The question names the ten thousand, so look at the thousands digit."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "How many millilitres are in \\(12\\) kilolitres?",
    "options": [
      {
        "text": "\\(12\\,00\\,000\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(12\\,00\\,000\\) millilitres. Multiplied \\(12\\) by \\(1\\,00\\,000\\), adding five zeros instead of six: \\(12 × 1\\,00\\,000 = 12\\,00\\,000\\); \\(12 × 1\\,000 = 12\\,000\\) and \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:w6-A"
      },
      {
        "text": "\\(12\\,000\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(12\\,000\\) millilitres. Multiplied \\(12\\) by \\(1\\,000\\) only, turning kilolitres into litres and stopping there: \\(12 × 1\\,000 = 12\\,000\\); each litre is a further \\(1\\,000\\) millilitres, \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "misconceptionId": "G6-UNITS:w6-B"
      },
      {
        "text": "\\(1\\,20\\,000\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1\\,20\\,000\\) millilitres. Multiplied \\(12\\) by \\(10\\,000\\), adding four zeros for the whole conversion instead of six: \\(12 × 10\\,000 = 1\\,20\\,000\\); \\(12 × 1\\,000 = 12\\,000\\) and \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:w6-C"
      },
      {
        "text": "\\(1\\,20\\,00\\,000\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(12 × 1\\,000 = 12\\,000\\) litres and \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\) millilitres."
      }
    ],
    "retryHint": "Go one unit at a time: kilolitres to litres first, then litres to millilitres.",
    "backward": "Converting between metric units, from Stage 6, extended here past a single conversion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:w6-A",
        "description": "Chose \\(12\\,00\\,000\\) millilitres",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(12\\) by \\(1\\,00\\,000\\), adding five zeros instead of six: \\(12 × 1\\,00\\,000 = 12\\,00\\,000\\); \\(12 × 1\\,000 = 12\\,000\\) and \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-UNITS:w6-B",
        "description": "Chose \\(12\\,000\\) millilitres",
        "rootCause": "Unit Conversion Error — Multiplied \\(12\\) by \\(1\\,000\\) only, turning kilolitres into litres and stopping there: \\(12 × 1\\,000 = 12\\,000\\); each litre is a further \\(1\\,000\\) millilitres, \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G6-POW10:w6-C",
        "description": "Chose \\(1\\,20\\,000\\) millilitres",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(12\\) by \\(10\\,000\\), adding four zeros for the whole conversion instead of six: \\(12 × 10\\,000 = 1\\,20\\,000\\); \\(12 × 1\\,000 = 12\\,000\\) and \\(12\\,000 × 1\\,000 = 1\\,20\\,00\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which list is in descending order?",
    "options": [
      {
        "text": "\\(8\\,15\\,630\\); \\(8\\,15\\,360\\); \\(8\\,15\\,306\\); \\(8\\,13\\,650\\)",
        "correct": true,
        "feedback": "Correct. All share their first two digits, \\(8\\) and \\(1\\); compare thousands, hundreds and tens in turn: \\(8\\,15\\,630\\); \\(8\\,15\\,360\\); \\(8\\,15\\,306\\); \\(8\\,13\\,650\\)."
      },
      {
        "text": "\\(8\\,15\\,360\\); \\(8\\,15\\,630\\); \\(8\\,15\\,306\\); \\(8\\,13\\,650\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,15\\,360\\); \\(8\\,15\\,630\\); \\(8\\,15\\,306\\); \\(8\\,13\\,650\\). Compared only the first three digits, \\(815\\), and left ties in the order given, so \\(8\\,15\\,360\\) stayed ahead of \\(8\\,15\\,630\\). The hundreds must also be compared: \\(6\\) hundreds beat \\(3\\).",
        "misconceptionId": "G6-PARTIAL:w7-B"
      },
      {
        "text": "\\(8\\,13\\,650\\); \\(8\\,15\\,306\\); \\(8\\,15\\,360\\); \\(8\\,15\\,630\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,13\\,650\\); \\(8\\,15\\,306\\); \\(8\\,15\\,360\\); \\(8\\,15\\,630\\). Listed the numbers from smallest to greatest, which is ascending order. Descending starts with the greatest, \\(8\\,15\\,630\\).",
        "misconceptionId": "G6-COMPARE:w7-C"
      },
      {
        "text": "\\(8\\,13\\,650\\); \\(8\\,15\\,630\\); \\(8\\,15\\,360\\); \\(8\\,15\\,306\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,13\\,650\\); \\(8\\,15\\,630\\); \\(8\\,15\\,360\\); \\(8\\,15\\,306\\). Compared only the last three digits, \\(650\\), \\(630\\), \\(360\\), \\(306\\), and ignored the thousands. \\(8\\,13\\,650\\) has \\(3\\) thousands against \\(5\\) in the others, so it belongs last.",
        "misconceptionId": "G6-COMPARE:w7-D"
      }
    ],
    "retryHint": "Find the thousands digit of each number first, then break ties with the hundreds.",
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:w7-B",
        "description": "Chose \\(8\\,15\\,360\\); \\(8\\,15\\,630\\); \\(8\\,15\\,306\\); \\(8\\,13\\,650\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Compared only the first three digits, \\(815\\), and left ties in the order given, so \\(8\\,15\\,360\\) stayed ahead of \\(8\\,15\\,630\\).",
        "remediation": "The hundreds must also be compared: \\(6\\) hundreds beat \\(3\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w7-C",
        "description": "Chose \\(8\\,13\\,650\\); \\(8\\,15\\,306\\); \\(8\\,15\\,360\\); \\(8\\,15\\,630\\)",
        "rootCause": "Values Not Actually Compared — Listed the numbers from smallest to greatest, which is ascending order.",
        "remediation": "Descending starts with the greatest, \\(8\\,15\\,630\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w7-D",
        "description": "Chose \\(8\\,13\\,650\\); \\(8\\,15\\,630\\); \\(8\\,15\\,360\\); \\(8\\,15\\,306\\)",
        "rootCause": "Values Not Actually Compared — Compared only the last three digits, \\(650\\), \\(630\\), \\(360\\), \\(306\\), and ignored the thousands.",
        "remediation": "\\(8\\,13\\,650\\) has \\(3\\) thousands against \\(5\\) in the others, so it belongs last."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Runs: \\(148\\,200\\) in May; \\(96\\,750\\) in June; \\(80\\,000\\) in July. Total runs?",
    "options": [
      {
        "text": "\\(314\\,950\\) runs",
        "correct": false,
        "feedback": "Chose \\(314\\,950\\) runs. Added \\(148\\,200\\) and \\(96\\,750\\) but forgot to carry the \\(1\\) from \\(8 + 6 = 14\\) thousands, giving \\(234\\,950\\), and then \\(234\\,950 + 80\\,000 = 314\\,950\\); the full sum is \\(324\\,950\\).",
        "misconceptionId": "G6-CARRY:w8-A"
      },
      {
        "text": "\\(324\\,950\\) runs",
        "correct": true,
        "feedback": "Correct. \\(148\\,200 + 96\\,750 = 244\\,950\\) and \\(244\\,950 + 80\\,000 = 324\\,950\\) runs."
      },
      {
        "text": "\\(237\\,875\\) runs",
        "correct": false,
        "feedback": "Chose \\(237\\,875\\) runs. Added \\(96\\,750\\) one place out of line, as \\(9\\,675\\), under \\(148\\,200\\): \\(148\\,200 + 9\\,675 = 157\\,875\\) and \\(157\\,875 + 80\\,000 = 237\\,875\\); the right sum is \\(324\\,950\\).",
        "misconceptionId": "G6-DECIMAL:w8-C"
      },
      {
        "text": "\\(244\\,950\\) runs",
        "correct": false,
        "feedback": "Chose \\(244\\,950\\) runs. Added May and June to get \\(148\\,200 + 96\\,750 = 244\\,950\\) and left out July; \\(244\\,950 + 80\\,000 = 324\\,950\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Line up the thousands under the thousands, then add the first two months before the third.",
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:w8-A",
        "description": "Chose \\(314\\,950\\) runs",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(148\\,200\\) and \\(96\\,750\\) but forgot to carry the \\(1\\) from \\(8 + 6 = 14\\) thousands, giving \\(234\\,950\\), and then \\(234\\,950 + 80\\,000 = 314\\,950\\); the full sum is \\(324\\,950\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-DECIMAL:w8-C",
        "description": "Chose \\(237\\,875\\) runs",
        "rootCause": "Decimal Point Shift — Added \\(96\\,750\\) one place out of line, as \\(9\\,675\\), under \\(148\\,200\\): \\(148\\,200 + 9\\,675 = 157\\,875\\) and \\(157\\,875 + 80\\,000 = 237\\,875\\); the right sum is \\(324\\,950\\).",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose \\(244\\,950\\) runs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added May and June to get \\(148\\,200 + 96\\,750 = 244\\,950\\) and left out July; \\(244\\,950 + 80\\,000 = 324\\,950\\).",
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
    "clusterName": "Place value and expanded form",
    "question": "What is the \\(5\\) worth in the number after \\(7\\,49\\,99\\,999\\)?",
    "options": [
      {
        "text": "forty lakh",
        "correct": false,
        "feedback": "Chose forty lakh. Read the ten lakhs digit of \\(7\\,49\\,99\\,999\\) itself, a \\(4\\), instead of adding \\(1\\) first, and valued it as \\(4 × 10\\,00\\,000 = 40\\,00\\,000\\). Adding \\(1\\) carries through the nines to give \\(7\\,50\\,00\\,000\\), whose ten lakhs digit is \\(5\\).",
        "misconceptionId": "G6-SYSTEMS:d1-A"
      },
      {
        "text": "fifty lakh",
        "correct": true,
        "feedback": "Correct. \\(7\\,49\\,99\\,999 + 1 = 7\\,50\\,00\\,000\\), and its \\(5\\) is in the ten lakhs place, so it is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\). (fw: in Chapter 5 place value continues to the right of the point.)"
      },
      {
        "text": "five lakh",
        "correct": false,
        "feedback": "Chose five lakh. Placed the \\(5\\) in the lakhs place, one place too far right, and valued it as \\(5 × 1\\,00\\,000 = 5\\,00\\,000\\). The \\(5\\) in \\(7\\,50\\,00\\,000\\) is the 7th digit from the right, in the ten lakhs place.",
        "misconceptionId": "G6-SYSTEMS:d1-C"
      },
      {
        "text": "five",
        "correct": false,
        "feedback": "Chose five. Gave the face of the digit and ignored its place. The \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d1-A",
        "description": "Chose forty lakh",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the ten lakhs digit of \\(7\\,49\\,99\\,999\\) itself, a \\(4\\), instead of adding \\(1\\) first, and valued it as \\(4 × 10\\,00\\,000 = 40\\,00\\,000\\).",
        "remediation": "Adding \\(1\\) carries through the nines to give \\(7\\,50\\,00\\,000\\), whose ten lakhs digit is \\(5\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d1-C",
        "description": "Chose five lakh",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the \\(5\\) in the lakhs place, one place too far right, and valued it as \\(5 × 1\\,00\\,000 = 5\\,00\\,000\\).",
        "remediation": "The \\(5\\) in \\(7\\,50\\,00\\,000\\) is the 7th digit from the right, in the ten lakhs place."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-D",
        "description": "Chose five",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the face of the digit and ignored its place.",
        "remediation": "The \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(4\\,750\\) packets × \\(1\\,000\\), then ÷ \\(100\\). How many packets?",
    "options": [
      {
        "text": "\\(47\\,500\\) packets",
        "correct": true,
        "feedback": "Correct. \\(4\\,750 × 1\\,000 = 47\\,50\\,000\\), then \\(47\\,50\\,000 ÷ 100 = 47\\,500\\)."
      },
      {
        "text": "\\(4\\,75\\,000\\) packets",
        "correct": false,
        "feedback": "Chose \\(4\\,75\\,000\\) packets. Divided by \\(10\\) at the second step, striking one zero: \\(47\\,50\\,000 ÷ 10 = 4\\,75\\,000\\). A hundred needs two zeros gone: \\(47\\,50\\,000 ÷ 100 = 47\\,500\\).",
        "misconceptionId": "G6-POW10:d2-B"
      },
      {
        "text": "\\(40\\,750\\) packets",
        "correct": false,
        "feedback": "Chose \\(40\\,750\\) packets. Applied the net × \\(10\\) to the \\(4\\,000\\) only and left the \\(750\\) alone: \\(4\\,000 × 10 = 40\\,000\\), then \\(40\\,000 + 750 = 40\\,750\\). The \\(750\\) changes too: \\(4\\,750 × 10 = 47\\,500\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(47\\,50\\,000\\) packets",
        "correct": false,
        "feedback": "Chose \\(47\\,50\\,000\\) packets. Multiplied by \\(1\\,000\\) and stopped there, leaving out the division: \\(4\\,750 × 1\\,000 = 47\\,50\\,000\\). Then ÷ \\(100\\) gives \\(47\\,50\\,000 ÷ 100 = 47\\,500\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "In Chapter 3 a power of ten is written with an index.",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d2-B",
        "description": "Chose \\(4\\,75\\,000\\) packets",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Divided by \\(10\\) at the second step, striking one zero: \\(47\\,50\\,000 ÷ 10 = 4\\,75\\,000\\).",
        "remediation": "A hundred needs two zeros gone: \\(47\\,50\\,000 ÷ 100 = 47\\,500\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(40\\,750\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the net × \\(10\\) to the \\(4\\,000\\) only and left the \\(750\\) alone: \\(4\\,000 × 10 = 40\\,000\\), then \\(40\\,000 + 750 = 40\\,750\\).",
        "remediation": "The \\(750\\) changes too: \\(4\\,750 × 10 = 47\\,500\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-D",
        "description": "Chose \\(47\\,50\\,000\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied by \\(1\\,000\\) and stopped there, leaving out the division: \\(4\\,750 × 1\\,000 = 47\\,50\\,000\\).",
        "remediation": "Then ÷ \\(100\\) gives \\(47\\,50\\,000 ÷ 100 = 47\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "District: \\(6\\,40\\,00\\,000\\) people. State: \\(58\\) million. How many millions more in the district?",
    "options": [
      {
        "text": "\\(64\\) million people",
        "correct": false,
        "feedback": "Chose \\(64\\) million people. Converted the district to \\(64\\) million but never compared it with the state's \\(58\\) million: \\(64 − 58 = 6\\), so \\(64\\) is only the district's own count.",
        "misconceptionId": "G6-SYSTEMS:d3-A"
      },
      {
        "text": "\\(582\\) million people",
        "correct": false,
        "feedback": "Chose \\(582\\) million people. Read a crore as a hundred million and a lakh as a million, so \\(6 × 100 + 40 = 640\\) million and \\(640 − 58 = 582\\), but a crore is only ten million.",
        "misconceptionId": "G6-SYSTEMS:d3-B"
      },
      {
        "text": "\\(122\\) million people",
        "correct": false,
        "feedback": "Chose \\(122\\) million people. Added the two counts, \\(64 + 58 = 122\\), but the question asks how many more the district has, which is a difference.",
        "misconceptionId": "G6-WRONGQ:d3-C"
      },
      {
        "text": "\\(6\\) million people",
        "correct": true,
        "feedback": "Correct. \\(6\\,40\\,00\\,000\\) is \\(6\\) crore \\(40\\) lakh; a crore is \\(10\\) million, so \\(60 + 4 = 64\\) million. The district is larger: \\(64 − 58 = 6\\) million more."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d3-A",
        "description": "Chose \\(64\\) million people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Converted the district to \\(64\\) million but never compared it with the state's \\(58\\) million: \\(64 − 58 = 6\\), so \\(64\\) is only the district's own count.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-B",
        "description": "Chose \\(582\\) million people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read a crore as a hundred million and a lakh as a million, so \\(6 × 100 + 40 = 640\\) million and \\(640 − 58 = 582\\), but a crore is only ten million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-WRONGQ:d3-C",
        "description": "Chose \\(122\\) million people",
        "rootCause": "Wrong Value Reported — Added the two counts, \\(64 + 58 = 122\\), but the question asks how many more the district has, which is a difference.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which statement is NOT always true?",
    "options": [
      {
        "text": "Adding \\(0\\) to a whole number leaves it unchanged.",
        "correct": false,
        "feedback": "Chose Adding \\(0\\) to a whole number leaves it unchanged. Mixed it with multiplying by \\(0\\), which does change a number: \\(9 × 0 = 0\\). This statement is about adding: \\(9 + 0 = 9\\), so it is always true.",
        "misconceptionId": "G6-COUNTEREX:d4-A"
      },
      {
        "text": "Multiplying a whole number by \\(1\\) leaves it unchanged.",
        "correct": false,
        "feedback": "Chose Multiplying a whole number by \\(1\\) leaves it unchanged. Mixed it with adding \\(1\\), which does change a number: \\(9 + 1 = 10\\). Multiplying by \\(1\\) keeps it: \\(9 × 1 = 9\\), so it is always true.",
        "misconceptionId": "G6-INCOMPLETE:d4-B"
      },
      {
        "text": "Every whole number has a predecessor that is a whole number.",
        "correct": true,
        "feedback": "Correct. \\(0\\) is a whole number and the smallest one, so nothing lies below it and \\(0\\) has no predecessor. The others hold: \\(9 + 0 = 9\\), \\(9 × 1 = 9\\), \\(9 + 1 = 10\\)."
      },
      {
        "text": "Every whole number has a successor that is a whole number.",
        "correct": false,
        "feedback": "Chose Every whole number has a successor that is a whole number. Doubted that a successor stays whole across a big boundary such as \\(9\\,999 + 1 = 10\\,000\\). Adding \\(1\\) to a whole number always gives a whole number, so it is always true.",
        "misconceptionId": "G6-PROPERTY:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d4-A",
        "description": "Chose Adding \\(0\\) to a whole number leaves it unchanged.",
        "rootCause": "Claim Accepted Without Checking It — Mixed it with multiplying by \\(0\\), which does change a number: \\(9 × 0 = 0\\).",
        "remediation": "This statement is about adding: \\(9 + 0 = 9\\), so it is always true."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-B",
        "description": "Chose Multiplying a whole number by \\(1\\) leaves it unchanged.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Mixed it with adding \\(1\\), which does change a number: \\(9 + 1 = 10\\).",
        "remediation": "Multiplying by \\(1\\) keeps it: \\(9 × 1 = 9\\), so it is always true."
      },
      {
        "misconceptionId": "G6-PROPERTY:d4-D",
        "description": "Chose Every whole number has a successor that is a whole number.",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Doubted that a successor stays whole across a big boundary such as \\(9\\,999 + 1 = 10\\,000\\).",
        "remediation": "Adding \\(1\\) to a whole number always gives a whole number, so it is always true."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number rounds to \\(70\\,000\\) to the nearest ten thousand?",
    "options": [
      {
        "text": "\\(79\\,420\\)",
        "correct": false,
        "feedback": "Chose \\(79\\,420\\). Cut off \\(9\\,420\\) and kept \\(7\\) in the ten thousands place without checking the thousands digit. The thousands digit is \\(9\\), which rounds up, so \\(79\\,420\\) rounds to \\(80\\,000\\).",
        "misconceptionId": "G6-PLACEVALUE:d5-A"
      },
      {
        "text": "\\(75\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(75\\,000\\). Rounded the halfway case \\(75\\,000\\) down to \\(70\\,000\\) because the thousands digit is exactly \\(5\\). A thousands digit of \\(5\\) rounds up, so \\(75\\,000\\) rounds to \\(80\\,000\\).",
        "misconceptionId": "G6-ROUND:d5-B"
      },
      {
        "text": "\\(68\\,413\\)",
        "correct": true,
        "feedback": "Correct. Test the thousands digit of each: \\(68\\,413\\) has \\(8\\), so it rounds up from \\(60\\,000\\) to \\(70\\,000\\); the others round to \\(80\\,000\\) or \\(60\\,000\\)."
      },
      {
        "text": "\\(64\\,700\\)",
        "correct": false,
        "feedback": "Chose \\(64\\,700\\). Rounded twice: the hundreds digit \\(7\\) took \\(64\\,700\\) up to \\(65\\,000\\), and then the \\(5\\) took it up to \\(70\\,000\\). Only the thousands digit decides, and \\(4\\) rounds down, so \\(64\\,700\\) rounds to \\(60\\,000\\).",
        "misconceptionId": "G6-ROUND:d5-D"
      }
    ],
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d5-A",
        "description": "Chose \\(79\\,420\\)",
        "rootCause": "Place Value Confused (Digit Value) — Cut off \\(9\\,420\\) and kept \\(7\\) in the ten thousands place without checking the thousands digit.",
        "remediation": "The thousands digit is \\(9\\), which rounds up, so \\(79\\,420\\) rounds to \\(80\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d5-B",
        "description": "Chose \\(75\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway case \\(75\\,000\\) down to \\(70\\,000\\) because the thousands digit is exactly \\(5\\).",
        "remediation": "A thousands digit of \\(5\\) rounds up, so \\(75\\,000\\) rounds to \\(80\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d5-D",
        "description": "Chose \\(64\\,700\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded twice: the hundreds digit \\(7\\) took \\(64\\,700\\) up to \\(65\\,000\\), and then the \\(5\\) took it up to \\(70\\,000\\).",
        "remediation": "Only the thousands digit decides, and \\(4\\) rounds down, so \\(64\\,700\\) rounds to \\(60\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Plant A makes \\(8\\,500\\) bicycles daily; plant B makes \\(6\\,250\\). How many do both make in \\(26\\) days?",
    "options": [
      {
        "text": "\\(3\\,83\\,500\\) bicycles",
        "correct": true,
        "feedback": "Correct. \\(8\\,500 + 6\\,250 = 14\\,750\\) a day, and \\(14\\,750 × 26 = 14\\,750 × 20 + 14\\,750 × 6 = 2\\,95\\,000 + 88\\,500 = 3\\,83\\,500\\) bicycles."
      },
      {
        "text": "\\(1\\,18\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(1\\,18\\,000\\) bicycles. Added the two partial products without shifting the first: \\(14\\,750 × 2 = 29\\,500\\), \\(14\\,750 × 6 = 88\\,500\\) and \\(29\\,500 + 88\\,500 = 1\\,18\\,000\\); the first partial should be \\(14\\,750 × 20 = 2\\,95\\,000\\).",
        "misconceptionId": "G6-SPLIT:d6-B"
      },
      {
        "text": "\\(2\\,21\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(2\\,21\\,000\\) bicycles. Multiplied only plant A's \\(8\\,500\\) by \\(26\\) and left out plant B: \\(8\\,500 × 26 = 2\\,21\\,000\\); both plants make \\(8\\,500 + 6\\,250 = 14\\,750\\) a day.",
        "misconceptionId": "G6-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(2\\,95\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(2\\,95\\,000\\) bicycles. Multiplied \\(14\\,750\\) by \\(20\\) and ignored the \\(6\\) left over in \\(26\\): \\(14\\,750 × 20 = 2\\,95\\,000\\); adding \\(14\\,750 × 6 = 88\\,500\\) gives \\(3\\,83\\,500\\).",
        "misconceptionId": "G6-REMAINDER:d6-D"
      }
    ],
    "backward": "Multiplying and dividing by a single-digit number, from Stage 6, extended here past a single-digit multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SPLIT:d6-B",
        "description": "Chose \\(1\\,18\\,000\\) bicycles",
        "rootCause": "Partial Product Missed or Misplaced — Added the two partial products without shifting the first: \\(14\\,750 × 2 = 29\\,500\\), \\(14\\,750 × 6 = 88\\,500\\) and \\(29\\,500 + 88\\,500 = 1\\,18\\,000\\); the first partial should be \\(14\\,750 × 20 = 2\\,95\\,000\\).",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-C",
        "description": "Chose \\(2\\,21\\,000\\) bicycles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only plant A's \\(8\\,500\\) by \\(26\\) and left out plant B: \\(8\\,500 × 26 = 2\\,21\\,000\\); both plants make \\(8\\,500 + 6\\,250 = 14\\,750\\) a day.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-REMAINDER:d6-D",
        "description": "Chose \\(2\\,95\\,000\\) bicycles",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Multiplied \\(14\\,750\\) by \\(20\\) and ignored the \\(6\\) left over in \\(26\\): \\(14\\,750 × 20 = 2\\,95\\,000\\); adding \\(14\\,750 × 6 = 88\\,500\\) gives \\(3\\,83\\,500\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "How much greater is \\(5\\,00\\,000 + 8\\,000 + 4\\) than \\(5\\,00\\,000 + 700 + 90\\)?",
    "options": [
      {
        "text": "\\(7\\,300\\) books",
        "correct": false,
        "feedback": "Chose \\(7\\,300\\) books. Subtracted only the larger parts, \\(8\\,000 − 700 = 7\\,300\\), and left out the \\(4\\) and the \\(90\\). Writing both sums as numerals first gives \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\).",
        "misconceptionId": "G6-COMPARE:d7-A"
      },
      {
        "text": "\\(7\\,214\\) books",
        "correct": true,
        "feedback": "Correct. \\(5\\,00\\,000 + 8\\,000 + 4 = 5\\,08\\,004\\) and \\(5\\,00\\,000 + 700 + 90 = 5\\,00\\,790\\), so \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\)."
      },
      {
        "text": "\\(79\\,214\\) books",
        "correct": false,
        "feedback": "Chose \\(79\\,214\\) books. Wrote \\(8\\,000\\) as \\(80\\,000\\), one place too far left, so \\(5\\,80\\,004 − 5\\,00\\,790 = 79\\,214\\). The \\(8\\,000\\) stays in the thousands place: \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\).",
        "misconceptionId": "G6-PLACEVALUE:d7-C"
      },
      {
        "text": "\\(7\\,295\\) books",
        "correct": false,
        "feedback": "Chose \\(7\\,295\\) books. Wrote \\(90\\) as \\(9\\), making the second numeral \\(5\\,00\\,709\\), so \\(5\\,08\\,004 − 5\\,00\\,709 = 7\\,295\\). The \\(90\\) is \\(9\\) tens, so the numeral is \\(5\\,00\\,790\\) and \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\).",
        "misconceptionId": "G6-OTHER:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d7-A",
        "description": "Chose \\(7\\,300\\) books",
        "rootCause": "Values Not Actually Compared — Subtracted only the larger parts, \\(8\\,000 − 700 = 7\\,300\\), and left out the \\(4\\) and the \\(90\\).",
        "remediation": "Writing both sums as numerals first gives \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d7-C",
        "description": "Chose \\(79\\,214\\) books",
        "rootCause": "Place Value Confused (Digit Value) — Wrote \\(8\\,000\\) as \\(80\\,000\\), one place too far left, so \\(5\\,80\\,004 − 5\\,00\\,790 = 79\\,214\\).",
        "remediation": "The \\(8\\,000\\) stays in the thousands place: \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d7-D",
        "description": "Chose \\(7\\,295\\) books",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote \\(90\\) as \\(9\\), making the second numeral \\(5\\,00\\,709\\), so \\(5\\,08\\,004 − 5\\,00\\,709 = 7\\,295\\).",
        "remediation": "The \\(90\\) is \\(9\\) tens, so the numeral is \\(5\\,00\\,790\\) and \\(5\\,08\\,004 − 5\\,00\\,790 = 7\\,214\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Which is true about \\(6\\,070 × 1\\,000\\)?",
    "options": [
      {
        "text": "It is \\(6\\,070\\) followed by four zeros.",
        "correct": false,
        "feedback": "Chose It is \\(6\\,070\\) followed by four zeros. Wrote one zero for each of the four digits of \\(1\\,000\\), giving \\(6\\,07\\,00\\,000\\), which is \\(6\\,070 × 10\\,000\\). Only its three zeros count: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\).",
        "misconceptionId": "G6-POW10:d8-A"
      },
      {
        "text": "It is \\(67\\) followed by three zeros.",
        "correct": false,
        "feedback": "Chose It is \\(67\\) followed by three zeros. Ignored the zeros inside and at the end of \\(6\\,070\\), leaving \\(67\\), and wrote three zeros after it: \\(67 × 1\\,000 = 67\\,000\\). The zeros of \\(6\\,070\\) stay: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\).",
        "misconceptionId": "G6-POW10:d8-B"
      },
      {
        "text": "It is \\(6\\,070\\) followed by two zeros, as \\(6\\,070\\) ends in a zero.",
        "correct": false,
        "feedback": "Chose It is \\(6\\,070\\) followed by two zeros, as \\(6\\,070\\) ends in a zero. Counted the zero already at the end of \\(6\\,070\\) as one of the three, giving \\(6\\,07\\,000\\), which is \\(6\\,070 × 100\\). All three zeros are added: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\).",
        "misconceptionId": "G6-COUNT:d8-C"
      },
      {
        "text": "It is \\(6\\,070\\) followed by three zeros.",
        "correct": true,
        "feedback": "Correct. \\(1\\,000\\) has three zeros and every digit of \\(6\\,070\\) keeps its place: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\)."
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "In Chapter 3 a power of ten is written with an index.",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d8-A",
        "description": "Chose It is \\(6\\,070\\) followed by four zeros.",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote one zero for each of the four digits of \\(1\\,000\\), giving \\(6\\,07\\,00\\,000\\), which is \\(6\\,070 × 10\\,000\\).",
        "remediation": "Only its three zeros count: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d8-B",
        "description": "Chose It is \\(67\\) followed by three zeros.",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Ignored the zeros inside and at the end of \\(6\\,070\\), leaving \\(67\\), and wrote three zeros after it: \\(67 × 1\\,000 = 67\\,000\\).",
        "remediation": "The zeros of \\(6\\,070\\) stay: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d8-C",
        "description": "Chose It is \\(6\\,070\\) followed by two zeros, as \\(6\\,070\\) ends in a zero.",
        "rootCause": "Counting Off-By-One — Counted the zero already at the end of \\(6\\,070\\) as one of the three, giving \\(6\\,07\\,000\\), which is \\(6\\,070 × 100\\).",
        "remediation": "All three zeros are added: \\(6\\,070 × 1\\,000 = 60\\,70\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A roll lists \\(12\\,50\\,00\\,000\\) voters. How many millions is that?",
    "options": [
      {
        "text": "\\(120\\) million",
        "correct": false,
        "feedback": "Chose \\(120\\) million. Counted only the \\(12\\) crore as \\(12 × 10 = 120\\) million, leaving out the \\(50\\) lakh, but \\(50\\) lakh is another \\(5\\) million.",
        "misconceptionId": "G6-SYSTEMS:d9-A"
      },
      {
        "text": "\\(1\\,250\\) million",
        "correct": false,
        "feedback": "Chose \\(1\\,250\\) million. Read a crore as a hundred million and a lakh as a million, so \\(12 × 100 + 50 = 1\\,250\\), but both are too big.",
        "misconceptionId": "G6-SYSTEMS:d9-B"
      },
      {
        "text": "\\(170\\) million",
        "correct": false,
        "feedback": "Chose \\(170\\) million. Read \\(50\\) lakh as \\(50\\) million, a lakh as a million, so \\(120 + 50 = 170\\), but a lakh is a tenth of a million: \\(50\\) lakh is \\(5\\) million.",
        "misconceptionId": "G6-SYSTEMS:d9-C"
      },
      {
        "text": "\\(125\\) million",
        "correct": true,
        "feedback": "Correct. A crore is \\(10\\) million, so \\(12\\) crore is \\(120\\) million; \\(50\\) lakh is \\(5\\) million; \\(120 + 5 = 125\\) million."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "In Chapter 3 a power of ten is written with an index.",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d9-A",
        "description": "Chose \\(120\\) million",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted only the \\(12\\) crore as \\(12 × 10 = 120\\) million, leaving out the \\(50\\) lakh, but \\(50\\) lakh is another \\(5\\) million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-B",
        "description": "Chose \\(1\\,250\\) million",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read a crore as a hundred million and a lakh as a million, so \\(12 × 100 + 50 = 1\\,250\\), but both are too big.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-C",
        "description": "Chose \\(170\\) million",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(50\\) lakh as \\(50\\) million, a lakh as a million, so \\(120 + 50 = 170\\), but a lakh is a tenth of a million: \\(50\\) lakh is \\(5\\) million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Use the commutative property to find \\(5 × 346 × 2\\).",
    "options": [
      {
        "text": "\\(3\\,406\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,406\\). Worked \\(5 × 2 = 10\\), then put the zero before the last digit of \\(346\\) instead of after it. \\(346 × 10 = 3\\,460\\).",
        "misconceptionId": "G6-WRONGOP:d10-A"
      },
      {
        "text": "\\(2\\,422\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,422\\). Added the multipliers, \\(5 + 2 = 7\\), and worked \\(346 × 7 = 2\\,422\\). Reordering keeps the product: \\(5 × 2 = 10\\), and \\(346 × 10 = 3\\,460\\).",
        "misconceptionId": "G6-OTHER:d10-B"
      },
      {
        "text": "\\(3\\,460\\)",
        "correct": true,
        "feedback": "Correct. Reorder to \\(5 × 2 × 346 = 10 × 346 = 3\\,460\\)."
      },
      {
        "text": "\\(1\\,730\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,730\\). Worked \\(5 × 346 = 1\\,730\\) and left out the factor \\(2\\). Reordering keeps all three factors: \\(1\\,730 × 2 = 3\\,460\\).",
        "misconceptionId": "G6-FACTORS:d10-D"
      }
    ],
    "backward": "The laws of arithmetic used without their names, from Stage 6, extended here past using them without their names.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d10-A",
        "description": "Chose \\(3\\,406\\)",
        "rootCause": "Wrong Operation Substituted — Worked \\(5 × 2 = 10\\), then put the zero before the last digit of \\(346\\) instead of after it.",
        "remediation": "\\(346 × 10 = 3\\,460\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d10-B",
        "description": "Chose \\(2\\,422\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the multipliers, \\(5 + 2 = 7\\), and worked \\(346 × 7 = 2\\,422\\).",
        "remediation": "Reordering keeps the product: \\(5 × 2 = 10\\), and \\(346 × 10 = 3\\,460\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d10-D",
        "description": "Chose \\(1\\,730\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Worked \\(5 × 346 = 1\\,730\\) and left out the factor \\(2\\).",
        "remediation": "Reordering keeps all three factors: \\(1\\,730 × 2 = 3\\,460\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Nearest thousand: which rounding is wrong?",
    "options": [
      {
        "text": "\\(47\\,500\\) to \\(47\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(47\\,500\\) has \\(5\\) in the hundreds place, which is halfway and rounds up to \\(48\\,000\\); \\(47\\,000\\) rounded the halfway case down."
      },
      {
        "text": "\\(58\\,501\\) to \\(59\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(58\\,501\\) to \\(59\\,000\\). Took only exactly \\(500\\) as the point where rounding up starts, so this looked wrong. Any hundreds digit of \\(5\\) or more rounds up, so \\(58\\,501\\) rounds to \\(59\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-ROUND:d11-B"
      },
      {
        "text": "\\(63\\,499\\) to \\(63\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(63\\,499\\) to \\(63\\,000\\). Read the last two digits, \\(99\\), as the ones that decide, so this looked wrong. Only the hundreds digit decides: it is \\(4\\), so \\(63\\,499\\) rounds down to \\(63\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-DIVTEST:d11-C"
      },
      {
        "text": "\\(30\\,999\\) to \\(31\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(30\\,999\\) to \\(31\\,000\\). Looked at the \\(0\\) in the thousands place and kept \\(30\\,000\\), so this looked wrong. The hundreds digit \\(9\\) rounds up, so \\(30\\,999\\) rounds to \\(31\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-PLACEVALUE:d11-D"
      }
    ],
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d11-B",
        "description": "Chose \\(58\\,501\\) to \\(59\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Took only exactly \\(500\\) as the point where rounding up starts, so this looked wrong.",
        "remediation": "Any hundreds digit of \\(5\\) or more rounds up, so \\(58\\,501\\) rounds to \\(59\\,000\\), and that rounding is correct."
      },
      {
        "misconceptionId": "G6-DIVTEST:d11-C",
        "description": "Chose \\(63\\,499\\) to \\(63\\,000\\)",
        "rootCause": "Divisibility Test Misapplied — Read the last two digits, \\(99\\), as the ones that decide, so this looked wrong.",
        "remediation": "Only the hundreds digit decides: it is \\(4\\), so \\(63\\,499\\) rounds down to \\(63\\,000\\), and that rounding is correct."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d11-D",
        "description": "Chose \\(30\\,999\\) to \\(31\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — Looked at the \\(0\\) in the thousands place and kept \\(30\\,000\\), so this looked wrong.",
        "remediation": "The hundreds digit \\(9\\) rounds up, so \\(30\\,999\\) rounds to \\(31\\,000\\), and that rounding is correct."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A got \\(3\\,45\\,600\\) and \\(2\\,18\\,400\\) votes in two districts; B got \\(2\\,75\\,300\\) and \\(2\\,47\\,000\\). A's winning margin?",
    "options": [
      {
        "text": "\\(51\\,700\\) votes",
        "correct": false,
        "feedback": "Chose \\(51\\,700\\) votes. Added B's two counts but dropped the carry of \\(1\\) from \\(5\\,000 + 7\\,000\\) into the ten thousands, so B looked \\(10\\,000\\) short at \\(5\\,12\\,300\\): \\(5\\,64\\,000 − 5\\,12\\,300 = 51\\,700\\).",
        "misconceptionId": "G6-CARRY:d12-A"
      },
      {
        "text": "\\(41\\,700\\) votes",
        "correct": true,
        "feedback": "Correct. A: \\(3\\,45\\,600 + 2\\,18\\,400 = 5\\,64\\,000\\); B: \\(2\\,75\\,300 + 2\\,47\\,000 = 5\\,22\\,300\\); and \\(5\\,64\\,000 − 5\\,22\\,300 = 41\\,700\\) votes."
      },
      {
        "text": "\\(40\\,700\\) votes",
        "correct": false,
        "feedback": "Chose \\(40\\,700\\) votes. Added A's two counts but dropped the carry from \\(600 + 400 = 1\\,000\\), so A looked \\(1\\,000\\) short at \\(5\\,63\\,000\\): \\(5\\,63\\,000 − 5\\,22\\,300 = 40\\,700\\).",
        "misconceptionId": "G6-CARRY:d12-C"
      },
      {
        "text": "\\(70\\,300\\) votes",
        "correct": false,
        "feedback": "Chose \\(70\\,300\\) votes. Subtracted only the first districts, \\(3\\,45\\,600 − 2\\,75\\,300 = 70\\,300\\), and ignored the second districts.",
        "misconceptionId": "G6-PARTIAL:d12-D"
      }
    ],
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d12-A",
        "description": "Chose \\(51\\,700\\) votes",
        "rootCause": "Carry Missed or Doubled When Adding — Added B's two counts but dropped the carry of \\(1\\) from \\(5\\,000 + 7\\,000\\) into the ten thousands, so B looked \\(10\\,000\\) short at \\(5\\,12\\,300\\): \\(5\\,64\\,000 − 5\\,12\\,300 = 51\\,700\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-CARRY:d12-C",
        "description": "Chose \\(40\\,700\\) votes",
        "rootCause": "Carry Missed or Doubled When Adding — Added A's two counts but dropped the carry from \\(600 + 400 = 1\\,000\\), so A looked \\(1\\,000\\) short at \\(5\\,63\\,000\\): \\(5\\,63\\,000 − 5\\,22\\,300 = 40\\,700\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-PARTIAL:d12-D",
        "description": "Chose \\(70\\,300\\) votes",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracted only the first districts, \\(3\\,45\\,600 − 2\\,75\\,300 = 70\\,300\\), and ignored the second districts.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "Seat chart: lakhs \\(4\\), thousands \\(9\\), hundreds \\(6\\); rest \\(0\\). Round to nearest thousand.",
    "options": [
      {
        "text": "\\(4\\,09\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(4\\,09\\,000\\) seats. Cut off the hundreds digit and left the \\(9\\) thousands as they were, instead of rounding up because the hundreds digit \\(6\\) is \\(5\\) or more. \\(4\\,09\\,600\\) rounds up to \\(4\\,10\\,000\\).",
        "misconceptionId": "G6-ROUND:d13-A"
      },
      {
        "text": "\\(4\\,00\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,000\\) seats. Rounded the \\(9\\) thousands up to \\(10\\), wrote the \\(0\\), and forgot to carry the \\(1\\) into the ten thousands place. With the carry, \\(4\\,09\\,600\\) rounds to \\(4\\,10\\,000\\).",
        "misconceptionId": "G6-ROUND:d13-B"
      },
      {
        "text": "\\(4\\,10\\,000\\) seats",
        "correct": true,
        "feedback": "Correct. The chart gives \\(4\\,09\\,600\\); its hundreds digit is \\(6\\), so round up: the \\(9\\) thousands become \\(10\\), carrying into the ten thousands place, giving \\(4\\,10\\,000\\)."
      },
      {
        "text": "\\(4\\,09\\,600\\) seats",
        "correct": false,
        "feedback": "Chose \\(4\\,09\\,600\\) seats. Handed back the chart numeral without rounding it. Rounding to the nearest thousand looks at the hundreds digit \\(6\\), which rounds the \\(9\\) thousands up to give \\(4\\,10\\,000\\).",
        "misconceptionId": "G6-ROUND:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d13-A",
        "description": "Chose \\(4\\,09\\,000\\) seats",
        "rootCause": "Rounding or Significant Figures Error — Cut off the hundreds digit and left the \\(9\\) thousands as they were, instead of rounding up because the hundreds digit \\(6\\) is \\(5\\) or more.",
        "remediation": "\\(4\\,09\\,600\\) rounds up to \\(4\\,10\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d13-B",
        "description": "Chose \\(4\\,00\\,000\\) seats",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(9\\) thousands up to \\(10\\), wrote the \\(0\\), and forgot to carry the \\(1\\) into the ten thousands place.",
        "remediation": "With the carry, \\(4\\,09\\,600\\) rounds to \\(4\\,10\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d13-D",
        "description": "Chose \\(4\\,09\\,600\\) seats",
        "rootCause": "Rounding or Significant Figures Error — Handed back the chart numeral without rounding it.",
        "remediation": "Rounding to the nearest thousand looks at the hundreds digit \\(6\\), which rounds the \\(9\\) thousands up to give \\(4\\,10\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Estimate \\(6\\,812 × 298\\) bulbs. Round each number to its leading digit.",
    "options": [
      {
        "text": "\\(20\\,29\\,976\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(20\\,29\\,976\\) bulbs. Multiplied \\(6\\,812 × 298 = 20\\,29\\,976\\) without rounding, so it is the exact product, not the estimate. Rounding gives \\(7\\,000 × 300 = 21\\,00\\,000\\).",
        "misconceptionId": "G6-WRONGQ:d14-A"
      },
      {
        "text": "\\(21\\,00\\,000\\) bulbs",
        "correct": true,
        "feedback": "Correct. \\(6\\,812\\) rounds to \\(7\\,000\\) and \\(298\\) to \\(300\\), and \\(7\\,000 × 300 = 21\\,00\\,000\\)."
      },
      {
        "text": "\\(12\\,00\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(12\\,00\\,000\\) bulbs. Rounded both numbers down by cutting off digits, giving \\(6\\,000\\) and \\(200\\): \\(6\\,000 × 200 = 12\\,00\\,000\\). Both round up, as \\(812\\) is past half a thousand and \\(98\\) is past half a hundred: \\(7\\,000 × 300 = 21\\,00\\,000\\).",
        "misconceptionId": "G6-ROUND:d14-C"
      },
      {
        "text": "\\(2\\,10\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(2\\,10\\,000\\) bulbs. Rounded \\(298\\) to \\(30\\), a place too far right, instead of \\(300\\): \\(7\\,000 × 30 = 2\\,10\\,000\\). Rounding to the leading digit gives \\(300\\), and \\(7\\,000 × 300 = 21\\,00\\,000\\).",
        "misconceptionId": "G6-ROUND:d14-D"
      }
    ],
    "backward": "Estimating and approximating large numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d14-A",
        "description": "Chose \\(20\\,29\\,976\\) bulbs",
        "rootCause": "Wrong Value Reported — Multiplied \\(6\\,812 × 298 = 20\\,29\\,976\\) without rounding, so it is the exact product, not the estimate.",
        "remediation": "Rounding gives \\(7\\,000 × 300 = 21\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d14-C",
        "description": "Chose \\(12\\,00\\,000\\) bulbs",
        "rootCause": "Rounding or Significant Figures Error — Rounded both numbers down by cutting off digits, giving \\(6\\,000\\) and \\(200\\): \\(6\\,000 × 200 = 12\\,00\\,000\\).",
        "remediation": "Both round up, as \\(812\\) is past half a thousand and \\(98\\) is past half a hundred: \\(7\\,000 × 300 = 21\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d14-D",
        "description": "Chose \\(2\\,10\\,000\\) bulbs",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(298\\) to \\(30\\), a place too far right, instead of \\(300\\): \\(7\\,000 × 30 = 2\\,10\\,000\\).",
        "remediation": "Rounding to the leading digit gives \\(300\\), and \\(7\\,000 × 300 = 21\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Roll A: \\(2\\,47\\,50\\,000\\) voters. Roll B: \\(1\\,05\\,50\\,000\\) voters. Write the total with international commas.",
    "options": [
      {
        "text": "\\(35\\,300\\,000\\) voters",
        "correct": true,
        "feedback": "Correct. \\(2\\,47\\,50\\,000 + 1\\,05\\,50\\,000 = 3\\,53\\,00\\,000\\), since the two \\(50\\) thousands carry a lakh. In threes from the right: \\(35\\,300\\,000\\) voters."
      },
      {
        "text": "\\(3\\,53\\,00\\,000\\) voters",
        "correct": false,
        "feedback": "Chose \\(3\\,53\\,00\\,000\\) voters. Added the two Indian numerals correctly but never changed the commas, so the total \\(3\\,53\\,00\\,000\\) keeps the Indian grouping.",
        "misconceptionId": "G6-SYSTEMS:d15-B"
      },
      {
        "text": "\\(35\\,200\\,000\\) voters",
        "correct": false,
        "feedback": "Chose \\(35\\,200\\,000\\) voters. Added column by column but left out the carry of \\(1\\) lakh, when \\(50\\) thousand + \\(50\\) thousand made \\(100\\) thousand, so the total came to \\(3\\,52\\,00\\,000\\) before regrouping.",
        "misconceptionId": "G6-SYSTEMS:d15-C"
      },
      {
        "text": "\\(353\\,000\\,000\\) voters",
        "correct": false,
        "feedback": "Chose \\(353\\,000\\,000\\) voters. Joined the \\(3\\) and the \\(53\\) of the total \\(3\\,53\\,00\\,000\\) into \\(353\\) and added million, but \\(3\\,53\\,00\\,000\\) is only \\(35\\,300\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d15-B",
        "description": "Chose \\(3\\,53\\,00\\,000\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Added the two Indian numerals correctly but never changed the commas, so the total \\(3\\,53\\,00\\,000\\) keeps the Indian grouping.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-C",
        "description": "Chose \\(35\\,200\\,000\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Added column by column but left out the carry of \\(1\\) lakh, when \\(50\\) thousand + \\(50\\) thousand made \\(100\\) thousand, so the total came to \\(3\\,52\\,00\\,000\\) before regrouping.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-D",
        "description": "Chose \\(353\\,000\\,000\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Joined the \\(3\\) and the \\(53\\) of the total \\(3\\,53\\,00\\,000\\) into \\(353\\) and added million, but \\(3\\,53\\,00\\,000\\) is only \\(35\\,300\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Marks every \\(125\\) from \\(3\\,000\\). Which number is \\(14\\) steps from \\(3\\,000\\)?",
    "options": [
      {
        "text": "\\(3\\,014\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,014\\). Added \\(14\\) to \\(3\\,000\\), counting the steps as ones. Each step is \\(125\\), so \\(14\\) steps add \\(14 × 125 = 1\\,750\\), and \\(3\\,000 + 1\\,750 = 4\\,750\\).",
        "misconceptionId": "G6-STEPCOUNT:d16-A"
      },
      {
        "text": "\\(4\\,625\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,625\\). Counted \\(13\\) steps by taking the start mark as the first step: \\(13 × 125 = 1\\,625\\) and \\(3\\,000 + 1\\,625 = 4\\,625\\). Fourteen steps need \\(14 × 125 = 1\\,750\\).",
        "misconceptionId": "G6-NUMLINE:d16-B"
      },
      {
        "text": "\\(1\\,750\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,750\\). Worked \\(14 × 125 = 1\\,750\\) and gave the distance, leaving out the starting mark. The number is \\(3\\,000 + 1\\,750 = 4\\,750\\).",
        "misconceptionId": "G6-NUMLINE:d16-C"
      },
      {
        "text": "\\(4\\,750\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × 125 = 1\\,250 + 500 = 1\\,750\\), and \\(3\\,000 + 1\\,750 = 4\\,750\\)."
      }
    ],
    "backward": "Placing a four-digit number on an empty line, from Stage 6.",
    "forward": "In Chapter 2 the number line runs left of zero.",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d16-A",
        "description": "Chose \\(3\\,014\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(14\\) to \\(3\\,000\\), counting the steps as ones.",
        "remediation": "Each step is \\(125\\), so \\(14\\) steps add \\(14 × 125 = 1\\,750\\), and \\(3\\,000 + 1\\,750 = 4\\,750\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d16-B",
        "description": "Chose \\(4\\,625\\)",
        "rootCause": "Number Line Reading Error — Counted \\(13\\) steps by taking the start mark as the first step: \\(13 × 125 = 1\\,625\\) and \\(3\\,000 + 1\\,625 = 4\\,625\\).",
        "remediation": "Fourteen steps need \\(14 × 125 = 1\\,750\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d16-C",
        "description": "Chose \\(1\\,750\\)",
        "rootCause": "Number Line Reading Error — Worked \\(14 × 125 = 1\\,750\\) and gave the distance, leaving out the starting mark.",
        "remediation": "The number is \\(3\\,000 + 1\\,750 = 4\\,750\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number fits \\(6\\,50\\,000\\) \\(&gt;\\) ___ \\(&gt;\\) \\(6\\,49\\,000\\)?",
    "options": [
      {
        "text": "\\(6\\,49\\,500\\) tickets",
        "correct": true,
        "feedback": "Correct. It must be below \\(6\\,50\\,000\\) and above \\(6\\,49\\,000\\); \\(6\\,49\\,500\\) is both."
      },
      {
        "text": "\\(6\\,50\\,000\\) tickets",
        "correct": false,
        "feedback": "Chose \\(6\\,50\\,000\\) tickets. Treated the sign as allowing equal and took the upper number, \\(6\\,50\\,000\\). The sign \\(&gt;\\) means strictly greater, so \\(6\\,50\\,000\\) is not greater than itself and cannot be the number.",
        "misconceptionId": "G6-SIGN:d17-B"
      },
      {
        "text": "\\(6\\,51\\,000\\) tickets",
        "correct": false,
        "feedback": "Chose \\(6\\,51\\,000\\) tickets. Read the first sign backwards, as if it said ___ is greater than \\(6\\,50\\,000\\), and chose a number above it. The first sign says \\(6\\,50\\,000\\) is greater than the number, so it must be below \\(6\\,50\\,000\\).",
        "misconceptionId": "G6-SIGN:d17-C"
      },
      {
        "text": "\\(6\\,48\\,900\\) tickets",
        "correct": false,
        "feedback": "Chose \\(6\\,48\\,900\\) tickets. Read the second sign backwards, as if it said ___ is less than \\(6\\,49\\,000\\), and chose a number below it. The second sign says the number is greater than \\(6\\,49\\,000\\), so it must be above \\(6\\,49\\,000\\).",
        "misconceptionId": "G6-SIGN:d17-D"
      }
    ],
    "backward": "The greater than and less than signs, from Stage 6.",
    "forward": "In Chapter 2 the number line runs left of zero.",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d17-B",
        "description": "Chose \\(6\\,50\\,000\\) tickets",
        "rootCause": "Sign Error (Negative Numbers) — Treated the sign as allowing equal and took the upper number, \\(6\\,50\\,000\\).",
        "remediation": "The sign \\(&gt;\\) means strictly greater, so \\(6\\,50\\,000\\) is not greater than itself and cannot be the number."
      },
      {
        "misconceptionId": "G6-SIGN:d17-C",
        "description": "Chose \\(6\\,51\\,000\\) tickets",
        "rootCause": "Sign Error (Negative Numbers) — Read the first sign backwards, as if it said ___ is greater than \\(6\\,50\\,000\\), and chose a number above it.",
        "remediation": "The first sign says \\(6\\,50\\,000\\) is greater than the number, so it must be below \\(6\\,50\\,000\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d17-D",
        "description": "Chose \\(6\\,48\\,900\\) tickets",
        "rootCause": "Sign Error (Negative Numbers) — Read the second sign backwards, as if it said ___ is less than \\(6\\,49\\,000\\), and chose a number below it.",
        "remediation": "The second sign says the number is greater than \\(6\\,49\\,000\\), so it must be above \\(6\\,49\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A machine makes \\(4\\,850\\) tablets hourly. Reasonable estimate for \\(8\\) hours daily over \\(31\\) days?",
    "options": [
      {
        "text": "about \\(15\\,00\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose about \\(15\\,00\\,000\\) tablets. Rounded \\(8\\) hours up to \\(10\\) as if rounding to the nearest ten, then \\(5\\,000 × 10 × 30 = 15\\,00\\,000\\); \\(8\\) is already a single digit and stays \\(8\\).",
        "misconceptionId": "G6-ROUND:d18-A"
      },
      {
        "text": "about \\(9\\,60\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose about \\(9\\,60\\,000\\) tablets. Rounded \\(4\\,850\\) down to \\(4\\,000\\) by keeping only the first digit: \\(4\\,000 × 8 × 30 = 9\\,60\\,000\\); \\(4\\,850\\) is nearer \\(5\\,000\\).",
        "misconceptionId": "G6-ROUND:d18-B"
      },
      {
        "text": "about \\(1\\,20\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose about \\(1\\,20\\,000\\) tablets. Kept only the tens digit of \\(31\\) days, using \\(3\\) instead of \\(30\\): \\(5\\,000 × 8 × 3 = 1\\,20\\,000\\); \\(31\\) rounds to \\(30\\).",
        "misconceptionId": "G6-ROUND:d18-C"
      },
      {
        "text": "about \\(12\\,00\\,000\\) tablets",
        "correct": true,
        "feedback": "Correct. \\(4\\,850\\) rounds to \\(5\\,000\\) and \\(31\\) to \\(30\\), so \\(5\\,000 × 8 = 40\\,000\\) a day and \\(40\\,000 × 30 = 12\\,00\\,000\\); the exact total is \\(12\\,02\\,800\\)."
      }
    ],
    "backward": "Estimating and approximating large numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d18-A",
        "description": "Chose about \\(15\\,00\\,000\\) tablets",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(8\\) hours up to \\(10\\) as if rounding to the nearest ten, then \\(5\\,000 × 10 × 30 = 15\\,00\\,000\\); \\(8\\) is already a single digit and stays \\(8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-B",
        "description": "Chose about \\(9\\,60\\,000\\) tablets",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4\\,850\\) down to \\(4\\,000\\) by keeping only the first digit: \\(4\\,000 × 8 × 30 = 9\\,60\\,000\\); \\(4\\,850\\) is nearer \\(5\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-C",
        "description": "Chose about \\(1\\,20\\,000\\) tablets",
        "rootCause": "Rounding or Significant Figures Error — Kept only the tens digit of \\(31\\) days, using \\(3\\) instead of \\(30\\): \\(5\\,000 × 8 × 3 = 1\\,20\\,000\\); \\(31\\) rounds to \\(30\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "Write the number after \\(4\\,09\\,99\\,999\\) in expanded form.",
    "options": [
      {
        "text": "\\(4\\,00\\,00\\,000 + 1\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,00\\,000 + 1\\,00\\,000\\). Put the carried \\(1\\) in the lakhs place instead of the ten lakhs place, one place too far right, so \\(4\\,00\\,00\\,000 + 1\\,00\\,000 = 4\\,01\\,00\\,000\\). The carry runs through the nines into the ten lakhs place: \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d19-A"
      },
      {
        "text": "\\(4\\,00\\,00\\,000 + 10\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\,09\\,99\\,999 + 1 = 4\\,10\\,00\\,000\\), whose non-zero digits are \\(4\\) in the crores place and \\(1\\) in the ten lakhs place, so \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\)."
      },
      {
        "text": "\\(4\\,00\\,00\\,000 + 10\\,00\\,000 + 1\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,00\\,000 + 10\\,00\\,000 + 1\\). Kept the \\(1\\) that was added at the ones end as well as carrying it, so it counted twice and the sum is \\(4\\,10\\,00\\,001\\). All six 9s turn to \\(0\\), leaving no \\(1\\) in the ones place: \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\).",
        "misconceptionId": "G6-CARRY:d19-C"
      },
      {
        "text": "\\(4\\,00\\,00\\,000 + 1\\,00\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,00\\,000 + 1\\,00\\,00\\,000\\). Carried the \\(1\\) past the \\(0\\) into the crores place, so the sum is \\(5\\,00\\,00\\,000\\). The \\(1\\) stops in the ten lakhs place, where the \\(0\\) becomes \\(1\\): \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d19-A",
        "description": "Chose \\(4\\,00\\,00\\,000 + 1\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Put the carried \\(1\\) in the lakhs place instead of the ten lakhs place, one place too far right, so \\(4\\,00\\,00\\,000 + 1\\,00\\,000 = 4\\,01\\,00\\,000\\).",
        "remediation": "The carry runs through the nines into the ten lakhs place: \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d19-C",
        "description": "Chose \\(4\\,00\\,00\\,000 + 10\\,00\\,000 + 1\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Kept the \\(1\\) that was added at the ones end as well as carrying it, so it counted twice and the sum is \\(4\\,10\\,00\\,001\\).",
        "remediation": "All six 9s turn to \\(0\\), leaving no \\(1\\) in the ones place: \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-D",
        "description": "Chose \\(4\\,00\\,00\\,000 + 1\\,00\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Carried the \\(1\\) past the \\(0\\) into the crores place, so the sum is \\(5\\,00\\,00\\,000\\).",
        "remediation": "The \\(1\\) stops in the ten lakhs place, where the \\(0\\) becomes \\(1\\): \\(4\\,00\\,00\\,000 + 10\\,00\\,000 = 4\\,10\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Compare \\(7\\,000 × 1\\,000\\) with \\(700 × 1\\,00\\,000\\). How do they compare?",
    "options": [
      {
        "text": "The first is ten times the second.",
        "correct": false,
        "feedback": "Chose The first is ten times the second. Compared only the first numbers, \\(7\\,000\\) and \\(700\\), and found \\(7\\,000\\) is ten times \\(700\\). The multipliers differ too: \\(70\\,00\\,000\\) and \\(7\\,00\\,00\\,000\\) show the second is ten times the first.",
        "misconceptionId": "G6-PLACEVALUE:d20-A"
      },
      {
        "text": "The two are equal.",
        "correct": false,
        "feedback": "Chose The two are equal. Compared only the digit \\(7\\) in each and ignored the zeros, so both looked like \\(7\\). Their sizes are \\(70\\,00\\,000\\) and \\(7\\,00\\,00\\,000\\), which are not equal.",
        "misconceptionId": "G6-COMPARE:d20-B"
      },
      {
        "text": "The second is ten times the first.",
        "correct": true,
        "feedback": "Correct. \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\) and \\(700 × 1\\,00\\,000 = 7\\,00\\,00\\,000\\), and \\(7\\,00\\,00\\,000\\) is \\(70\\,00\\,000\\) with one more zero."
      },
      {
        "text": "The second is a hundred times the first.",
        "correct": false,
        "feedback": "Chose The second is a hundred times the first. Compared only the multipliers, \\(1\\,00\\,000\\) and \\(1\\,000\\), and found \\(1\\,00\\,000 ÷ 1\\,000 = 100\\). The first numbers differ too: \\(7\\,000\\) is ten times \\(700\\), so the gap is ten.",
        "misconceptionId": "G6-COMPARE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d20-A",
        "description": "Chose The first is ten times the second.",
        "rootCause": "Place Value Confused (Digit Value) — Compared only the first numbers, \\(7\\,000\\) and \\(700\\), and found \\(7\\,000\\) is ten times \\(700\\).",
        "remediation": "The multipliers differ too: \\(70\\,00\\,000\\) and \\(7\\,00\\,00\\,000\\) show the second is ten times the first."
      },
      {
        "misconceptionId": "G6-COMPARE:d20-B",
        "description": "Chose The two are equal.",
        "rootCause": "Values Not Actually Compared — Compared only the digit \\(7\\) in each and ignored the zeros, so both looked like \\(7\\).",
        "remediation": "Their sizes are \\(70\\,00\\,000\\) and \\(7\\,00\\,00\\,000\\), which are not equal."
      },
      {
        "misconceptionId": "G6-COMPARE:d20-D",
        "description": "Chose The second is a hundred times the first.",
        "rootCause": "Values Not Actually Compared — Compared only the multipliers, \\(1\\,00\\,000\\) and \\(1\\,000\\), and found \\(1\\,00\\,000 ÷ 1\\,000 = 100\\).",
        "remediation": "The first numbers differ too: \\(7\\,000\\) is ten times \\(700\\), so the gap is ten."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Write thirty five lakh two thousand and forty with international commas.",
    "options": [
      {
        "text": "\\(35\\,02\\,040\\)",
        "correct": false,
        "feedback": "Chose \\(35\\,02\\,040\\). Wrote the Indian numeral and stopped, \\(35\\,02\\,040\\), but the question asks for international commas: groups of three from the right.",
        "misconceptionId": "G6-SYSTEMS:d21-A"
      },
      {
        "text": "\\(3\\,502\\,040\\)",
        "correct": true,
        "feedback": "Correct. Thirty five lakh two thousand and forty is \\(35\\,02\\,040\\); in threes from the right, \\(3\\,502\\,040\\)."
      },
      {
        "text": "\\(3\\,520\\,040\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,520\\,040\\). Put the \\(2\\) of two thousand in the ten thousands place, writing \\(20\\) thousand, but two thousand is \\(2\\,000\\): the thousands group is \\(02\\).",
        "misconceptionId": "G6-PLACEVALUE:d21-C"
      },
      {
        "text": "\\(3\\,502\\,400\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,502\\,400\\). Put the \\(4\\) of forty in the hundreds place, writing \\(400\\), but forty is \\(4\\) tens: the last three digits are \\(040\\).",
        "misconceptionId": "G6-PLACEVALUE:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d21-A",
        "description": "Chose \\(35\\,02\\,040\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the Indian numeral and stopped, \\(35\\,02\\,040\\), but the question asks for international commas: groups of three from the right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d21-C",
        "description": "Chose \\(3\\,520\\,040\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(2\\) of two thousand in the ten thousands place, writing \\(20\\) thousand, but two thousand is \\(2\\,000\\): the thousands group is \\(02\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d21-D",
        "description": "Chose \\(3\\,502\\,400\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(4\\) of forty in the hundreds place, writing \\(400\\), but forty is \\(4\\) tens: the last three digits are \\(040\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Use the distributive property to find \\(6 × 1\\,498\\).",
    "options": [
      {
        "text": "\\(8\\,988\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,498 = 1\\,500 − 2\\), so \\(6 × 1\\,498 = 6 × 1\\,500 − 6 × 2 = 9\\,000 − 12 = 8\\,988\\)."
      },
      {
        "text": "\\(8\\,998\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,998\\). Took \\(2\\) off \\(9\\,000\\) without multiplying it by \\(6\\): \\(9\\,000 − 2 = 8\\,998\\). The \\(2\\) comes off six times: \\(6 × 2 = 12\\) and \\(9\\,000 − 12 = 8\\,988\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(9\\,012\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,012\\). Wrote \\(1\\,498\\) as \\(1\\,500 − 2\\) but added the correction: \\(6 × 1\\,500 = 9\\,000\\) and \\(9\\,000 + 12 = 9\\,012\\). The \\(2\\) was taken off, so \\(6 × 2 = 12\\) comes off: \\(9\\,000 − 12 = 8\\,988\\).",
        "misconceptionId": "G6-OTHER:d22-C"
      },
      {
        "text": "\\(9\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,000\\). Rounded \\(1\\,498\\) up to \\(1\\,500\\) and stopped: \\(6 × 1\\,500 = 9\\,000\\). The rounding added \\(6 × 2 = 12\\) too much, so \\(9\\,000 − 12 = 8\\,988\\).",
        "misconceptionId": "G6-ROUND:d22-D"
      }
    ],
    "backward": "The laws of arithmetic used without their names, from Stage 6, extended here past using them without their names.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d22-B",
        "description": "Chose \\(8\\,998\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(2\\) off \\(9\\,000\\) without multiplying it by \\(6\\): \\(9\\,000 − 2 = 8\\,998\\).",
        "remediation": "The \\(2\\) comes off six times: \\(6 × 2 = 12\\) and \\(9\\,000 − 12 = 8\\,988\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d22-C",
        "description": "Chose \\(9\\,012\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote \\(1\\,498\\) as \\(1\\,500 − 2\\) but added the correction: \\(6 × 1\\,500 = 9\\,000\\) and \\(9\\,000 + 12 = 9\\,012\\).",
        "remediation": "The \\(2\\) was taken off, so \\(6 × 2 = 12\\) comes off: \\(9\\,000 − 12 = 8\\,988\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d22-D",
        "description": "Chose \\(9\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1\\,498\\) up to \\(1\\,500\\) and stopped: \\(6 × 1\\,500 = 9\\,000\\).",
        "remediation": "The rounding added \\(6 × 2 = 12\\) too much, so \\(9\\,000 − 12 = 8\\,988\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round each to the nearest thousand, then list smallest first: \\(40\\,700\\); \\(35\\,500\\); \\(39\\,499\\); \\(37\\,600\\).",
    "options": [
      {
        "text": "\\(35\\,000\\); \\(37\\,000\\); \\(39\\,000\\); \\(40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(35\\,000\\); \\(37\\,000\\); \\(39\\,000\\); \\(40\\,000\\). Cut off the digits after the thousands place for every number, so \\(35\\,500\\) became \\(35\\,000\\) and \\(40\\,700\\) became \\(40\\,000\\). Rounding looks at the hundreds digit: \\(5\\) or more rounds up, so \\(35\\,500\\) is \\(36\\,000\\) and \\(40\\,700\\) is \\(41\\,000\\).",
        "misconceptionId": "G6-PLACEVALUE:d23-A"
      },
      {
        "text": "\\(35\\,000\\); \\(38\\,000\\); \\(39\\,000\\); \\(41\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(35\\,000\\); \\(38\\,000\\); \\(39\\,000\\); \\(41\\,000\\). Rounded the halfway number \\(35\\,500\\) down to \\(35\\,000\\) and rounded the others correctly. A hundreds digit of \\(5\\) rounds up, so \\(35\\,500\\) becomes \\(36\\,000\\).",
        "misconceptionId": "G6-ROUND:d23-B"
      },
      {
        "text": "\\(36\\,000\\); \\(38\\,000\\); \\(39\\,000\\); \\(41\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(40\\,700\\) to \\(41\\,000\\); \\(35\\,500\\) to \\(36\\,000\\); \\(39\\,499\\) to \\(39\\,000\\); \\(37\\,600\\) to \\(38\\,000\\); smallest first is \\(36\\,000\\); \\(38\\,000\\); \\(39\\,000\\); \\(41\\,000\\)."
      },
      {
        "text": "\\(41\\,000\\); \\(39\\,000\\); \\(38\\,000\\); \\(36\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(41\\,000\\); \\(39\\,000\\); \\(38\\,000\\); \\(36\\,000\\). Rounded each number correctly but listed them from greatest to smallest, which is descending order. Smallest first starts at \\(36\\,000\\) and ends at \\(41\\,000\\).",
        "misconceptionId": "G6-ROUND:d23-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d23-A",
        "description": "Chose \\(35\\,000\\); \\(37\\,000\\); \\(39\\,000\\); \\(40\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — Cut off the digits after the thousands place for every number, so \\(35\\,500\\) became \\(35\\,000\\) and \\(40\\,700\\) became \\(40\\,000\\).",
        "remediation": "Rounding looks at the hundreds digit: \\(5\\) or more rounds up, so \\(35\\,500\\) is \\(36\\,000\\) and \\(40\\,700\\) is \\(41\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d23-B",
        "description": "Chose \\(35\\,000\\); \\(38\\,000\\); \\(39\\,000\\); \\(41\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway number \\(35\\,500\\) down to \\(35\\,000\\) and rounded the others correctly.",
        "remediation": "A hundreds digit of \\(5\\) rounds up, so \\(35\\,500\\) becomes \\(36\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d23-D",
        "description": "Chose \\(41\\,000\\); \\(39\\,000\\); \\(38\\,000\\); \\(36\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded each number correctly but listed them from greatest to smallest, which is descending order.",
        "remediation": "Smallest first starts at \\(36\\,000\\) and ends at \\(41\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A petrol tank holds \\(3\\,500\\) kilolitres. It has \\(25\\,40\\,000\\) litres; \\(3\\) tankers of \\(24\\,000\\) litres each arrive. Litres of space left?",
    "options": [
      {
        "text": "\\(10\\,32\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(10\\,32\\,000\\) litres of petrol. Took the tankers' \\(72\\,000\\) litres away from the contents instead of adding them: \\(25\\,40\\,000 − 72\\,000 = 24\\,68\\,000\\) and \\(35\\,00\\,000 − 24\\,68\\,000 = 10\\,32\\,000\\).",
        "misconceptionId": "G6-OPSWAP:d24-A"
      },
      {
        "text": "\\(9\\,60\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(9\\,60\\,000\\) litres of petrol. Subtracted the tank's current litres from its capacity and ignored the three tankers: \\(35\\,00\\,000 − 25\\,40\\,000 = 9\\,60\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-B"
      },
      {
        "text": "\\(9\\,36\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(9\\,36\\,000\\) litres of petrol. Added only one tanker's \\(24\\,000\\) litres: \\(25\\,40\\,000 + 24\\,000 = 25\\,64\\,000\\) and \\(35\\,00\\,000 − 25\\,64\\,000 = 9\\,36\\,000\\).",
        "misconceptionId": "G6-PARTIAL:d24-C"
      },
      {
        "text": "\\(8\\,88\\,000\\) litres of petrol",
        "correct": true,
        "feedback": "Correct. \\(3\\,500 × 1\\,000 = 35\\,00\\,000\\) litres of capacity; \\(3 × 24\\,000 = 72\\,000\\); \\(25\\,40\\,000 + 72\\,000 = 26\\,12\\,000\\); \\(35\\,00\\,000 − 26\\,12\\,000 = 8\\,88\\,000\\) litres."
      }
    ],
    "backward": "Converting between metric units, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d24-A",
        "description": "Chose \\(10\\,32\\,000\\) litres of petrol",
        "rootCause": "Wrong Operation Substituted — Took the tankers' \\(72\\,000\\) litres away from the contents instead of adding them: \\(25\\,40\\,000 − 72\\,000 = 24\\,68\\,000\\) and \\(35\\,00\\,000 − 24\\,68\\,000 = 10\\,32\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-B",
        "description": "Chose \\(9\\,60\\,000\\) litres of petrol",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the tank's current litres from its capacity and ignored the three tankers: \\(35\\,00\\,000 − 25\\,40\\,000 = 9\\,60\\,000\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PARTIAL:d24-C",
        "description": "Chose \\(9\\,36\\,000\\) litres of petrol",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Added only one tanker's \\(24\\,000\\) litres: \\(25\\,40\\,000 + 24\\,000 = 25\\,64\\,000\\) and \\(35\\,00\\,000 − 25\\,64\\,000 = 9\\,36\\,000\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "Write \\(1\\) more than \\(5\\,07\\,99\\,999\\) in expanded form.",
    "options": [
      {
        "text": "\\(5\\,00\\,00\\,000 + 7\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,00\\,000 + 7\\,00\\,000\\). Turned the nines to zeros but left the lakhs digit \\(7\\) unchanged, dropping the carry, so the sum is \\(5\\,07\\,00\\,000\\). The carry makes the \\(7\\) an \\(8\\): \\(5\\,00\\,00\\,000 + 8\\,00\\,000 = 5\\,08\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r1-A"
      },
      {
        "text": "\\(5\\,00\\,00\\,000 + 80\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,00\\,000 + 80\\,00\\,000\\). Valued the new \\(8\\) as \\(8\\) ten lakh, one zero too many, so the sum is \\(5\\,80\\,00\\,000\\). The \\(8\\) is in the lakhs place, so it is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r1-B"
      },
      {
        "text": "\\(5\\,00\\,00\\,000 + 8\\,00\\,000 + 1\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,00\\,000 + 8\\,00\\,000 + 1\\). Counted the \\(1\\) that was added at the ones end a second time, so the sum is \\(5\\,08\\,00\\,001\\). The five 9s all turn to \\(0\\), leaving no \\(1\\) in the ones place.",
        "misconceptionId": "G6-DOUBLE:r1-C"
      },
      {
        "text": "\\(5\\,00\\,00\\,000 + 8\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\,07\\,99\\,999 + 1 = 5\\,08\\,00\\,000\\), whose non-zero digits are \\(5\\) in the crores place and \\(8\\) in the lakhs place, so \\(5\\,00\\,00\\,000 + 8\\,00\\,000 = 5\\,08\\,00\\,000\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a numeral as an expanded sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r1-A",
        "description": "Chose \\(5\\,00\\,00\\,000 + 7\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Turned the nines to zeros but left the lakhs digit \\(7\\) unchanged, dropping the carry, so the sum is \\(5\\,07\\,00\\,000\\).",
        "remediation": "The carry makes the \\(7\\) an \\(8\\): \\(5\\,00\\,00\\,000 + 8\\,00\\,000 = 5\\,08\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r1-B",
        "description": "Chose \\(5\\,00\\,00\\,000 + 80\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Valued the new \\(8\\) as \\(8\\) ten lakh, one zero too many, so the sum is \\(5\\,80\\,00\\,000\\).",
        "remediation": "The \\(8\\) is in the lakhs place, so it is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:r1-C",
        "description": "Chose \\(5\\,00\\,00\\,000 + 8\\,00\\,000 + 1\\)",
        "rootCause": "Number Counted Twice or Left Out — Counted the \\(1\\) that was added at the ones end a second time, so the sum is \\(5\\,08\\,00\\,001\\).",
        "remediation": "The five 9s all turn to \\(0\\), leaving no \\(1\\) in the ones place."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Compare \\(4\\,500 × 1\\,000\\) with \\(45 × 10\\,000\\). How do they compare?",
    "options": [
      {
        "text": "The first is a thousand times the second.",
        "correct": false,
        "feedback": "Chose The first is a thousand times the second. Multiplied the two gaps instead of combining them: \\(4\\,500\\) is \\(100\\) times \\(45\\) and \\(10\\,000\\) is \\(10\\) times \\(1\\,000\\), so \\(100 × 10 = 1\\,000\\). The gaps work against each other: \\(100 ÷ 10 = 10\\).",
        "misconceptionId": "G6-RULE:r2-A"
      },
      {
        "text": "The first is ten times the second.",
        "correct": true,
        "feedback": "Correct. \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\) and \\(45 × 10\\,000 = 4\\,50\\,000\\), and \\(45\\,00\\,000\\) is \\(4\\,50\\,000\\) with one more zero."
      },
      {
        "text": "The second is a hundred times the first.",
        "correct": false,
        "feedback": "Chose The second is a hundred times the first. Turned the ratio of the first numbers upside down, reading \\(4\\,500 ÷ 45 = 100\\) as the second over the first. Working both products out gives \\(45\\,00\\,000\\) and \\(4\\,50\\,000\\), so the first is the larger.",
        "misconceptionId": "G6-NEGATIVE:r2-C"
      },
      {
        "text": "The second is ten times the first.",
        "correct": false,
        "feedback": "Chose The second is ten times the first. Took the longer multiplier, \\(10\\,000\\), to give the bigger product and ignored the first numbers. Working it out gives \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\) and \\(45 × 10\\,000 = 4\\,50\\,000\\), so the first is larger.",
        "misconceptionId": "G6-COMPARE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two products of a number and a power of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r2-A",
        "description": "Chose The first is a thousand times the second.",
        "rootCause": "Sequence Rule Misread — Multiplied the two gaps instead of combining them: \\(4\\,500\\) is \\(100\\) times \\(45\\) and \\(10\\,000\\) is \\(10\\) times \\(1\\,000\\), so \\(100 × 10 = 1\\,000\\).",
        "remediation": "The gaps work against each other: \\(100 ÷ 10 = 10\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r2-C",
        "description": "Chose The second is a hundred times the first.",
        "rootCause": "Negative Number Error (Temperature) — Turned the ratio of the first numbers upside down, reading \\(4\\,500 ÷ 45 = 100\\) as the second over the first.",
        "remediation": "Working both products out gives \\(45\\,00\\,000\\) and \\(4\\,50\\,000\\), so the first is the larger."
      },
      {
        "misconceptionId": "G6-COMPARE:r2-D",
        "description": "Chose The second is ten times the first.",
        "rootCause": "Values Not Actually Compared — Took the longer multiplier, \\(10\\,000\\), to give the bigger product and ignored the first numbers.",
        "remediation": "Working it out gives \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\) and \\(45 × 10\\,000 = 4\\,50\\,000\\), so the first is larger."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A state has fifty lakh nine thousand and five people. Write it with international commas.",
    "options": [
      {
        "text": "\\(50\\,009\\,005\\) people",
        "correct": false,
        "feedback": "Chose \\(50\\,009\\,005\\) people. Read fifty lakh as fifty million, a lakh as a million, so the number has eight digits, but \\(50\\) lakh is \\(5\\) million.",
        "misconceptionId": "G6-SYSTEMS:r3-A"
      },
      {
        "text": "\\(5\\,000\\,095\\) people",
        "correct": false,
        "feedback": "Chose \\(5\\,000\\,095\\) people. Joined nine and five into \\(95\\), leaving out the word thousand, so \\(5\\,000\\,000 + 95 = 5\\,000\\,095\\), but nine thousand is \\(9\\,000\\) and the five is a separate \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(5\\,009\\,005\\) people",
        "correct": true,
        "feedback": "Correct. Fifty lakh nine thousand and five is \\(50\\,09\\,005\\); in threes from the right, \\(5\\,009\\,005\\) people."
      },
      {
        "text": "\\(509\\,005\\) people",
        "correct": false,
        "feedback": "Chose \\(509\\,005\\) people. Read fifty lakh as \\(5\\) lakh, dropping its zero, so \\(5\\,00\\,000 + 9\\,005 = 509\\,005\\), but fifty lakh is \\(50\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing Indian words with international commas.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r3-A",
        "description": "Chose \\(50\\,009\\,005\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read fifty lakh as fifty million, a lakh as a million, so the number has eight digits, but \\(50\\) lakh is \\(5\\) million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose \\(5\\,000\\,095\\) people",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Joined nine and five into \\(95\\), leaving out the word thousand, so \\(5\\,000\\,000 + 95 = 5\\,000\\,095\\), but nine thousand is \\(9\\,000\\) and the five is a separate \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r3-D",
        "description": "Chose \\(509\\,005\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read fifty lakh as \\(5\\) lakh, dropping its zero, so \\(5\\,00\\,000 + 9\\,005 = 509\\,005\\), but fifty lakh is \\(50\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Use the distributive property: \\(5\\) ladders of \\(1\\,996\\) rungs. How many rungs?",
    "options": [
      {
        "text": "\\(9\\,980\\) rungs",
        "correct": true,
        "feedback": "Correct. \\(1\\,996 = 2\\,000 − 4\\), so \\(5 × 1\\,996 = 5 × 2\\,000 − 5 × 4 = 10\\,000 − 20 = 9\\,980\\) rungs."
      },
      {
        "text": "\\(10\\,000\\) rungs",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\) rungs. Rounded \\(1\\,996\\) up to \\(2\\,000\\) and stopped: \\(5 × 2\\,000 = 10\\,000\\). The rounding added \\(5 × 4 = 20\\) too many, so \\(10\\,000 − 20 = 9\\,980\\).",
        "misconceptionId": "G6-ROUND:r4-B"
      },
      {
        "text": "\\(9\\,500\\) rungs",
        "correct": false,
        "feedback": "Chose \\(9\\,500\\) rungs. Split \\(1\\,996\\) as \\(1\\,900 + 96\\) and multiplied only the first part: \\(5 × 1\\,900 = 9\\,500\\). The \\(96\\) needs \\(5 × 96 = 480\\), and \\(9\\,500 + 480 = 9\\,980\\).",
        "misconceptionId": "G6-PARTIAL:r4-C"
      },
      {
        "text": "\\(9\\,800\\) rungs",
        "correct": false,
        "feedback": "Chose \\(9\\,800\\) rungs. Wrote \\(1\\,996\\) as \\(2\\,000 − 40\\), reading the gap \\(4\\) as \\(40\\), so \\(5 × 40 = 200\\) and \\(10\\,000 − 200 = 9\\,800\\). The gap is \\(2\\,000 − 1\\,996 = 4\\), so \\(5 × 4 = 20\\) and \\(10\\,000 − 20 = 9\\,980\\).",
        "misconceptionId": "G6-RULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by splitting a number just below a round one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r4-B",
        "description": "Chose \\(10\\,000\\) rungs",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1\\,996\\) up to \\(2\\,000\\) and stopped: \\(5 × 2\\,000 = 10\\,000\\).",
        "remediation": "The rounding added \\(5 × 4 = 20\\) too many, so \\(10\\,000 − 20 = 9\\,980\\)."
      },
      {
        "misconceptionId": "G6-PARTIAL:r4-C",
        "description": "Chose \\(9\\,500\\) rungs",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Split \\(1\\,996\\) as \\(1\\,900 + 96\\) and multiplied only the first part: \\(5 × 1\\,900 = 9\\,500\\).",
        "remediation": "The \\(96\\) needs \\(5 × 96 = 480\\), and \\(9\\,500 + 480 = 9\\,980\\)."
      },
      {
        "misconceptionId": "G6-RULE:r4-D",
        "description": "Chose \\(9\\,800\\) rungs",
        "rootCause": "Sequence Rule Misread — Wrote \\(1\\,996\\) as \\(2\\,000 − 40\\), reading the gap \\(4\\) as \\(40\\), so \\(5 × 40 = 200\\) and \\(10\\,000 − 200 = 9\\,800\\).",
        "remediation": "The gap is \\(2\\,000 − 1\\,996 = 4\\), so \\(5 × 4 = 20\\) and \\(10\\,000 − 20 = 9\\,980\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round each to the nearest ten thousand, then list smallest first: \\(3\\,44\\,900\\); \\(3\\,15\\,000\\); \\(3\\,29\\,400\\); \\(3\\,61\\,200\\).",
    "options": [
      {
        "text": "\\(3\\,20\\,000\\); \\(3\\,30\\,000\\); \\(3\\,40\\,000\\); \\(3\\,60\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\,44\\,900\\) to \\(3\\,40\\,000\\); \\(3\\,15\\,000\\) to \\(3\\,20\\,000\\); \\(3\\,29\\,400\\) to \\(3\\,30\\,000\\); \\(3\\,61\\,200\\) to \\(3\\,60\\,000\\); smallest first is \\(3\\,20\\,000\\); \\(3\\,30\\,000\\); \\(3\\,40\\,000\\); \\(3\\,60\\,000\\)."
      },
      {
        "text": "\\(3\\,15\\,000\\); \\(3\\,29\\,000\\); \\(3\\,45\\,000\\); \\(3\\,61\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,15\\,000\\); \\(3\\,29\\,000\\); \\(3\\,45\\,000\\); \\(3\\,61\\,000\\). Rounded each to the nearest thousand instead, which looks at the hundreds digit, so \\(3\\,44\\,900\\) became \\(3\\,45\\,000\\). The question names ten thousand, so the thousands digit decides: \\(3\\,44\\,900\\) rounds to \\(3\\,40\\,000\\).",
        "misconceptionId": "G6-ROUND:r5-B"
      },
      {
        "text": "\\(3\\,20\\,000\\); \\(3\\,30\\,000\\); \\(3\\,50\\,000\\); \\(3\\,70\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,20\\,000\\); \\(3\\,30\\,000\\); \\(3\\,50\\,000\\); \\(3\\,70\\,000\\). Rounded every number up to the next ten thousand, so \\(3\\,44\\,900\\) became \\(3\\,50\\,000\\). Rounding goes up only when the thousands digit is \\(5\\) or more; \\(4\\) rounds down, so \\(3\\,44\\,900\\) rounds to \\(3\\,40\\,000\\).",
        "misconceptionId": "G6-ROUND:r5-C"
      },
      {
        "text": "\\(3\\,60\\,000\\); \\(3\\,40\\,000\\); \\(3\\,30\\,000\\); \\(3\\,20\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,60\\,000\\); \\(3\\,40\\,000\\); \\(3\\,30\\,000\\); \\(3\\,20\\,000\\). Rounded each number correctly but listed them from greatest to smallest, which is descending order. Smallest first starts at \\(3\\,20\\,000\\) and ends at \\(3\\,60\\,000\\).",
        "misconceptionId": "G6-ROUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding each number and then listing them in ascending order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r5-B",
        "description": "Chose \\(3\\,15\\,000\\); \\(3\\,29\\,000\\); \\(3\\,45\\,000\\); \\(3\\,61\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded each to the nearest thousand instead, which looks at the hundreds digit, so \\(3\\,44\\,900\\) became \\(3\\,45\\,000\\).",
        "remediation": "The question names ten thousand, so the thousands digit decides: \\(3\\,44\\,900\\) rounds to \\(3\\,40\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:r5-C",
        "description": "Chose \\(3\\,20\\,000\\); \\(3\\,30\\,000\\); \\(3\\,50\\,000\\); \\(3\\,70\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded every number up to the next ten thousand, so \\(3\\,44\\,900\\) became \\(3\\,50\\,000\\).",
        "remediation": "Rounding goes up only when the thousands digit is \\(5\\) or more; \\(4\\) rounds down, so \\(3\\,44\\,900\\) rounds to \\(3\\,40\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:r5-D",
        "description": "Chose \\(3\\,60\\,000\\); \\(3\\,40\\,000\\); \\(3\\,30\\,000\\); \\(3\\,20\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded each number correctly but listed them from greatest to smallest, which is descending order.",
        "remediation": "Smallest first starts at \\(3\\,20\\,000\\) and ends at \\(3\\,60\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A race is \\(4\\,500\\) km long. Riders cover \\(18\\,20\\,000\\) m, then \\(3\\) stages of \\(1\\,05\\,000\\) m each. Metres left?",
    "options": [
      {
        "text": "\\(23\\,75\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(23\\,75\\,000\\) metres. Multiplied \\(1\\,05\\,000\\) by \\(3\\) but dropped the carry from \\(5 × 3 = 15\\), getting \\(3\\,05\\,000\\) instead of \\(3\\,15\\,000\\): \\(18\\,20\\,000 + 3\\,05\\,000 = 21\\,25\\,000\\) and \\(45\\,00\\,000 − 21\\,25\\,000 = 23\\,75\\,000\\).",
        "misconceptionId": "G6-CARRY:r6-A"
      },
      {
        "text": "\\(23\\,65\\,000\\) metres",
        "correct": true,
        "feedback": "Correct. \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\) m; \\(3 × 1\\,05\\,000 = 3\\,15\\,000\\); \\(18\\,20\\,000 + 3\\,15\\,000 = 21\\,35\\,000\\); \\(45\\,00\\,000 − 21\\,35\\,000 = 23\\,65\\,000\\) metres."
      },
      {
        "text": "\\(29\\,95\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(29\\,95\\,000\\) metres. Subtracted the \\(18\\,20\\,000\\) m ridden, then added the stages' \\(3\\,15\\,000\\) m instead of taking them away: \\(45\\,00\\,000 − 18\\,20\\,000 = 26\\,80\\,000\\) and \\(26\\,80\\,000 + 3\\,15\\,000 = 29\\,95\\,000\\).",
        "misconceptionId": "G6-WRONGOP:r6-C"
      },
      {
        "text": "\\(26\\,80\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(26\\,80\\,000\\) metres. Subtracted only the \\(18\\,20\\,000\\) m already ridden and ignored the three stages: \\(45\\,00\\,000 − 18\\,20\\,000 = 26\\,80\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a converted capacity with what was already held.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:r6-A",
        "description": "Chose \\(23\\,75\\,000\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(1\\,05\\,000\\) by \\(3\\) but dropped the carry from \\(5 × 3 = 15\\), getting \\(3\\,05\\,000\\) instead of \\(3\\,15\\,000\\): \\(18\\,20\\,000 + 3\\,05\\,000 = 21\\,25\\,000\\) and \\(45\\,00\\,000 − 21\\,25\\,000 = 23\\,75\\,000\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-WRONGOP:r6-C",
        "description": "Chose \\(29\\,95\\,000\\) metres",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(18\\,20\\,000\\) m ridden, then added the stages' \\(3\\,15\\,000\\) m instead of taking them away: \\(45\\,00\\,000 − 18\\,20\\,000 = 26\\,80\\,000\\) and \\(26\\,80\\,000 + 3\\,15\\,000 = 29\\,95\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-D",
        "description": "Chose \\(26\\,80\\,000\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the \\(18\\,20\\,000\\) m already ridden and ignored the three stages: \\(45\\,00\\,000 − 18\\,20\\,000 = 26\\,80\\,000\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "Seat chart: crores \\(5\\), ten thousands \\(8\\), ones \\(6\\); rest \\(0\\). How many seats?",
    "options": [
      {
        "text": "\\(5\\,08\\,00\\,006\\) seats",
        "correct": false,
        "feedback": "Chose \\(5\\,08\\,00\\,006\\) seats. Read ten thousands as lakhs, one place too far left, so the \\(8\\) lands in the lakhs place: \\(5\\,00\\,00\\,000 + 8\\,00\\,000 + 6 = 5\\,08\\,00\\,006\\). Ten thousands is the 5th place from the right: \\(5\\,00\\,00\\,000 + 80\\,000 + 6 = 5\\,00\\,80\\,006\\).",
        "misconceptionId": "G6-SYSTEMS:r7-A"
      },
      {
        "text": "\\(5\\,00\\,80\\,060\\) seats",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,80\\,060\\) seats. Put the \\(6\\) in the tens place instead of the ones place, giving \\(5\\,00\\,80\\,060\\). The ones place is the last place, so the \\(6\\) goes at the very end: \\(5\\,00\\,80\\,006\\).",
        "misconceptionId": "G6-PLACEVALUE:r7-B"
      },
      {
        "text": "\\(5\\,00\\,80\\,006\\) seats",
        "correct": true,
        "feedback": "Correct. Crores \\(5\\), ten thousands \\(8\\), ones \\(6\\), with zeros in every other place: \\(5\\,00\\,00\\,000 + 80\\,000 + 6 = 5\\,00\\,80\\,006\\)."
      },
      {
        "text": "\\(5\\,00\\,08\\,006\\) seats",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,08\\,006\\) seats. Read ten thousands as thousands, one place too far right, so the \\(8\\) lands in the thousands place: \\(5\\,00\\,00\\,000 + 8\\,000 + 6 = 5\\,00\\,08\\,006\\). Ten thousands is the 5th place from the right, so \\(8\\) there is worth \\(80\\,000\\).",
        "misconceptionId": "G6-PLACEVALUE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a place-value chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r7-A",
        "description": "Chose \\(5\\,08\\,00\\,006\\) seats",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read ten thousands as lakhs, one place too far left, so the \\(8\\) lands in the lakhs place: \\(5\\,00\\,00\\,000 + 8\\,00\\,000 + 6 = 5\\,08\\,00\\,006\\).",
        "remediation": "Ten thousands is the 5th place from the right: \\(5\\,00\\,00\\,000 + 80\\,000 + 6 = 5\\,00\\,80\\,006\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:r7-B",
        "description": "Chose \\(5\\,00\\,80\\,060\\) seats",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(6\\) in the tens place instead of the ones place, giving \\(5\\,00\\,80\\,060\\).",
        "remediation": "The ones place is the last place, so the \\(6\\) goes at the very end: \\(5\\,00\\,80\\,006\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:r7-D",
        "description": "Chose \\(5\\,00\\,08\\,006\\) seats",
        "rootCause": "Place Value Confused (Digit Value) — Read ten thousands as thousands, one place too far right, so the \\(8\\) lands in the thousands place: \\(5\\,00\\,00\\,000 + 8\\,000 + 6 = 5\\,00\\,08\\,006\\).",
        "remediation": "Ten thousands is the 5th place from the right, so \\(8\\) there is worth \\(80\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Round \\(5\\,962\\) pages to the nearest hundred, then multiply by \\(1\\,000\\).",
    "options": [
      {
        "text": "\\(59\\,60\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(59\\,60\\,000\\) pages. Rounded to the nearest ten, giving \\(5\\,960\\), which is the wrong place: \\(5\\,960 × 1\\,000 = 59\\,60\\,000\\). The nearest hundred is \\(6\\,000\\), and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-ROUND:r8-A"
      },
      {
        "text": "\\(7\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(7\\,000\\) pages. Rounded to \\(6\\,000\\) correctly but then added the \\(1\\,000\\) instead of multiplying: \\(6\\,000 + 1\\,000 = 7\\,000\\). A thousand times is \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-OPSWAP:r8-B"
      },
      {
        "text": "\\(60\\,62\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(60\\,62\\,000\\) pages. Rounded up by adding a hundred, \\(5\\,962 + 100 = 6\\,062\\), and so did not round to a hundred. The nearest hundred is \\(6\\,000\\), and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-ROUND:r8-C"
      },
      {
        "text": "\\(60\\,00\\,000\\) pages",
        "correct": true,
        "feedback": "Correct. \\(5\\,962\\) rounds to \\(6\\,000\\), and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a product by rounding first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r8-A",
        "description": "Chose \\(59\\,60\\,000\\) pages",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten, giving \\(5\\,960\\), which is the wrong place: \\(5\\,960 × 1\\,000 = 59\\,60\\,000\\).",
        "remediation": "The nearest hundred is \\(6\\,000\\), and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r8-B",
        "description": "Chose \\(7\\,000\\) pages",
        "rootCause": "Wrong Operation Substituted — Rounded to \\(6\\,000\\) correctly but then added the \\(1\\,000\\) instead of multiplying: \\(6\\,000 + 1\\,000 = 7\\,000\\).",
        "remediation": "A thousand times is \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:r8-C",
        "description": "Chose \\(60\\,62\\,000\\) pages",
        "rootCause": "Rounding or Significant Figures Error — Rounded up by adding a hundred, \\(5\\,962 + 100 = 6\\,062\\), and so did not round to a hundred.",
        "remediation": "The nearest hundred is \\(6\\,000\\), and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A roll lists \\(80\\,090\\,500\\) voters. Read it in the international system.",
    "options": [
      {
        "text": "eighty million ninety thousand five hundred",
        "correct": true,
        "feedback": "Correct. The groups are \\(80\\), \\(090\\) and \\(500\\): eighty million, ninety thousand, five hundred."
      },
      {
        "text": "eighty million ninety thousand and five",
        "correct": false,
        "feedback": "Chose eighty million ninety thousand and five. Read the last group \\(500\\) as \\(5\\), dropping its two zeros, so the hundreds were lost: \\(500\\) is five hundred.",
        "misconceptionId": "G6-POW10:r9-B"
      },
      {
        "text": "eight million ninety thousand five hundred",
        "correct": false,
        "feedback": "Chose eight million ninety thousand five hundred. Read the first group \\(80\\) as \\(8\\), dropping its zero, so the millions are one tenth of what they should be: \\(80\\) is eighty.",
        "misconceptionId": "G6-SYSTEMS:r9-C"
      },
      {
        "text": "eighty million nine hundred thousand five hundred",
        "correct": false,
        "feedback": "Chose eighty million nine hundred thousand five hundred. Read the group \\(090\\) as \\(900\\), moving the \\(9\\) to the hundreds, but the \\(0\\) in \\(090\\) holds the hundreds place: \\(090\\) is ninety.",
        "misconceptionId": "G6-REPEAT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a numeral in the international system.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:r9-B",
        "description": "Chose eighty million ninety thousand and five",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Read the last group \\(500\\) as \\(5\\), dropping its two zeros, so the hundreds were lost: \\(500\\) is five hundred.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-C",
        "description": "Chose eight million ninety thousand five hundred",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the first group \\(80\\) as \\(8\\), dropping its zero, so the millions are one tenth of what they should be: \\(80\\) is eighty.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-REPEAT:r9-D",
        "description": "Chose eighty million nine hundred thousand five hundred",
        "rootCause": "Repeating Pattern Position Miscounted — Read the group \\(090\\) as \\(900\\), moving the \\(9\\) to the hundreds, but the \\(0\\) in \\(090\\) holds the hundreds place: \\(090\\) is ninety.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "\\(0\\) beads go on \\(7\\,300\\) strings. How many beads on each string?",
    "options": [
      {
        "text": "\\(1\\) bead",
        "correct": false,
        "feedback": "Chose \\(1\\) bead. Divided \\(0\\) by \\(7\\,300\\) and wrote \\(1\\), as if dividing a number by itself. \\(0 ÷ 7\\,300 = 0\\) because \\(7\\,300 × 0 = 0\\).",
        "misconceptionId": "G6-REPEAT:r10-A"
      },
      {
        "text": "\\(7\\,300\\) beads",
        "correct": false,
        "feedback": "Chose \\(7\\,300\\) beads. Gave the number of strings as the answer instead of sharing \\(0\\) beads. \\(7\\,300 × 0 = 0\\), so each string gets \\(0\\) beads.",
        "misconceptionId": "G6-REPEAT:r10-B"
      },
      {
        "text": "\\(0\\) beads",
        "correct": true,
        "feedback": "Correct. \\(0 ÷ 7\\,300 = 0\\), because \\(7\\,300 × 0 = 0\\): \\(0\\) beads shared out give \\(0\\) on each string."
      },
      {
        "text": "no answer",
        "correct": false,
        "feedback": "Chose no answer. Treated a \\(0\\) anywhere in a division as having no answer, as in \\(7\\,300 ÷ 0\\). Only dividing BY \\(0\\) has no answer; \\(0 ÷ 7\\,300 = 0\\) because \\(7\\,300 × 0 = 0\\).",
        "misconceptionId": "G6-PROPERTY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the true statement about dividing by \\(0\\) and by \\(1\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEAT:r10-A",
        "description": "Chose \\(1\\) bead",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(0\\) by \\(7\\,300\\) and wrote \\(1\\), as if dividing a number by itself.",
        "remediation": "\\(0 ÷ 7\\,300 = 0\\) because \\(7\\,300 × 0 = 0\\)."
      },
      {
        "misconceptionId": "G6-REPEAT:r10-B",
        "description": "Chose \\(7\\,300\\) beads",
        "rootCause": "Repeating Pattern Position Miscounted — Gave the number of strings as the answer instead of sharing \\(0\\) beads.",
        "remediation": "\\(7\\,300 × 0 = 0\\), so each string gets \\(0\\) beads."
      },
      {
        "misconceptionId": "G6-PROPERTY:r10-D",
        "description": "Chose no answer",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Treated a \\(0\\) anywhere in a division as having no answer, as in \\(7\\,300 ÷ 0\\).",
        "remediation": "Only dividing BY \\(0\\) has no answer; \\(0 ÷ 7\\,300 = 0\\) because \\(7\\,300 × 0 = 0\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number fits \\(4\\,25\\,000\\) \\(&lt;\\) ___ \\(&lt;\\) \\(4\\,26\\,000\\)?",
    "options": [
      {
        "text": "\\(4\\,26\\,500\\) steps",
        "correct": false,
        "feedback": "Chose \\(4\\,26\\,500\\) steps. Added \\(500\\) to the upper number, \\(4\\,26\\,000 + 500 = 4\\,26\\,500\\), and used the result. A number between two bounds cannot be larger than the upper one; \\(4\\,26\\,500\\) is above \\(4\\,26\\,000\\).",
        "misconceptionId": "G6-STEPCOUNT:r11-A"
      },
      {
        "text": "\\(4\\,25\\,500\\) steps",
        "correct": true,
        "feedback": "Correct. It must be above \\(4\\,25\\,000\\) and below \\(4\\,26\\,000\\); \\(4\\,25\\,500\\) is both."
      },
      {
        "text": "\\(4\\,52\\,500\\) steps",
        "correct": false,
        "feedback": "Chose \\(4\\,52\\,500\\) steps. Swapped the \\(2\\) and the \\(5\\) in the ten thousands and thousands places while copying \\(4\\,25\\,500\\). \\(4\\,52\\,500\\) is above \\(4\\,26\\,000\\), so it cannot fit; the number must lie between \\(4\\,25\\,000\\) and \\(4\\,26\\,000\\).",
        "misconceptionId": "G6-DIGITORDER:r11-C"
      },
      {
        "text": "\\(4\\,24\\,500\\) steps",
        "correct": false,
        "feedback": "Chose \\(4\\,24\\,500\\) steps. Took \\(500\\) off the lower number, \\(4\\,25\\,000 − 500 = 4\\,24\\,500\\), and used the result. A number between two bounds cannot be smaller than the lower one; \\(4\\,24\\,500\\) is below \\(4\\,25\\,000\\).",
        "misconceptionId": "G6-STEPCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number between two bounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:r11-A",
        "description": "Chose \\(4\\,26\\,500\\) steps",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(500\\) to the upper number, \\(4\\,26\\,000 + 500 = 4\\,26\\,500\\), and used the result.",
        "remediation": "A number between two bounds cannot be larger than the upper one; \\(4\\,26\\,500\\) is above \\(4\\,26\\,000\\)."
      },
      {
        "misconceptionId": "G6-DIGITORDER:r11-C",
        "description": "Chose \\(4\\,52\\,500\\) steps",
        "rootCause": "Digits Arranged in the Wrong Order — Swapped the \\(2\\) and the \\(5\\) in the ten thousands and thousands places while copying \\(4\\,25\\,500\\).",
        "remediation": "\\(4\\,52\\,500\\) is above \\(4\\,26\\,000\\), so it cannot fit; the number must lie between \\(4\\,25\\,000\\) and \\(4\\,26\\,000\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r11-D",
        "description": "Chose \\(4\\,24\\,500\\) steps",
        "rootCause": "Counting Pattern Step Misapplied — Took \\(500\\) off the lower number, \\(4\\,25\\,000 − 500 = 4\\,24\\,500\\), and used the result.",
        "remediation": "A number between two bounds cannot be smaller than the lower one; \\(4\\,24\\,500\\) is below \\(4\\,25\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A booth counts \\(5\\,150\\) votes hourly. Reasonable estimate for \\(7\\) hours daily over \\(19\\) days?",
    "options": [
      {
        "text": "about \\(8\\,40\\,000\\) votes",
        "correct": false,
        "feedback": "Chose about \\(8\\,40\\,000\\) votes. Rounded \\(5\\,150\\) up to \\(6\\,000\\), the next thousand, instead of to the nearest thousand, \\(5\\,000\\): \\(6\\,000 × 7 × 20 = 8\\,40\\,000\\); \\(5\\,150\\) is nearer \\(5\\,000\\).",
        "misconceptionId": "G6-ROUND:r12-A"
      },
      {
        "text": "about \\(1\\,00\\,000\\) votes",
        "correct": false,
        "feedback": "Chose about \\(1\\,00\\,000\\) votes. Left out the \\(7\\) hours and multiplied only \\(5\\,000\\) by \\(20\\): \\(5\\,000 × 20 = 1\\,00\\,000\\); the hours make \\(5\\,000 × 7 = 35\\,000\\) a day.",
        "misconceptionId": "G6-TIME:r12-B"
      },
      {
        "text": "about \\(3\\,50\\,000\\) votes",
        "correct": false,
        "feedback": "Chose about \\(3\\,50\\,000\\) votes. Rounded \\(19\\) down to \\(10\\) by cutting the \\(9\\) instead of up to \\(20\\): \\(5\\,000 × 7 × 10 = 3\\,50\\,000\\); \\(19\\) is nearer \\(20\\).",
        "misconceptionId": "G6-ROUND:r12-C"
      },
      {
        "text": "about \\(7\\,00\\,000\\) votes",
        "correct": true,
        "feedback": "Correct. \\(5\\,150\\) rounds to \\(5\\,000\\) and \\(19\\) to \\(20\\), so \\(5\\,000 × 7 = 35\\,000\\) a day and \\(35\\,000 × 20 = 7\\,00\\,000\\); the exact total is \\(6\\,84\\,950\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a total from an hourly rate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r12-A",
        "description": "Chose about \\(8\\,40\\,000\\) votes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(5\\,150\\) up to \\(6\\,000\\), the next thousand, instead of to the nearest thousand, \\(5\\,000\\): \\(6\\,000 × 7 × 20 = 8\\,40\\,000\\); \\(5\\,150\\) is nearer \\(5\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-TIME:r12-B",
        "description": "Chose about \\(1\\,00\\,000\\) votes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Left out the \\(7\\) hours and multiplied only \\(5\\,000\\) by \\(20\\): \\(5\\,000 × 20 = 1\\,00\\,000\\); the hours make \\(5\\,000 × 7 = 35\\,000\\) a day.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G6-ROUND:r12-C",
        "description": "Chose about \\(3\\,50\\,000\\) votes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(19\\) down to \\(10\\) by cutting the \\(9\\) instead of up to \\(20\\): \\(5\\,000 × 7 × 10 = 3\\,50\\,000\\); \\(19\\) is nearer \\(20\\).",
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
  title: "Large Numbers — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Place value and expanded form, the Indian and international systems, comparing, ordering and rounding, powers of ten, whole numbers and their properties, and large numbers in daily life — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a reading to the number, carrying one number between the two systems, rounding before you estimate, and testing whether a statement about whole numbers is always true. Many questions join two ideas, so write your working before you choose. It is untimed. Some questions use the Indian system of numeration and some use the international system; numerals are printed as written, so check the commas to see which one each uses.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
