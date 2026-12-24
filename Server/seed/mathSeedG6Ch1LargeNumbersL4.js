// Large Numbers — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-large-numbers-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch1LargeNumbersL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-1-large-numbers";
const CHAPTER_NAME = "Large Numbers";
const LEVEL = 4;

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
    "tier": "H",
    "question": "Which digit of \\(6\\,50\\,32\\,918\\) is worth \\(50\\,00\\,000\\)?",
    "options": [
      {
        "text": "the digit \\(5\\), in the ten lakhs place",
        "correct": true,
        "feedback": "Correct. Working from the right, ten lakhs is the 7th place and holds the \\(5\\), worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\)."
      },
      {
        "text": "the digit \\(0\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(0\\), in the lakhs place. Matched \\(50\\,00\\,000\\) to the lakhs place because the amount is counted in lakhs, and took the \\(0\\) there. The digit \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:w1-B"
      },
      {
        "text": "the digit \\(6\\), in the crores place",
        "correct": false,
        "feedback": "Chose the digit \\(6\\), in the crores place. Matched \\(50\\,00\\,000\\) to the crores place, one place too far left, and took the digit \\(6\\) there. A \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:w1-C"
      },
      {
        "text": "the digit \\(3\\), in the ten thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(3\\), in the ten thousands place. Read \\(50\\,00\\,000\\) as \\(50\\,000\\), dropping a comma group, so the worth matches the ten thousands place, which holds the \\(3\\). The \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:w1-D"
      }
    ],
    "retryHint": "Write the worth as a digit followed by zeros, count the zeros, then count that many places in from the right of the numeral.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:w1-B",
        "description": "Chose the digit \\(0\\), in the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Matched \\(50\\,00\\,000\\) to the lakhs place because the amount is counted in lakhs, and took the \\(0\\) there.",
        "remediation": "The digit \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w1-C",
        "description": "Chose the digit \\(6\\), in the crores place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Matched \\(50\\,00\\,000\\) to the crores place, one place too far left, and took the digit \\(6\\) there.",
        "remediation": "A \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w1-D",
        "description": "Chose the digit \\(3\\), in the ten thousands place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(50\\,00\\,000\\) as \\(50\\,000\\), dropping a comma group, so the worth matches the ten thousands place, which holds the \\(3\\).",
        "remediation": "The \\(5\\) in the ten lakhs place is worth \\(5 × 10\\,00\\,000 = 50\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "tier": "C",
    "question": "\\(960\\,000\\) pages ÷ \\(1\\,000\\), then × \\(100\\). How many pages?",
    "options": [
      {
        "text": "\\(960\\) pages",
        "correct": false,
        "feedback": "Chose \\(960\\) pages. Divided by \\(1\\,000\\) and stopped there, leaving out the multiplication: \\(960\\,000 ÷ 1\\,000 = 960\\). Then × \\(100\\) gives \\(960 × 100 = 96\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(96\\,000\\) pages",
        "correct": true,
        "feedback": "Correct. \\(960\\,000 ÷ 1\\,000 = 960\\), then \\(960 × 100 = 96\\,000\\)."
      },
      {
        "text": "\\(90\\,060\\) pages",
        "correct": false,
        "feedback": "Chose \\(90\\,060\\) pages. Applied the × \\(100\\) to the \\(900\\) only and left the \\(60\\) alone: \\(900 × 100 = 90\\,000\\), then \\(90\\,000 + 60 = 90\\,060\\). The \\(60\\) changes too: \\(960 × 100 = 96\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(96\\,000\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(96\\,000\\,000\\) pages. Multiplied by \\(100\\) and skipped the division: \\(960\\,000 × 100 = 96\\,000\\,000\\). Dividing by \\(1\\,000\\) comes first: \\(960\\,000 ÷ 1\\,000 = 960\\), then \\(960 × 100 = 96\\,000\\).",
        "misconceptionId": "G6-OTHER:w2-D"
      }
    ],
    "retryHint": "Do the first step alone and write down what it gives before you start the second step.",
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w2-A",
        "description": "Chose \\(960\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided by \\(1\\,000\\) and stopped there, leaving out the multiplication: \\(960\\,000 ÷ 1\\,000 = 960\\).",
        "remediation": "Then × \\(100\\) gives \\(960 × 100 = 96\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose \\(90\\,060\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the × \\(100\\) to the \\(900\\) only and left the \\(60\\) alone: \\(900 × 100 = 90\\,000\\), then \\(90\\,000 + 60 = 90\\,060\\).",
        "remediation": "The \\(60\\) changes too: \\(960 × 100 = 96\\,000\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w2-D",
        "description": "Chose \\(96\\,000\\,000\\) pages",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied by \\(100\\) and skipped the division: \\(960\\,000 × 100 = 96\\,000\\,000\\).",
        "remediation": "Dividing by \\(1\\,000\\) comes first: \\(960\\,000 ÷ 1\\,000 = 960\\), then \\(960 × 100 = 96\\,000\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "tier": "C",
    "question": "Write twenty five million with Indian commas.",
    "options": [
      {
        "text": "\\(25\\,000\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(25\\,000\\,000\\). Wrote the number with international commas, \\(25\\,000\\,000\\), and never moved to the Indian rule: three digits, then pairs.",
        "misconceptionId": "G6-SYSTEMS:w3-A"
      },
      {
        "text": "\\(25\\,00\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(25\\,00\\,00\\,000\\). Read a million as a crore, so \\(25\\) million became \\(25\\) crore, but a crore is ten million: \\(25\\) million is \\(2\\) crore \\(50\\) lakh.",
        "misconceptionId": "G6-SYSTEMS:w3-B"
      },
      {
        "text": "\\(2\\,50\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. A million is \\(10\\) lakh, so \\(25\\) million is \\(250\\) lakh, \\(2\\) crore \\(50\\) lakh: \\(2\\,50\\,00\\,000\\)."
      },
      {
        "text": "\\(25\\,00\\,00\\,00\\)",
        "correct": false,
        "feedback": "Chose \\(25\\,00\\,00\\,00\\). Cut the digits into pairs from the right to the very end, \\(25\\), \\(00\\), \\(00\\) and \\(00\\), so the three-digit group at the right never formed.",
        "misconceptionId": "G6-PAIRS:w3-D"
      }
    ],
    "retryHint": "A million is ten lakh. Find how many lakh twenty five million is, then write it out.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:w3-A",
        "description": "Chose \\(25\\,000\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the number with international commas, \\(25\\,000\\,000\\), and never moved to the Indian rule: three digits, then pairs.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w3-B",
        "description": "Chose \\(25\\,00\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read a million as a crore, so \\(25\\) million became \\(25\\) crore, but a crore is ten million: \\(25\\) million is \\(2\\) crore \\(50\\) lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PAIRS:w3-D",
        "description": "Chose \\(25\\,00\\,00\\,00\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Cut the digits into pairs from the right to the very end, \\(25\\), \\(00\\), \\(00\\) and \\(00\\), so the three-digit group at the right never formed.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "tier": "S",
    "question": "Which set holds \\(0\\)?",
    "options": [
      {
        "text": "the natural numbers only",
        "correct": false,
        "feedback": "Chose the natural numbers only. Took \\(0\\) as a counting number, but the natural numbers start at \\(1\\). The whole numbers are \\(0\\), \\(1\\), \\(2\\), \\(3\\) and so on, so \\(0\\) is a whole number only.",
        "misconceptionId": "G6-PROPERTY:w4-A"
      },
      {
        "text": "both the whole and the natural numbers",
        "correct": false,
        "feedback": "Chose both the whole and the natural numbers. Treated the two sets as the same, but the whole numbers add \\(0\\) to the natural numbers \\(1\\), \\(2\\), \\(3\\). So \\(0\\) is in the whole set only.",
        "misconceptionId": "G6-PROPERTY:w4-B"
      },
      {
        "text": "neither set",
        "correct": false,
        "feedback": "Chose neither set. Took \\(0\\) to mean nothing, so no set of numbers. The whole numbers start at \\(0\\): \\(0\\), \\(1\\), \\(2\\), \\(3\\).",
        "misconceptionId": "G6-PROPERTY:w4-C"
      },
      {
        "text": "the whole numbers only",
        "correct": true,
        "feedback": "Correct. The natural numbers start at \\(1\\); the whole numbers are the natural numbers together with \\(0\\)."
      }
    ],
    "retryHint": "Recall where counting starts for the natural numbers, and what the whole numbers add to them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROPERTY:w4-A",
        "description": "Chose the natural numbers only",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Took \\(0\\) as a counting number, but the natural numbers start at \\(1\\).",
        "remediation": "The whole numbers are \\(0\\), \\(1\\), \\(2\\), \\(3\\) and so on, so \\(0\\) is a whole number only."
      },
      {
        "misconceptionId": "G6-PROPERTY:w4-B",
        "description": "Chose both the whole and the natural numbers",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Treated the two sets as the same, but the whole numbers add \\(0\\) to the natural numbers \\(1\\), \\(2\\), \\(3\\).",
        "remediation": "So \\(0\\) is in the whole set only."
      },
      {
        "misconceptionId": "G6-PROPERTY:w4-C",
        "description": "Chose neither set",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Took \\(0\\) to mean nothing, so no set of numbers.",
        "remediation": "The whole numbers start at \\(0\\): \\(0\\), \\(1\\), \\(2\\), \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "S",
    "question": "What is the smallest number that rounds to \\(50\\,000\\), to the nearest ten thousand?",
    "options": [
      {
        "text": "\\(45\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(45\\,001\\). Treated halfway as rounding down, so \\(45\\,000\\) went to \\(40\\,000\\) and the smallest seemed to be \\(45\\,001\\). A thousands digit of \\(5\\) rounds up, so \\(45\\,000\\) rounds to \\(50\\,000\\).",
        "misconceptionId": "G6-ROUND:w5-A"
      },
      {
        "text": "\\(50\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,000\\). Gave the number it rounds to, \\(50\\,000\\), as if it were the smallest. Numbers below \\(50\\,000\\) also round to it: \\(45\\,000\\) is the smallest.",
        "misconceptionId": "G6-ROUND:w5-B"
      },
      {
        "text": "\\(54\\,999\\)",
        "correct": false,
        "feedback": "Chose \\(54\\,999\\). Took the greatest number that rounds to \\(50\\,000\\) instead of the smallest. The greatest is \\(54\\,999\\); the smallest starts where rounding up begins, at \\(45\\,000\\).",
        "misconceptionId": "G6-ROUND:w5-C"
      },
      {
        "text": "\\(45\\,000\\)",
        "correct": true,
        "feedback": "Correct. The ten thousands digit \\(4\\) rounds up when the thousands digit is \\(5\\) or more, so the first number to reach \\(50\\,000\\) is \\(45\\,000\\)."
      }
    ],
    "retryHint": "Think about the lowest thousands digit that makes a ten thousands digit of \\(4\\) round up.",
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w5-A",
        "description": "Chose \\(45\\,001\\)",
        "rootCause": "Rounding or Significant Figures Error — Treated halfway as rounding down, so \\(45\\,000\\) went to \\(40\\,000\\) and the smallest seemed to be \\(45\\,001\\).",
        "remediation": "A thousands digit of \\(5\\) rounds up, so \\(45\\,000\\) rounds to \\(50\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:w5-B",
        "description": "Chose \\(50\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Gave the number it rounds to, \\(50\\,000\\), as if it were the smallest.",
        "remediation": "Numbers below \\(50\\,000\\) also round to it: \\(45\\,000\\) is the smallest."
      },
      {
        "misconceptionId": "G6-ROUND:w5-C",
        "description": "Chose \\(54\\,999\\)",
        "rootCause": "Rounding or Significant Figures Error — Took the greatest number that rounds to \\(50\\,000\\) instead of the smallest.",
        "remediation": "The greatest is \\(54\\,999\\); the smallest starts where rounding up begins, at \\(45\\,000\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "tier": "C",
    "question": "A machine fills \\(12\\,000\\) tablet boxes daily. How many boxes in \\(25\\) days?",
    "options": [
      {
        "text": "\\(2\\,40\\,000\\) boxes",
        "correct": false,
        "feedback": "Chose \\(2\\,40\\,000\\) boxes. Multiplied \\(12\\,000\\) by \\(20\\) and dropped the \\(5\\) ones of \\(25\\): \\(12\\,000 × 20 = 2\\,40\\,000\\); adding \\(12\\,000 × 5 = 60\\,000\\) gives \\(3\\,00\\,000\\).",
        "misconceptionId": "G6-OTHER:w6-A"
      },
      {
        "text": "\\(3\\,00\\,000\\) boxes",
        "correct": true,
        "feedback": "Correct. \\(12\\,000 × 25 = 12\\,000 × 20 + 12\\,000 × 5 = 2\\,40\\,000 + 60\\,000 = 3\\,00\\,000\\) boxes."
      },
      {
        "text": "\\(84\\,000\\) boxes",
        "correct": false,
        "feedback": "Chose \\(84\\,000\\) boxes. Added the partial products without shifting the \\(20\\): \\(12\\,000 × 2 = 24\\,000\\), \\(12\\,000 × 5 = 60\\,000\\) and \\(24\\,000 + 60\\,000 = 84\\,000\\); the first partial should be \\(12\\,000 × 20 = 2\\,40\\,000\\).",
        "misconceptionId": "G6-SPLIT:w6-C"
      },
      {
        "text": "\\(12\\,025\\) boxes",
        "correct": false,
        "feedback": "Chose \\(12\\,025\\) boxes. Added \\(25\\) to \\(12\\,000\\) instead of multiplying: \\(12\\,000 + 25 = 12\\,025\\); \\(12\\,000 × 25 = 3\\,00\\,000\\).",
        "misconceptionId": "G6-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Split \\(25\\) into \\(20\\) and \\(5\\), find a day's boxes times each part, then put the two parts together.",
    "backward": "Multiplying and dividing by a single-digit number, from Stage 6, extended here past a single-digit multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w6-A",
        "description": "Chose \\(2\\,40\\,000\\) boxes",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(12\\,000\\) by \\(20\\) and dropped the \\(5\\) ones of \\(25\\): \\(12\\,000 × 20 = 2\\,40\\,000\\); adding \\(12\\,000 × 5 = 60\\,000\\) gives \\(3\\,00\\,000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SPLIT:w6-C",
        "description": "Chose \\(84\\,000\\) boxes",
        "rootCause": "Partial Product Missed or Misplaced — Added the partial products without shifting the \\(20\\): \\(12\\,000 × 2 = 24\\,000\\), \\(12\\,000 × 5 = 60\\,000\\) and \\(24\\,000 + 60\\,000 = 84\\,000\\); the first partial should be \\(12\\,000 × 20 = 2\\,40\\,000\\).",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-D",
        "description": "Chose \\(12\\,025\\) boxes",
        "rootCause": "Wrong Operation Substituted — Added \\(25\\) to \\(12\\,000\\) instead of multiplying: \\(12\\,000 + 25 = 12\\,025\\); \\(12\\,000 × 25 = 3\\,00\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "tier": "H",
    "question": "\\(8\\)-digit seat count: \\(3\\) in ten millions, \\(6\\) in hundreds, rest \\(0\\). Which?",
    "options": [
      {
        "text": "\\(30\\,000\\,600\\) seats",
        "correct": true,
        "feedback": "Correct. Eight digits run ten millions down to ones, so the \\(3\\) goes first and the \\(6\\) third from the end: \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\)."
      },
      {
        "text": "\\(30\\,000\\,060\\) seats",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\,060\\) seats. Put the \\(6\\) in the tens place, one place too far right of hundreds: \\(30\\,000\\,000 + 60 = 30\\,000\\,060\\). Hundreds is the third place from the right, so \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\).",
        "misconceptionId": "G6-PLACEVALUE:w7-B"
      },
      {
        "text": "\\(30\\,006\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(30\\,006\\,000\\) seats. Put the \\(6\\) in the thousands place, one place too far left: \\(30\\,000\\,000 + 6\\,000 = 30\\,006\\,000\\). Six hundreds is \\(600\\), so \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\).",
        "misconceptionId": "G6-PLACEVALUE:w7-C"
      },
      {
        "text": "\\(3\\,000\\,600\\) seats",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\,600\\) seats. Wrote only seven digits, with the \\(3\\) in the millions place instead of the ten millions place: \\(3\\,000\\,000 + 600 = 3\\,000\\,600\\). An \\(8\\)-digit count has the \\(3\\) in the ten millions place: \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\).",
        "misconceptionId": "G6-SYSTEMS:w7-D"
      }
    ],
    "retryHint": "Draw eight boxes, label them from ones going left, drop each clue into its box, then fill the rest with zeros.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:w7-B",
        "description": "Chose \\(30\\,000\\,060\\) seats",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(6\\) in the tens place, one place too far right of hundreds: \\(30\\,000\\,000 + 60 = 30\\,000\\,060\\).",
        "remediation": "Hundreds is the third place from the right, so \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:w7-C",
        "description": "Chose \\(30\\,006\\,000\\) seats",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(6\\) in the thousands place, one place too far left: \\(30\\,000\\,000 + 6\\,000 = 30\\,006\\,000\\).",
        "remediation": "Six hundreds is \\(600\\), so \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w7-D",
        "description": "Chose \\(3\\,000\\,600\\) seats",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote only seven digits, with the \\(3\\) in the millions place instead of the ten millions place: \\(3\\,000\\,000 + 600 = 3\\,000\\,600\\).",
        "remediation": "An \\(8\\)-digit count has the \\(3\\) in the ten millions place: \\(30\\,000\\,000 + 600 = 30\\,000\\,600\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "tier": "S",
    "question": "A league has scored \\(4\\,52\\,300\\) runs; its rival league \\(3\\,98\\,700\\). How many runs ahead?",
    "options": [
      {
        "text": "\\(52\\,300\\) runs",
        "correct": false,
        "feedback": "Chose \\(52\\,300\\) runs. Rounded \\(3\\,98\\,700\\) up to \\(4\\,00\\,000\\) and subtracted, forgetting to give back the \\(1\\,300\\): \\(4\\,52\\,300 − 4\\,00\\,000 = 52\\,300\\).",
        "misconceptionId": "G6-ROUND:w8-A"
      },
      {
        "text": "\\(51\\,000\\) runs",
        "correct": false,
        "feedback": "Chose \\(51\\,000\\) runs. Rounded \\(3\\,98\\,700\\) up to \\(4\\,00\\,000\\), subtracted to get \\(52\\,300\\), then took the \\(1\\,300\\) off as well instead of adding it back: \\(52\\,300 − 1\\,300 = 51\\,000\\).",
        "misconceptionId": "G6-OPSWAP:w8-B"
      },
      {
        "text": "\\(53\\,600\\) runs",
        "correct": true,
        "feedback": "Correct. \\(4\\,52\\,300 − 3\\,98\\,700 = 53\\,600\\) runs."
      },
      {
        "text": "\\(1\\,46\\,400\\) runs",
        "correct": false,
        "feedback": "Chose \\(1\\,46\\,400\\) runs. Subtracted the smaller digit from the larger in each column instead of borrowing: \\(4 − 3 = 1\\), \\(9 − 5 = 4\\), \\(8 − 2 = 6\\) and \\(7 − 3 = 4\\) give \\(1\\,46\\,400\\); the right working is \\(4\\,52\\,300 − 3\\,98\\,700 = 53\\,600\\).",
        "misconceptionId": "G6-BORROW:w8-D"
      }
    ],
    "retryHint": "Count how far \\(3\\,98\\,700\\) is below \\(4\\,00\\,000\\), then use that gap in your working.",
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w8-A",
        "description": "Chose \\(52\\,300\\) runs",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(3\\,98\\,700\\) up to \\(4\\,00\\,000\\) and subtracted, forgetting to give back the \\(1\\,300\\): \\(4\\,52\\,300 − 4\\,00\\,000 = 52\\,300\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-B",
        "description": "Chose \\(51\\,000\\) runs",
        "rootCause": "Wrong Operation Substituted — Rounded \\(3\\,98\\,700\\) up to \\(4\\,00\\,000\\), subtracted to get \\(52\\,300\\), then took the \\(1\\,300\\) off as well instead of adding it back: \\(52\\,300 − 1\\,300 = 51\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BORROW:w8-D",
        "description": "Chose \\(1\\,46\\,400\\) runs",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column instead of borrowing: \\(4 − 3 = 1\\), \\(9 − 5 = 4\\), \\(8 − 2 = 6\\) and \\(7 − 3 = 4\\) give \\(1\\,46\\,400\\); the right working is \\(4\\,52\\,300 − 3\\,98\\,700 = 53\\,600\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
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
    "tier": "S",
    "question": "The crores digit is \\(4\\); the lakhs digit is \\(3\\) more. Find the lakhs digit.",
    "options": [
      {
        "text": "the digit \\(1\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(1\\), in the lakhs place. Subtracted \\(3\\) from \\(4\\) instead of adding, so \\(4 − 3 = 1\\). \"\\(3\\) more\" means add, so \\(4 + 3 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d1-A"
      },
      {
        "text": "the digit \\(4\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(4\\), in the lakhs place. Took the crores digit as the lakhs digit, ignoring \"\\(3\\) more\". Adding the \\(3\\) gives \\(4 + 3 = 7\\).",
        "misconceptionId": "G6-SYSTEMS:d1-B"
      },
      {
        "text": "the digit \\(6\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(6\\), in the lakhs place. Counted on from \\(4\\) and treated the \\(4\\) as the first of the three steps: \\(4\\), \\(5\\), \\(6\\). Three more than \\(4\\) takes three steps past it: \\(5\\), \\(6\\), \\(7\\), so \\(4 + 3 = 7\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-C"
      },
      {
        "text": "the digit \\(7\\), in the lakhs place",
        "correct": true,
        "feedback": "Correct. The lakhs digit is \\(3\\) more than \\(4\\), so \\(4 + 3 = 7\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d1-A",
        "description": "Chose the digit \\(1\\), in the lakhs place",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(3\\) from \\(4\\) instead of adding, so \\(4 − 3 = 1\\).",
        "remediation": "\"\\(3\\) more\" means add, so \\(4 + 3 = 7\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d1-B",
        "description": "Chose the digit \\(4\\), in the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took the crores digit as the lakhs digit, ignoring \"\\(3\\) more\".",
        "remediation": "Adding the \\(3\\) gives \\(4 + 3 = 7\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-C",
        "description": "Chose the digit \\(6\\), in the lakhs place",
        "rootCause": "Counting Pattern Step Misapplied — Counted on from \\(4\\) and treated the \\(4\\) as the first of the three steps: \\(4\\), \\(5\\), \\(6\\).",
        "remediation": "Three more than \\(4\\) takes three steps past it: \\(5\\), \\(6\\), \\(7\\), so \\(4 + 3 = 7\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "tier": "S",
    "question": "Plant B's \\(7\\,50\\,000\\) bulbs are \\(100\\) times plant A's. How many bulbs did A make?",
    "options": [
      {
        "text": "\\(7\\,500\\) bulbs",
        "correct": true,
        "feedback": "Correct. A is B divided by \\(100\\): \\(7\\,50\\,000 ÷ 100 = 7\\,500\\)."
      },
      {
        "text": "\\(7\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(7\\,000\\) bulbs. Divided only the \\(7\\,00\\,000\\) by \\(100\\) and left the \\(50\\,000\\) out: \\(7\\,00\\,000 ÷ 100 = 7\\,000\\). The \\(50\\,000\\) is divided too: \\(50\\,000 ÷ 100 = 500\\), so \\(7\\,000 + 500 = 7\\,500\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(75\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(75\\,000\\) bulbs. Struck off one zero, which divides by \\(10\\): \\(7\\,50\\,000 ÷ 10 = 75\\,000\\). A hundred times needs two zeros gone: \\(7\\,50\\,000 ÷ 100 = 7\\,500\\).",
        "misconceptionId": "G6-POW10:d2-C"
      },
      {
        "text": "\\(7\\,50\\,00\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(7\\,50\\,00\\,000\\) bulbs. Multiplied \\(7\\,50\\,000\\) by \\(100\\) instead of dividing: \\(7\\,50\\,000 × 100 = 7\\,50\\,00\\,000\\). B has \\(100\\) times as many as A, so A has \\(7\\,50\\,000 ÷ 100 = 7\\,500\\).",
        "misconceptionId": "G6-OPSWAP:d2-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d2-B",
        "description": "Chose \\(7\\,000\\) bulbs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(7\\,00\\,000\\) by \\(100\\) and left the \\(50\\,000\\) out: \\(7\\,00\\,000 ÷ 100 = 7\\,000\\).",
        "remediation": "The \\(50\\,000\\) is divided too: \\(50\\,000 ÷ 100 = 500\\), so \\(7\\,000 + 500 = 7\\,500\\)."
      },
      {
        "misconceptionId": "G6-POW10:d2-C",
        "description": "Chose \\(75\\,000\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off one zero, which divides by \\(10\\): \\(7\\,50\\,000 ÷ 10 = 75\\,000\\).",
        "remediation": "A hundred times needs two zeros gone: \\(7\\,50\\,000 ÷ 100 = 7\\,500\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-D",
        "description": "Chose \\(7\\,50\\,00\\,000\\) bulbs",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(7\\,50\\,000\\) by \\(100\\) instead of dividing: \\(7\\,50\\,000 × 100 = 7\\,50\\,00\\,000\\).",
        "remediation": "B has \\(100\\) times as many as A, so A has \\(7\\,50\\,000 ÷ 100 = 7\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "tier": "T",
    "question": "Write \\(100\\,000\\,000\\) using Indian commas.",
    "options": [
      {
        "text": "\\(100\\,000\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(100\\,000\\,000\\). Handed back the numeral unchanged, with international commas, so nothing was converted: the Indian rule keeps three digits, then pairs.",
        "misconceptionId": "G6-SYSTEMS:d3-A"
      },
      {
        "text": "\\(10\\,00\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. Last comma after three digits, then pairs: \\(000\\), \\(00\\), \\(00\\) and \\(10\\) give \\(10\\,00\\,00\\,000\\), ten crore."
      },
      {
        "text": "\\(1\\,00\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,00\\,00\\,000\\). Took \\(100\\) million to be one crore, a crore as a hundred million, but a crore is ten million: \\(100\\) million is \\(10\\) crore.",
        "misconceptionId": "G6-SYSTEMS:d3-C"
      },
      {
        "text": "\\(1\\,00\\,00\\,00\\,00\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,00\\,00\\,00\\,00\\). Placed the commas in pairs all the way from the right, so the last group has two digits: the Indian rule keeps three digits at the right end.",
        "misconceptionId": "G6-SYSTEMS:d3-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d3-A",
        "description": "Chose \\(100\\,000\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Handed back the numeral unchanged, with international commas, so nothing was converted: the Indian rule keeps three digits, then pairs.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-C",
        "description": "Chose \\(1\\,00\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took \\(100\\) million to be one crore, a crore as a hundred million, but a crore is ten million: \\(100\\) million is \\(10\\) crore.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-D",
        "description": "Chose \\(1\\,00\\,00\\,00\\,00\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the commas in pairs all the way from the right, so the last group has two digits: the Indian rule keeps three digits at the right end.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "tier": "H",
    "question": "Which equals \\(12 × 45 + 12 × 55\\)?",
    "options": [
      {
        "text": "\\(24 × 100\\)",
        "correct": false,
        "feedback": "Chose \\(24 × 100\\). Added the two 12s, \\(12 + 12 = 24\\), and \\(45 + 55 = 100\\), then multiplied. The common \\(12\\) is used once: \\(12 × 100 = 1\\,200\\), but \\(24 × 100 = 2\\,400\\).",
        "misconceptionId": "G6-OTHER:d4-A"
      },
      {
        "text": "\\(12 × 45 × 55\\)",
        "correct": false,
        "feedback": "Chose \\(12 × 45 × 55\\). Joined the two products with × instead of +. \\(12 × 45 × 55 = 29\\,700\\), but \\(12 × 45 + 12 × 55 = 540 + 660 = 1\\,200\\).",
        "misconceptionId": "G6-WRONGOP:d4-B"
      },
      {
        "text": "\\(12 × 100\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\) is common, and \\(45 + 55 = 100\\), so the sum is \\(12 × 100\\). Check: \\(540 + 660 = 1\\,200 = 12 × 100\\)."
      },
      {
        "text": "\\(12 + 100\\)",
        "correct": false,
        "feedback": "Chose \\(12 + 100\\). Added \\(45 + 55 = 100\\) but then added the \\(12\\) instead of multiplying by it. \\(12 + 100 = 112\\), while \\(540 + 660 = 1\\,200 = 12 × 100\\).",
        "misconceptionId": "G6-OPSWAP:d4-D"
      }
    ],
    "backward": "The laws of arithmetic used without their names, from Stage 6, extended here past using them without their names.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d4-A",
        "description": "Chose \\(24 × 100\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two 12s, \\(12 + 12 = 24\\), and \\(45 + 55 = 100\\), then multiplied.",
        "remediation": "The common \\(12\\) is used once: \\(12 × 100 = 1\\,200\\), but \\(24 × 100 = 2\\,400\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d4-B",
        "description": "Chose \\(12 × 45 × 55\\)",
        "rootCause": "Wrong Operation Substituted — Joined the two products with × instead of +.",
        "remediation": "\\(12 × 45 × 55 = 29\\,700\\), but \\(12 × 45 + 12 × 55 = 540 + 660 = 1\\,200\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d4-D",
        "description": "Chose \\(12 + 100\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(45 + 55 = 100\\) but then added the \\(12\\) instead of multiplying by it.",
        "remediation": "\\(12 + 100 = 112\\), while \\(540 + 660 = 1\\,200 = 12 × 100\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "Using \\(4\\), \\(0\\), \\(7\\), \\(2\\), \\(9\\) once each, form the smallest \\(5\\)-digit number.",
    "options": [
      {
        "text": "\\(2\\,479\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,479\\). Arranged the digits \\(0\\), \\(2\\), \\(4\\), \\(7\\), \\(9\\) from smallest to greatest and began with \\(0\\). A leading \\(0\\) gives only a \\(4\\)-digit number, \\(2\\,479\\); a \\(5\\)-digit number needs \\(2\\) first, then \\(0\\).",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(20\\,479\\)",
        "correct": true,
        "feedback": "Correct. \\(0\\) cannot come first, so start with the next smallest digit, \\(2\\), then \\(0\\), then \\(4\\), \\(7\\), \\(9\\): \\(20\\,479\\)."
      },
      {
        "text": "\\(97\\,420\\)",
        "correct": false,
        "feedback": "Chose \\(97\\,420\\). Arranged the digits from greatest to smallest, \\(9\\), \\(7\\), \\(4\\), \\(2\\), \\(0\\), which gives the greatest number. The smallest needs the small digits in the big places.",
        "misconceptionId": "G6-COMPARE:d5-C"
      },
      {
        "text": "\\(24\\,790\\)",
        "correct": false,
        "feedback": "Chose \\(24\\,790\\). Put \\(2\\) first, then moved the \\(0\\) to the end after \\(4\\), \\(7\\), \\(9\\) because a number cannot begin with \\(0\\). The \\(0\\) can sit second: \\(20\\,479\\) is smaller than \\(24\\,790\\).",
        "misconceptionId": "G6-COMPARE:d5-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(2\\,479\\)",
        "rootCause": "Values Not Actually Compared — Arranged the digits \\(0\\), \\(2\\), \\(4\\), \\(7\\), \\(9\\) from smallest to greatest and began with \\(0\\).",
        "remediation": "A leading \\(0\\) gives only a \\(4\\)-digit number, \\(2\\,479\\); a \\(5\\)-digit number needs \\(2\\) first, then \\(0\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-C",
        "description": "Chose \\(97\\,420\\)",
        "rootCause": "Values Not Actually Compared — Arranged the digits from greatest to smallest, \\(9\\), \\(7\\), \\(4\\), \\(2\\), \\(0\\), which gives the greatest number.",
        "remediation": "The smallest needs the small digits in the big places."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-D",
        "description": "Chose \\(24\\,790\\)",
        "rootCause": "Values Not Actually Compared — Put \\(2\\) first, then moved the \\(0\\) to the end after \\(4\\), \\(7\\), \\(9\\) because a number cannot begin with \\(0\\).",
        "remediation": "The \\(0\\) can sit second: \\(20\\,479\\) is smaller than \\(24\\,790\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "tier": "T",
    "question": "\\(8\\,00\\,000\\) tablets are packed \\(100\\) to a box. \\(2\\,500\\) boxes fail. How many good boxes?",
    "options": [
      {
        "text": "\\(6\\,500\\) boxes",
        "correct": false,
        "feedback": "Chose \\(6\\,500\\) boxes. Divided \\(8\\,00\\,000\\) by \\(100\\) to get \\(8\\,000\\) boxes, then subtracted the smaller digit from the larger in each column: \\(8 − 2 = 6\\) and \\(5 − 0 = 5\\) give \\(6\\,500\\); the right working is \\(8\\,000 − 2\\,500 = 5\\,500\\).",
        "misconceptionId": "G6-BORROW:d6-A"
      },
      {
        "text": "\\(7\\,975\\) boxes",
        "correct": false,
        "feedback": "Chose \\(7\\,975\\) boxes. Subtracted \\(2\\,500\\) from \\(8\\,00\\,000\\) as if the failed boxes were tablets, then divided by \\(100\\): \\(8\\,00\\,000 − 2\\,500 = 7\\,97\\,500\\) and \\(7\\,97\\,500 ÷ 100 = 7\\,975\\).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "\\(8\\,000\\) boxes",
        "correct": false,
        "feedback": "Chose \\(8\\,000\\) boxes. Divided \\(8\\,00\\,000\\) by \\(100\\) to get \\(8\\,000\\) boxes and stopped, without taking away the failed boxes; \\(8\\,000 − 2\\,500 = 5\\,500\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(5\\,500\\) boxes",
        "correct": true,
        "feedback": "Correct. \\(8\\,00\\,000 ÷ 100 = 8\\,000\\) boxes, and \\(8\\,000 − 2\\,500 = 5\\,500\\) boxes."
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d6-A",
        "description": "Chose \\(6\\,500\\) boxes",
        "rootCause": "Borrowing Error in Subtraction — Divided \\(8\\,00\\,000\\) by \\(100\\) to get \\(8\\,000\\) boxes, then subtracted the smaller digit from the larger in each column: \\(8 − 2 = 6\\) and \\(5 − 0 = 5\\) give \\(6\\,500\\); the right working is \\(8\\,000 − 2\\,500 = 5\\,500\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose \\(7\\,975\\) boxes",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(2\\,500\\) from \\(8\\,00\\,000\\) as if the failed boxes were tablets, then divided by \\(100\\): \\(8\\,00\\,000 − 2\\,500 = 7\\,97\\,500\\) and \\(7\\,97\\,500 ÷ 100 = 7\\,975\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-C",
        "description": "Chose \\(8\\,000\\) boxes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(8\\,00\\,000\\) by \\(100\\) to get \\(8\\,000\\) boxes and stopped, without taking away the failed boxes; \\(8\\,000 − 2\\,500 = 5\\,500\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "tier": "S",
    "question": "Chart: lakhs \\(4\\), ten thousands \\(4\\), other places \\(0\\). Which statement is true?",
    "options": [
      {
        "text": "The first \\(4\\) is worth \\(10\\) times the second",
        "correct": true,
        "feedback": "Correct. The 4s sit in the lakhs and ten thousands places, so they are worth \\(4\\,00\\,000\\) and \\(40\\,000\\), and \\(4\\,00\\,000\\) is \\(10\\) times \\(40\\,000\\)."
      },
      {
        "text": "The two 4s are worth the same",
        "correct": false,
        "feedback": "Chose The two 4s are worth the same. Treated both 4s as worth \\(4\\) because they are the same digit. The first is worth \\(4 × 1\\,00\\,000 = 4\\,00\\,000\\) and the second \\(4 × 10\\,000 = 40\\,000\\).",
        "misconceptionId": "G6-PLACEVALUE:d7-B"
      },
      {
        "text": "The first \\(4\\) is worth \\(100\\) times the second",
        "correct": false,
        "feedback": "Chose The first \\(4\\) is worth \\(100\\) times the second. Counted the comma between the 4s as a place, making a gap of two places and a ratio of \\(100\\). The 4s sit one place apart, so \\(4\\,00\\,000\\) is \\(10\\) times \\(40\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d7-C"
      },
      {
        "text": "Together the two 4s are worth \\(8\\)",
        "correct": false,
        "feedback": "Chose Together the two 4s are worth \\(8\\). Added the face values \\(4 + 4 = 8\\) and ignored the places. Together they are worth \\(4\\,00\\,000 + 40\\,000 = 4\\,40\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d7-B",
        "description": "Chose The two 4s are worth the same",
        "rootCause": "Place Value Confused (Digit Value) — Treated both 4s as worth \\(4\\) because they are the same digit.",
        "remediation": "The first is worth \\(4 × 1\\,00\\,000 = 4\\,00\\,000\\) and the second \\(4 × 10\\,000 = 40\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d7-C",
        "description": "Chose The first \\(4\\) is worth \\(100\\) times the second",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted the comma between the 4s as a place, making a gap of two places and a ratio of \\(100\\).",
        "remediation": "The 4s sit one place apart, so \\(4\\,00\\,000\\) is \\(10\\) times \\(40\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose Together the two 4s are worth \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the face values \\(4 + 4 = 8\\) and ignored the places.",
        "remediation": "Together they are worth \\(4\\,00\\,000 + 40\\,000 = 4\\,40\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "tier": "C",
    "question": "A holds \\(2\\,500\\) bottles; B holds \\(100\\) times as many. How many more in B?",
    "options": [
      {
        "text": "\\(2\\,50\\,000\\) bottles",
        "correct": false,
        "feedback": "Chose \\(2\\,50\\,000\\) bottles. Multiplied \\(2\\,500\\) by \\(100\\) to get B, \\(2\\,50\\,000\\), and gave that as the answer without subtracting A. The extra in B is \\(2\\,50\\,000 − 2\\,500 = 2\\,47\\,500\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(2\\,52\\,500\\) bottles",
        "correct": false,
        "feedback": "Chose \\(2\\,52\\,500\\) bottles. Added A to B instead of subtracting: \\(2\\,50\\,000 + 2\\,500 = 2\\,52\\,500\\). How many more means the difference: \\(2\\,50\\,000 − 2\\,500 = 2\\,47\\,500\\).",
        "misconceptionId": "G6-OPSWAP:d8-B"
      },
      {
        "text": "\\(2\\,47\\,500\\) bottles",
        "correct": true,
        "feedback": "Correct. B holds \\(2\\,500 × 100 = 2\\,50\\,000\\), and \\(2\\,50\\,000 − 2\\,500 = 2\\,47\\,500\\)."
      },
      {
        "text": "\\(22\\,500\\) bottles",
        "correct": false,
        "feedback": "Chose \\(22\\,500\\) bottles. Multiplied by \\(10\\) instead of \\(100\\) to get B: \\(2\\,500 × 10 = 25\\,000\\), and \\(25\\,000 − 2\\,500 = 22\\,500\\). B has \\(100\\) times as many: \\(2\\,500 × 100 = 2\\,50\\,000\\), and the difference is \\(2\\,47\\,500\\).",
        "misconceptionId": "G6-WRONGOP:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d8-A",
        "description": "Chose \\(2\\,50\\,000\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(2\\,500\\) by \\(100\\) to get B, \\(2\\,50\\,000\\), and gave that as the answer without subtracting A.",
        "remediation": "The extra in B is \\(2\\,50\\,000 − 2\\,500 = 2\\,47\\,500\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d8-B",
        "description": "Chose \\(2\\,52\\,500\\) bottles",
        "rootCause": "Wrong Operation Substituted — Added A to B instead of subtracting: \\(2\\,50\\,000 + 2\\,500 = 2\\,52\\,500\\).",
        "remediation": "How many more means the difference: \\(2\\,50\\,000 − 2\\,500 = 2\\,47\\,500\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d8-D",
        "description": "Chose \\(22\\,500\\) bottles",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(10\\) instead of \\(100\\) to get B: \\(2\\,500 × 10 = 25\\,000\\), and \\(25\\,000 − 2\\,500 = 22\\,500\\).",
        "remediation": "B has \\(100\\) times as many: \\(2\\,500 × 100 = 2\\,50\\,000\\), and the difference is \\(2\\,47\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "tier": "H",
    "question": "Read \\(148\\,060\\,000\\) in the Indian system.",
    "options": [
      {
        "text": "fourteen crore eight lakh sixty thousand",
        "correct": false,
        "feedback": "Chose fourteen crore eight lakh sixty thousand. Read the lakh pair \\(80\\) as \\(8\\), dropping its zero, so the lakhs are one tenth of what they should be: \\(80\\) is eighty.",
        "misconceptionId": "G6-SYSTEMS:d9-A"
      },
      {
        "text": "fourteen crore eighty lakh sixty thousand",
        "correct": true,
        "feedback": "Correct. Regroup for India: \\(14\\,80\\,60\\,000\\), which reads fourteen crore, eighty lakh, sixty thousand."
      },
      {
        "text": "fourteen crore eighty lakh six thousand",
        "correct": false,
        "feedback": "Chose fourteen crore eighty lakh six thousand. Read the thousand pair \\(60\\) as \\(6\\), dropping its zero, so the thousands are one tenth of what they should be: \\(60\\) is sixty.",
        "misconceptionId": "G6-PAIRS:d9-C"
      },
      {
        "text": "one hundred forty eight lakh sixty thousand",
        "correct": false,
        "feedback": "Chose one hundred forty eight lakh sixty thousand. Kept the international group \\(148\\) and named it lakh, reading the digits in threes, but the Indian groups are \\(14\\), \\(80\\), \\(60\\) and \\(000\\).",
        "misconceptionId": "G6-SYSTEMS:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d9-A",
        "description": "Chose fourteen crore eight lakh sixty thousand",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the lakh pair \\(80\\) as \\(8\\), dropping its zero, so the lakhs are one tenth of what they should be: \\(80\\) is eighty.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PAIRS:d9-C",
        "description": "Chose fourteen crore eighty lakh six thousand",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the thousand pair \\(60\\) as \\(6\\), dropping its zero, so the thousands are one tenth of what they should be: \\(60\\) is sixty.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-D",
        "description": "Chose one hundred forty eight lakh sixty thousand",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Kept the international group \\(148\\) and named it lakh, reading the digits in threes, but the Indian groups are \\(14\\), \\(80\\), \\(60\\) and \\(000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "tier": "T",
    "question": "What do \\(7\\,200 ÷ 0\\) and \\(0 ÷ 7\\,200\\) give?",
    "options": [
      {
        "text": "No answer, then \\(0\\)",
        "correct": true,
        "feedback": "Correct. No number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer; and \\(7\\,200 × 0 = 0\\), so \\(0 ÷ 7\\,200 = 0\\)."
      },
      {
        "text": "\\(0\\), then \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), then \\(0\\). Treated \\(7\\,200 ÷ 0\\) as \\(0\\), as if sharing among no one leaves nothing. No number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:d10-B"
      },
      {
        "text": "\\(0\\), then no answer",
        "correct": false,
        "feedback": "Chose \\(0\\), then no answer. Put the zero in the wrong place: took \\(7\\,200 ÷ 0\\) as \\(0\\) and \\(0 ÷ 7\\,200\\) as having no answer. \\(7\\,200 × 0 = 0\\), so \\(0 ÷ 7\\,200 = 0\\); no number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:d10-C"
      },
      {
        "text": "\\(7\\,200\\), then \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,200\\), then \\(0\\). Left \\(7\\,200\\) unchanged when dividing by \\(0\\), as dividing by \\(1\\) does. No number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROPERTY:d10-B",
        "description": "Chose \\(0\\), then \\(0\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Treated \\(7\\,200 ÷ 0\\) as \\(0\\), as if sharing among no one leaves nothing.",
        "remediation": "No number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer."
      },
      {
        "misconceptionId": "G6-PROPERTY:d10-C",
        "description": "Chose \\(0\\), then no answer",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Put the zero in the wrong place: took \\(7\\,200 ÷ 0\\) as \\(0\\) and \\(0 ÷ 7\\,200\\) as having no answer.",
        "remediation": "\\(7\\,200 × 0 = 0\\), so \\(0 ÷ 7\\,200 = 0\\); no number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer."
      },
      {
        "misconceptionId": "G6-PROPERTY:d10-D",
        "description": "Chose \\(7\\,200\\), then \\(0\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Left \\(7\\,200\\) unchanged when dividing by \\(0\\), as dividing by \\(1\\) does.",
        "remediation": "No number times \\(0\\) gives \\(7\\,200\\), so \\(7\\,200 ÷ 0\\) has no answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "What is the smallest \\(6\\)-digit ticket count with all digits different?",
    "options": [
      {
        "text": "\\(1\\,00\\,000\\) tickets",
        "correct": false,
        "feedback": "Chose \\(1\\,00\\,000\\) tickets. Wrote the smallest \\(6\\)-digit number, \\(1\\,00\\,000\\), and ignored that all digits must differ. It repeats \\(0\\) five times; the digits must all be different.",
        "misconceptionId": "G6-PLACEVALUE:d11-A"
      },
      {
        "text": "\\(9\\,87\\,654\\) tickets",
        "correct": false,
        "feedback": "Chose \\(9\\,87\\,654\\) tickets. Wrote the greatest \\(6\\)-digit number with different digits, \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\), \\(4\\), which answers for greatest. The smallest starts with the smallest digits, \\(1\\), then \\(0\\).",
        "misconceptionId": "G6-PLACEVALUE:d11-B"
      },
      {
        "text": "\\(1\\,23\\,450\\) tickets",
        "correct": false,
        "feedback": "Chose \\(1\\,23\\,450\\) tickets. Wrote the digits in ascending order but moved the \\(0\\) to the end, as if a \\(0\\) could not sit second. A \\(0\\) may sit in any place except the first, so \\(1\\,02\\,345\\) is smaller than \\(1\\,23\\,450\\).",
        "misconceptionId": "G6-COMPARE:d11-C"
      },
      {
        "text": "\\(1\\,02\\,345\\) tickets",
        "correct": true,
        "feedback": "Correct. \\(1\\) must come first, since \\(0\\) cannot lead; then the smallest unused digits in order: \\(0\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) give \\(1\\,02\\,345\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d11-A",
        "description": "Chose \\(1\\,00\\,000\\) tickets",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the smallest \\(6\\)-digit number, \\(1\\,00\\,000\\), and ignored that all digits must differ.",
        "remediation": "It repeats \\(0\\) five times; the digits must all be different."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d11-B",
        "description": "Chose \\(9\\,87\\,654\\) tickets",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the greatest \\(6\\)-digit number with different digits, \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\), \\(4\\), which answers for greatest.",
        "remediation": "The smallest starts with the smallest digits, \\(1\\), then \\(0\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-C",
        "description": "Chose \\(1\\,23\\,450\\) tickets",
        "rootCause": "Values Not Actually Compared — Wrote the digits in ascending order but moved the \\(0\\) to the end, as if a \\(0\\) could not sit second.",
        "remediation": "A \\(0\\) may sit in any place except the first, so \\(1\\,02\\,345\\) is smaller than \\(1\\,23\\,450\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "tier": "S",
    "question": "Plant A made \\(3\\,400\\,000\\) bicycles, \\(650\\,000\\) fewer than plant B. How many did B make?",
    "options": [
      {
        "text": "\\(2\\,750\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(2\\,750\\,000\\) bicycles. Subtracted \\(650\\,000\\) from plant A's total because the word fewer appeared, but A is the smaller plant: \\(3\\,400\\,000 − 650\\,000 = 2\\,750\\,000\\).",
        "misconceptionId": "G6-COMPARE:d12-A"
      },
      {
        "text": "\\(3\\,465\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(3\\,465\\,000\\) bicycles. Added \\(650\\,000\\) one place out of line, as \\(65\\,000\\): \\(3\\,400\\,000 + 65\\,000 = 3\\,465\\,000\\); the right sum is \\(3\\,400\\,000 + 650\\,000 = 4\\,050\\,000\\).",
        "misconceptionId": "G6-DECIMAL:d12-B"
      },
      {
        "text": "\\(4\\,050\\,000\\) bicycles",
        "correct": true,
        "feedback": "Correct. A made fewer than B, so B made \\(3\\,400\\,000 + 650\\,000 = 4\\,050\\,000\\) bicycles."
      },
      {
        "text": "\\(4\\,000\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(4\\,000\\,000\\) bicycles. Added only the \\(600\\,000\\) of \\(650\\,000\\) and dropped the \\(50\\,000\\): \\(3\\,400\\,000 + 600\\,000 = 4\\,000\\,000\\); the full sum is \\(4\\,050\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d12-A",
        "description": "Chose \\(2\\,750\\,000\\) bicycles",
        "rootCause": "Values Not Actually Compared — Subtracted \\(650\\,000\\) from plant A's total because the word fewer appeared, but A is the smaller plant: \\(3\\,400\\,000 − 650\\,000 = 2\\,750\\,000\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-DECIMAL:d12-B",
        "description": "Chose \\(3\\,465\\,000\\) bicycles",
        "rootCause": "Decimal Point Shift — Added \\(650\\,000\\) one place out of line, as \\(65\\,000\\): \\(3\\,400\\,000 + 65\\,000 = 3\\,465\\,000\\); the right sum is \\(3\\,400\\,000 + 650\\,000 = 4\\,050\\,000\\).",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-D",
        "description": "Chose \\(4\\,000\\,000\\) bicycles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the \\(600\\,000\\) of \\(650\\,000\\) and dropped the \\(50\\,000\\): \\(3\\,400\\,000 + 600\\,000 = 4\\,000\\,000\\); the full sum is \\(4\\,050\\,000\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "tier": "H",
    "question": "\\(8\\)-digit seat count: crores digit \\(6\\); lakhs digit half of \\(6\\); thousands digit \\(5\\) more than lakhs; rest \\(0\\). Which?",
    "options": [
      {
        "text": "\\(6\\,03\\,05\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(6\\,03\\,05\\,000\\) seats. Used \\(5\\) itself as the thousands digit instead of \\(5\\) more than the lakhs digit \\(3\\). The thousands digit is \\(3 + 5 = 8\\).",
        "misconceptionId": "G6-SYSTEMS:d13-A"
      },
      {
        "text": "\\(6\\,30\\,80\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(6\\,30\\,80\\,000\\) seats. Put the lakhs digit in the ten lakhs place and the thousands digit in the ten thousands place, one place too far left each. The digits \\(3\\) and \\(8\\) belong in the lakhs and thousands places: \\(6\\,03\\,08\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d13-B"
      },
      {
        "text": "\\(6\\,03\\,08\\,000\\) seats",
        "correct": true,
        "feedback": "Correct. The lakhs digit is half of \\(6\\), so \\(6 ÷ 2 = 3\\); the thousands digit is \\(3 + 5 = 8\\); with \\(6\\) in the crores place and zeros elsewhere the numeral is \\(6\\,03\\,08\\,000\\)."
      },
      {
        "text": "\\(63\\,08\\,000\\) seats",
        "correct": false,
        "feedback": "Chose \\(63\\,08\\,000\\) seats. Wrote the \\(6\\) and \\(3\\) side by side, skipping the \\(0\\) for the ten lakhs place, so the numeral has only \\(7\\) digits. An \\(8\\)-digit count keeps that \\(0\\): \\(6\\,03\\,08\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d13-A",
        "description": "Chose \\(6\\,03\\,05\\,000\\) seats",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Used \\(5\\) itself as the thousands digit instead of \\(5\\) more than the lakhs digit \\(3\\).",
        "remediation": "The thousands digit is \\(3 + 5 = 8\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d13-B",
        "description": "Chose \\(6\\,30\\,80\\,000\\) seats",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Put the lakhs digit in the ten lakhs place and the thousands digit in the ten thousands place, one place too far left each.",
        "remediation": "The digits \\(3\\) and \\(8\\) belong in the lakhs and thousands places: \\(6\\,03\\,08\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d13-D",
        "description": "Chose \\(63\\,08\\,000\\) seats",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the \\(6\\) and \\(3\\) side by side, skipping the \\(0\\) for the ten lakhs place, so the numeral has only \\(7\\) digits.",
        "remediation": "An \\(8\\)-digit count keeps that \\(0\\): \\(6\\,03\\,08\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "tier": "T",
    "question": "Multiply \\(360\\) bulbs by \\(10\\,000\\), then divide by \\(100\\). How many bulbs?",
    "options": [
      {
        "text": "\\(36\\,000\\) bulbs",
        "correct": true,
        "feedback": "Correct. \\(360 × 10\\,000 = 36\\,00\\,000\\), then \\(36\\,00\\,000 ÷ 100 = 36\\,000\\)."
      },
      {
        "text": "\\(30\\,060\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(30\\,060\\) bulbs. Applied the net × \\(100\\) to the \\(300\\) only and left the \\(60\\) alone: \\(300 × 100 = 30\\,000\\), then \\(30\\,000 + 60 = 30\\,060\\). The \\(60\\) changes too: \\(360 × 100 = 36\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(3\\,60\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(3\\,60\\,000\\) bulbs. Divided by \\(10\\) at the second step, striking one zero: \\(36\\,00\\,000 ÷ 10 = 3\\,60\\,000\\). A hundred needs two zeros gone: \\(36\\,00\\,000 ÷ 100 = 36\\,000\\).",
        "misconceptionId": "G6-POW10:d14-C"
      },
      {
        "text": "\\(36\\,00\\,00\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(36\\,00\\,00\\,000\\) bulbs. Added zeros at both steps, four for \\(10\\,000\\) and two more for \\(100\\), instead of removing two: \\(360\\) followed by six zeros is \\(36\\,00\\,00\\,000\\). Dividing takes zeros off: \\(36\\,00\\,000 ÷ 100 = 36\\,000\\).",
        "misconceptionId": "G6-POW10:d14-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d14-B",
        "description": "Chose \\(30\\,060\\) bulbs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the net × \\(100\\) to the \\(300\\) only and left the \\(60\\) alone: \\(300 × 100 = 30\\,000\\), then \\(30\\,000 + 60 = 30\\,060\\).",
        "remediation": "The \\(60\\) changes too: \\(360 × 100 = 36\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d14-C",
        "description": "Chose \\(3\\,60\\,000\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Divided by \\(10\\) at the second step, striking one zero: \\(36\\,00\\,000 ÷ 10 = 3\\,60\\,000\\).",
        "remediation": "A hundred needs two zeros gone: \\(36\\,00\\,000 ÷ 100 = 36\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d14-D",
        "description": "Chose \\(36\\,00\\,00\\,000\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Added zeros at both steps, four for \\(10\\,000\\) and two more for \\(100\\), instead of removing two: \\(360\\) followed by six zeros is \\(36\\,00\\,00\\,000\\).",
        "remediation": "Dividing takes zeros off: \\(36\\,00\\,000 ÷ 100 = 36\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "tier": "C",
    "question": "A state has \\(45\\) million people. How many lakhs is that?",
    "options": [
      {
        "text": "\\(54\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(54\\) lakhs. Split \\(45\\) million into \\(4\\) crore \\(50\\) lakh and added the two counts, \\(4 + 50 = 54\\), but a crore is \\(100\\) lakh, not \\(1\\) lakh.",
        "misconceptionId": "G6-SYSTEMS:d15-A"
      },
      {
        "text": "\\(45\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(45\\) lakhs. Read the million as a lakh, keeping the \\(45\\), but a million is ten lakh: \\(45 × 10 = 450\\).",
        "misconceptionId": "G6-SYSTEMS:d15-B"
      },
      {
        "text": "\\(405\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(405\\) lakhs. Split \\(45\\) into \\(4\\) crore and \\(5\\) lakh, \\(4 × 100 + 5 = 405\\), reading the digits one at a time, but the \\(5\\) stands for \\(50\\) lakh.",
        "misconceptionId": "G6-SYSTEMS:d15-C"
      },
      {
        "text": "\\(450\\) lakhs",
        "correct": true,
        "feedback": "Correct. A million is \\(10\\) lakh, so \\(45\\) million is \\(45 × 10 = 450\\) lakhs."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d15-A",
        "description": "Chose \\(54\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Split \\(45\\) million into \\(4\\) crore \\(50\\) lakh and added the two counts, \\(4 + 50 = 54\\), but a crore is \\(100\\) lakh, not \\(1\\) lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-B",
        "description": "Chose \\(45\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the million as a lakh, keeping the \\(45\\), but a million is ten lakh: \\(45 × 10 = 450\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-C",
        "description": "Chose \\(405\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Split \\(45\\) into \\(4\\) crore and \\(5\\) lakh, \\(4 × 100 + 5 = 405\\), reading the digits one at a time, but the \\(5\\) stands for \\(50\\) lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "tier": "S",
    "question": "Name the property: \\(1 × 6\\,208 = 6\\,208\\).",
    "options": [
      {
        "text": "the identity property of addition",
        "correct": false,
        "feedback": "Chose the identity property of addition. Matched the line to adding \\(0\\), which also leaves a number unchanged, but this line multiplies by \\(1\\). The addition one is \\(0 + 6\\,208 = 6\\,208\\).",
        "misconceptionId": "G6-WRONGOP:d16-A"
      },
      {
        "text": "the identity property of multiplication",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(1\\) leaves a number unchanged: \\(1 × 6\\,208 = 6\\,208\\)."
      },
      {
        "text": "the commutative property of multiplication",
        "correct": false,
        "feedback": "Chose the commutative property of multiplication. Took the \\(1\\) and \\(6\\,208\\) for a swap of order, but nothing is swapped: the right side is just \\(6\\,208\\).",
        "misconceptionId": "G6-DIGITORDER:d16-C"
      },
      {
        "text": "the closure property of multiplication",
        "correct": false,
        "feedback": "Chose the closure property of multiplication. Read the product being a whole number as the point, but this line shows the number is unchanged by \\(1\\).",
        "misconceptionId": "G6-PROPERTY:d16-D"
      }
    ],
    "backward": "The laws of arithmetic used without their names, from Stage 6, extended here past using them without their names.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d16-A",
        "description": "Chose the identity property of addition",
        "rootCause": "Wrong Operation Substituted — Matched the line to adding \\(0\\), which also leaves a number unchanged, but this line multiplies by \\(1\\).",
        "remediation": "The addition one is \\(0 + 6\\,208 = 6\\,208\\)."
      },
      {
        "misconceptionId": "G6-DIGITORDER:d16-C",
        "description": "Chose the commutative property of multiplication",
        "rootCause": "Digits Arranged in the Wrong Order — Took the \\(1\\) and \\(6\\,208\\) for a swap of order, but nothing is swapped: the right side is just \\(6\\,208\\).",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G6-PROPERTY:d16-D",
        "description": "Chose the closure property of multiplication",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Read the product being a whole number as the point, but this line shows the number is unchanged by \\(1\\).",
        "remediation": "Name the property by what the line does: swapping order (commutative), regrouping (associative), splitting a number (distributive), adding 0 or multiplying by 1 (identity)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "Nearest ten thousand: which rounding is wrong?",
    "options": [
      {
        "text": "\\(2\\,98\\,000\\) to \\(2\\,10\\,000\\)",
        "correct": true,
        "feedback": "Correct. The thousands digit \\(8\\) rounds \\(2\\,90\\,000\\) up by \\(10\\,000\\); \\(9\\) ten thousands plus \\(1\\) is \\(10\\), which carries into the lakhs, so \\(2\\,98\\,000\\) rounds to \\(3\\,00\\,000\\). The \\(10\\) was written beside the \\(2\\) with no carry."
      },
      {
        "text": "\\(6\\,04\\,999\\) to \\(6\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,04\\,999\\) to \\(6\\,00\\,000\\). Read the last three digits, \\(999\\), as the ones that decide, so this looked wrong. Only the thousands digit decides: it is \\(4\\), so \\(6\\,04\\,999\\) rounds down to \\(6\\,00\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-ROUND:d17-B"
      },
      {
        "text": "\\(7\\,49\\,999\\) to \\(7\\,50\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,49\\,999\\) to \\(7\\,50\\,000\\). Looked only at the \\(4\\) in the ten thousands place and kept \\(7\\,40\\,000\\), so this looked wrong. The thousands digit is \\(9\\), which rounds up, so \\(7\\,49\\,999\\) rounds to \\(7\\,50\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-PLACEVALUE:d17-C"
      },
      {
        "text": "\\(4\\,95\\,000\\) to \\(5\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,95\\,000\\) to \\(5\\,00\\,000\\). Took halfway, a thousands digit of \\(5\\), as rounding down, so this looked wrong. A thousands digit of \\(5\\) rounds up, so \\(4\\,95\\,000\\) rounds to \\(5\\,00\\,000\\), and that rounding is correct.",
        "misconceptionId": "G6-ROUND:d17-D"
      }
    ],
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d17-B",
        "description": "Chose \\(6\\,04\\,999\\) to \\(6\\,00\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Read the last three digits, \\(999\\), as the ones that decide, so this looked wrong.",
        "remediation": "Only the thousands digit decides: it is \\(4\\), so \\(6\\,04\\,999\\) rounds down to \\(6\\,00\\,000\\), and that rounding is correct."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d17-C",
        "description": "Chose \\(7\\,49\\,999\\) to \\(7\\,50\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — Looked only at the \\(4\\) in the ten thousands place and kept \\(7\\,40\\,000\\), so this looked wrong.",
        "remediation": "The thousands digit is \\(9\\), which rounds up, so \\(7\\,49\\,999\\) rounds to \\(7\\,50\\,000\\), and that rounding is correct."
      },
      {
        "misconceptionId": "G6-ROUND:d17-D",
        "description": "Chose \\(4\\,95\\,000\\) to \\(5\\,00\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Took halfway, a thousands digit of \\(5\\), as rounding down, so this looked wrong.",
        "remediation": "A thousands digit of \\(5\\) rounds up, so \\(4\\,95\\,000\\) rounds to \\(5\\,00\\,000\\), and that rounding is correct."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "tier": "H",
    "question": "Three candidates got \\(8\\,30\\,000\\) votes in all. B got \\(40\\,000\\) more than A; C got \\(1\\,10\\,000\\) fewer than A. Votes for C?",
    "options": [
      {
        "text": "\\(4\\,10\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(4\\,10\\,000\\) votes. Found A's \\(3\\,00\\,000\\) votes, then added C's gap instead of subtracting it, misreading fewer as more: \\(3\\,00\\,000 + 1\\,10\\,000 = 4\\,10\\,000\\).",
        "misconceptionId": "G6-OPSWAP:d18-A"
      },
      {
        "text": "\\(3\\,00\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,000\\) votes. Added \\(70\\,000\\) to the total and divided by \\(3\\) to find A's \\(3\\,00\\,000\\) votes, then gave A's votes instead of C's: \\(8\\,30\\,000 + 70\\,000 = 9\\,00\\,000\\) and \\(9\\,00\\,000 ÷ 3 = 3\\,00\\,000\\).",
        "misconceptionId": "G6-WRONGOP:d18-B"
      },
      {
        "text": "\\(1\\,90\\,000\\) votes",
        "correct": true,
        "feedback": "Correct. B is \\(40\\,000\\) above A and C is \\(1\\,10\\,000\\) below A, so the three together are three times A's votes less \\(70\\,000\\). \\(8\\,30\\,000 + 70\\,000 = 9\\,00\\,000\\); \\(9\\,00\\,000 ÷ 3 = 3\\,00\\,000\\) for A; \\(3\\,00\\,000 − 1\\,10\\,000 = 1\\,90\\,000\\) votes for C."
      },
      {
        "text": "\\(1\\,50\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(1\\,50\\,000\\) votes. Subtracted both gaps from A's \\(3\\,00\\,000\\) votes, as if B's gap also lowered C: \\(3\\,00\\,000 − 40\\,000 = 2\\,60\\,000\\) and \\(2\\,60\\,000 − 1\\,10\\,000 = 1\\,50\\,000\\).",
        "misconceptionId": "G6-RULE:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d18-A",
        "description": "Chose \\(4\\,10\\,000\\) votes",
        "rootCause": "Wrong Operation Substituted — Found A's \\(3\\,00\\,000\\) votes, then added C's gap instead of subtracting it, misreading fewer as more: \\(3\\,00\\,000 + 1\\,10\\,000 = 4\\,10\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d18-B",
        "description": "Chose \\(3\\,00\\,000\\) votes",
        "rootCause": "Wrong Operation Substituted — Added \\(70\\,000\\) to the total and divided by \\(3\\) to find A's \\(3\\,00\\,000\\) votes, then gave A's votes instead of C's: \\(8\\,30\\,000 + 70\\,000 = 9\\,00\\,000\\) and \\(9\\,00\\,000 ÷ 3 = 3\\,00\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d18-D",
        "description": "Chose \\(1\\,50\\,000\\) votes",
        "rootCause": "Sequence Rule Misread — Subtracted both gaps from A's \\(3\\,00\\,000\\) votes, as if B's gap also lowered C: \\(3\\,00\\,000 − 40\\,000 = 2\\,60\\,000\\) and \\(2\\,60\\,000 − 1\\,10\\,000 = 1\\,50\\,000\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "tier": "H",
    "question": "A district has \\(9\\) crore \\(9\\) lakh \\(9\\) thousand people. Write it with international commas.",
    "options": [
      {
        "text": "\\(99\\,009\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(99\\,009\\,000\\) people. Read \\(9\\) lakh as \\(9\\) million, a lakh as a million, so \\(90\\,000\\,000 + 9\\,000\\,000 + 9\\,000 = 99\\,009\\,000\\), but \\(9\\) lakh is \\(900\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d19-A"
      },
      {
        "text": "\\(90\\,099\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(90\\,099\\,000\\) people. Read \\(9\\) lakh as \\(90\\) thousand, a lakh as ten thousand, so \\(90\\,000\\,000 + 90\\,000 + 9\\,000 = 90\\,099\\,000\\), but a lakh is \\(100\\) thousand.",
        "misconceptionId": "G6-SYSTEMS:d19-B"
      },
      {
        "text": "\\(9\\,09\\,09\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(9\\,09\\,09\\,000\\) people. Wrote the Indian numeral and stopped, \\(9\\,09\\,09\\,000\\), but the question asks for international commas: groups of three from the right.",
        "misconceptionId": "G6-SYSTEMS:d19-C"
      },
      {
        "text": "\\(90\\,909\\,000\\) people",
        "correct": true,
        "feedback": "Correct. \\(9\\) crore is \\(90\\,000\\,000\\), \\(9\\) lakh is \\(900\\,000\\), \\(9\\) thousand is \\(9\\,000\\): \\(90\\,000\\,000 + 900\\,000 + 9\\,000 = 90\\,909\\,000\\) people."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d19-A",
        "description": "Chose \\(99\\,009\\,000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(9\\) lakh as \\(9\\) million, a lakh as a million, so \\(90\\,000\\,000 + 9\\,000\\,000 + 9\\,000 = 99\\,009\\,000\\), but \\(9\\) lakh is \\(900\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-B",
        "description": "Chose \\(90\\,099\\,000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(9\\) lakh as \\(90\\) thousand, a lakh as ten thousand, so \\(90\\,000\\,000 + 90\\,000 + 9\\,000 = 90\\,099\\,000\\), but a lakh is \\(100\\) thousand.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-C",
        "description": "Chose \\(9\\,09\\,09\\,000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the Indian numeral and stopped, \\(9\\,09\\,09\\,000\\), but the question asks for international commas: groups of three from the right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "tier": "H",
    "question": "The successor of A is \\(6\\,000\\). The predecessor of B is \\(7\\,000\\). Find \\(B − A\\).",
    "options": [
      {
        "text": "\\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\). Subtracted the two printed numbers, \\(7\\,000 − 6\\,000 = 1\\,000\\), without undoing the successor and predecessor. \\(A = 6\\,000 − 1 = 5\\,999\\) and \\(B = 7\\,000 + 1 = 7\\,001\\), so \\(B − A = 7\\,001 − 5\\,999 = 1\\,002\\).",
        "misconceptionId": "G6-PROPERTY:d20-A"
      },
      {
        "text": "\\(1\\,002\\)",
        "correct": true,
        "feedback": "Correct. \\(A = 6\\,000 − 1 = 5\\,999\\) and \\(B = 7\\,000 + 1 = 7\\,001\\), so \\(B − A = 7\\,001 − 5\\,999 = 1\\,002\\)."
      },
      {
        "text": "\\(1\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,001\\). Found \\(A = 5\\,999\\) but took B as \\(7\\,000\\), so \\(7\\,000 − 5\\,999 = 1\\,001\\). The predecessor of B is \\(7\\,000\\), so \\(B = 7\\,001\\) and \\(7\\,001 − 5\\,999 = 1\\,002\\).",
        "misconceptionId": "G6-PROPERTY:d20-C"
      },
      {
        "text": "\\(998\\)",
        "correct": false,
        "feedback": "Chose \\(998\\). Added \\(1\\) to \\(6\\,000\\) and took \\(1\\) from \\(7\\,000\\), giving \\(A = 6\\,001\\) and \\(B = 6\\,999\\), so \\(6\\,999 − 6\\,001 = 998\\). A is the number before \\(6\\,000\\) and B the number after \\(7\\,000\\): \\(7\\,001 − 5\\,999 = 1\\,002\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROPERTY:d20-A",
        "description": "Chose \\(1\\,000\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Subtracted the two printed numbers, \\(7\\,000 − 6\\,000 = 1\\,000\\), without undoing the successor and predecessor.",
        "remediation": "\\(A = 6\\,000 − 1 = 5\\,999\\) and \\(B = 7\\,000 + 1 = 7\\,001\\), so \\(B − A = 7\\,001 − 5\\,999 = 1\\,002\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d20-C",
        "description": "Chose \\(1\\,001\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Found \\(A = 5\\,999\\) but took B as \\(7\\,000\\), so \\(7\\,000 − 5\\,999 = 1\\,001\\).",
        "remediation": "The predecessor of B is \\(7\\,000\\), so \\(B = 7\\,001\\) and \\(7\\,001 − 5\\,999 = 1\\,002\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(998\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(1\\) to \\(6\\,000\\) and took \\(1\\) from \\(7\\,000\\), giving \\(A = 6\\,001\\) and \\(B = 6\\,999\\), so \\(6\\,999 − 6\\,001 = 998\\).",
        "remediation": "A is the number before \\(6\\,000\\) and B the number after \\(7\\,000\\): \\(7\\,001 − 5\\,999 = 1\\,002\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Rounded to the nearest ten thousand, which answer below is wrong?",
    "options": [
      {
        "text": "\\(5\\,05\\,000\\) to \\(5\\,10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,05\\,000\\) to \\(5\\,10\\,000\\). Truncated instead, keeping the \\(0\\) in the ten thousands place and dropping the rest, which gives \\(5\\,00\\,000\\). The thousands digit \\(5\\) means round up, so \\(5\\,10\\,000\\) is right.",
        "misconceptionId": "G6-ROUND:r1-A"
      },
      {
        "text": "\\(1\\,64\\,500\\) to \\(1\\,60\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,64\\,500\\) to \\(1\\,60\\,000\\). Rounded \\(4\\,500\\) up to \\(5\\,000\\) first and then rounded that up again, which gives \\(1\\,70\\,000\\). Rounding is done once, on the thousands digit \\(4\\), which stays down, so \\(1\\,60\\,000\\) is right.",
        "misconceptionId": "G6-ROUND:r1-B"
      },
      {
        "text": "\\(3\\,75\\,000\\) to \\(3\\,70\\,000\\)",
        "correct": true,
        "feedback": "Correct. The thousands digit is \\(5\\), which is halfway and rounds up to \\(3\\,80\\,000\\); \\(3\\,70\\,000\\) rounded the halfway case down."
      },
      {
        "text": "\\(8\\,99\\,600\\) to \\(9\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,99\\,600\\) to \\(9\\,00\\,000\\). Treated \\(9\\) as the top digit that cannot be raised, so the number stayed at \\(8\\,90\\,000\\). In fact \\(8\\,90\\,000 + 10\\,000 = 9\\,00\\,000\\), so \\(9\\,00\\,000\\) is right.",
        "misconceptionId": "G6-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which rounding is wrong.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r1-A",
        "description": "Chose \\(5\\,05\\,000\\) to \\(5\\,10\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Truncated instead, keeping the \\(0\\) in the ten thousands place and dropping the rest, which gives \\(5\\,00\\,000\\).",
        "remediation": "The thousands digit \\(5\\) means round up, so \\(5\\,10\\,000\\) is right."
      },
      {
        "misconceptionId": "G6-ROUND:r1-B",
        "description": "Chose \\(1\\,64\\,500\\) to \\(1\\,60\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4\\,500\\) up to \\(5\\,000\\) first and then rounded that up again, which gives \\(1\\,70\\,000\\).",
        "remediation": "Rounding is done once, on the thousands digit \\(4\\), which stays down, so \\(1\\,60\\,000\\) is right."
      },
      {
        "misconceptionId": "G6-OTHER:r1-D",
        "description": "Chose \\(8\\,99\\,600\\) to \\(9\\,00\\,000\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Treated \\(9\\) as the top digit that cannot be raised, so the number stayed at \\(8\\,90\\,000\\).",
        "remediation": "In fact \\(8\\,90\\,000 + 10\\,000 = 9\\,00\\,000\\), so \\(9\\,00\\,000\\) is right."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Three plants made \\(12\\,50\\,000\\) bicycles in all. Y made \\(30\\,000\\) fewer than X; Z made \\(80\\,000\\) more than X. Bicycles made by Z?",
    "options": [
      {
        "text": "\\(4\\,60\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(4\\,60\\,000\\) bicycles. Added the two gaps \\(30\\,000\\) and \\(80\\,000\\) to get \\(1\\,10\\,000\\) instead of netting them, took that off the total and divided: \\(12\\,50\\,000 − 1\\,10\\,000 = 11\\,40\\,000\\); \\(11\\,40\\,000 ÷ 3 = 3\\,80\\,000\\) for X; \\(3\\,80\\,000 + 80\\,000 = 4\\,60\\,000\\).",
        "misconceptionId": "G6-RULE:r2-A"
      },
      {
        "text": "\\(4\\,70\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(4\\,70\\,000\\) bicycles. Took off only Z's \\(80\\,000\\) before sharing: \\(12\\,50\\,000 − 80\\,000 = 11\\,70\\,000\\); \\(11\\,70\\,000 ÷ 3 = 3\\,90\\,000\\) and \\(3\\,90\\,000 + 80\\,000 = 4\\,70\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(4\\,00\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,000\\) bicycles. Found X's share and gave it as Z's: \\(12\\,50\\,000 − 50\\,000 = 12\\,00\\,000\\) and \\(12\\,00\\,000 ÷ 3 = 4\\,00\\,000\\); Z has \\(80\\,000\\) more, \\(4\\,00\\,000 + 80\\,000 = 4\\,80\\,000\\).",
        "misconceptionId": "G6-OTHER:r2-C"
      },
      {
        "text": "\\(4\\,80\\,000\\) bicycles",
        "correct": true,
        "feedback": "Correct. Y is \\(30\\,000\\) below X and Z is \\(80\\,000\\) above, a net \\(50\\,000\\) above three times X. \\(12\\,50\\,000 − 50\\,000 = 12\\,00\\,000\\); \\(12\\,00\\,000 ÷ 3 = 4\\,00\\,000\\) for X; \\(4\\,00\\,000 + 80\\,000 = 4\\,80\\,000\\) bicycles for Z."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one share from a total and two gaps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r2-A",
        "description": "Chose \\(4\\,60\\,000\\) bicycles",
        "rootCause": "Sequence Rule Misread — Added the two gaps \\(30\\,000\\) and \\(80\\,000\\) to get \\(1\\,10\\,000\\) instead of netting them, took that off the total and divided: \\(12\\,50\\,000 − 1\\,10\\,000 = 11\\,40\\,000\\); \\(11\\,40\\,000 ÷ 3 = 3\\,80\\,000\\) for X; \\(3\\,80\\,000 + 80\\,000 = 4\\,60\\,000\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-B",
        "description": "Chose \\(4\\,70\\,000\\) bicycles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took off only Z's \\(80\\,000\\) before sharing: \\(12\\,50\\,000 − 80\\,000 = 11\\,70\\,000\\); \\(11\\,70\\,000 ÷ 3 = 3\\,90\\,000\\) and \\(3\\,90\\,000 + 80\\,000 = 4\\,70\\,000\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:r2-C",
        "description": "Chose \\(4\\,00\\,000\\) bicycles",
        "rootCause": "Not Yet Grouped (Grade 6) — Found X's share and gave it as Z's: \\(12\\,50\\,000 − 50\\,000 = 12\\,00\\,000\\) and \\(12\\,00\\,000 ÷ 3 = 4\\,00\\,000\\); Z has \\(80\\,000\\) more, \\(4\\,00\\,000 + 80\\,000 = 4\\,80\\,000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A roll lists six crore seven lakh and eight voters. Write it with international commas.",
    "options": [
      {
        "text": "\\(60\\,700\\,008\\) voters",
        "correct": true,
        "feedback": "Correct. \\(6\\) crore is \\(60\\,000\\,000\\), \\(7\\) lakh is \\(700\\,000\\), and \\(8\\): \\(60\\,000\\,000 + 700\\,000 + 8 = 60\\,700\\,008\\) voters."
      },
      {
        "text": "\\(67\\,000\\,008\\) voters",
        "correct": false,
        "feedback": "Chose \\(67\\,000\\,008\\) voters. Read \\(7\\) lakh as \\(7\\) million, a lakh as a million, so \\(60\\,000\\,000 + 7\\,000\\,000 + 8\\), but \\(7\\) lakh is \\(700\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r3-B"
      },
      {
        "text": "\\(60\\,000\\,708\\) voters",
        "correct": false,
        "feedback": "Chose \\(60\\,000\\,708\\) voters. Read \\(7\\) lakh as \\(7\\) hundred, dropping the lakh, so only \\(700\\) was added, but \\(7\\) lakh is \\(700\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r3-C"
      },
      {
        "text": "\\(60\\,700\\,080\\) voters",
        "correct": false,
        "feedback": "Chose \\(60\\,700\\,080\\) voters. Put the \\(8\\) in the tens place, writing \\(80\\), but eight is \\(8\\) ones: the last three digits are \\(008\\).",
        "misconceptionId": "G6-PLACEVALUE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for carrying a number from crore and lakh words to international commas.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r3-B",
        "description": "Chose \\(67\\,000\\,008\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(7\\) lakh as \\(7\\) million, a lakh as a million, so \\(60\\,000\\,000 + 7\\,000\\,000 + 8\\), but \\(7\\) lakh is \\(700\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r3-C",
        "description": "Chose \\(60\\,000\\,708\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(7\\) lakh as \\(7\\) hundred, dropping the lakh, so only \\(700\\) was added, but \\(7\\) lakh is \\(700\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:r3-D",
        "description": "Chose \\(60\\,700\\,080\\) voters",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(8\\) in the tens place, writing \\(80\\), but eight is \\(8\\) ones: the last three digits are \\(008\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Write \\(100\\,500\\,000\\) using Indian commas.",
    "options": [
      {
        "text": "\\(10\\,50\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,50\\,00\\,000\\). Wrote five hundred thousand as \\(50\\) lakh, but \\(500\\) thousand is \\(5\\) lakh: \\(5\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r4-A"
      },
      {
        "text": "\\(10\\,05\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. Last comma after three digits, then pairs: \\(000\\), \\(00\\), \\(05\\) and \\(10\\) give \\(10\\,05\\,00\\,000\\), ten crore five lakh."
      },
      {
        "text": "\\(1\\,00\\,50\\,00\\,00\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,00\\,50\\,00\\,00\\). Cut the digits into pairs from the right to the very end, so the three-digit group at the right never formed, but the Indian rule keeps three digits there.",
        "misconceptionId": "G6-SYSTEMS:r4-C"
      },
      {
        "text": "\\(10\\,00\\,50\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,00\\,50\\,000\\). Wrote \\(500\\,000\\) as \\(50\\,000\\), dropping a zero, so the lakh group is empty, but \\(500\\) thousand is \\(5\\) lakh.",
        "misconceptionId": "G6-SYSTEMS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving a nine-digit number to Indian commas.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r4-A",
        "description": "Chose \\(10\\,50\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote five hundred thousand as \\(50\\) lakh, but \\(500\\) thousand is \\(5\\) lakh: \\(5\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r4-C",
        "description": "Chose \\(1\\,00\\,50\\,00\\,00\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Cut the digits into pairs from the right to the very end, so the three-digit group at the right never formed, but the Indian rule keeps three digits there.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r4-D",
        "description": "Chose \\(10\\,00\\,50\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote \\(500\\,000\\) as \\(50\\,000\\), dropping a zero, so the lakh group is empty, but \\(500\\) thousand is \\(5\\) lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which equals \\(25 × 36 + 25 × 64\\)?",
    "options": [
      {
        "text": "\\(25 × 36 + 64\\)",
        "correct": false,
        "feedback": "Chose \\(25 × 36 + 64\\). Multiplied only the first number by \\(25\\) and added the second unchanged: \\(900 + 64 = 964\\). Both parts are multiplied: \\(25 × 36 + 25 × 64 = 900 + 1\\,600 = 2\\,500\\).",
        "misconceptionId": "G6-PARTIAL:r5-A"
      },
      {
        "text": "\\(36 × 64\\)",
        "correct": false,
        "feedback": "Chose \\(36 × 64\\). Dropped the common \\(25\\) and multiplied the other two numbers: \\(36 × 64 = 2\\,304\\), but \\(25 × 36 + 25 × 64 = 900 + 1\\,600 = 2\\,500\\).",
        "misconceptionId": "G6-OTHER:r5-B"
      },
      {
        "text": "\\(50 × 100\\)",
        "correct": false,
        "feedback": "Chose \\(50 × 100\\). Added the two 25s, \\(25 + 25 = 50\\), and \\(36 + 64 = 100\\), then multiplied. The common \\(25\\) is used once: \\(25 × 100 = 2\\,500\\), but \\(50 × 100 = 5\\,000\\).",
        "misconceptionId": "G6-OTHER:r5-C"
      },
      {
        "text": "\\(25 × 100\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\) is common, and \\(36 + 64 = 100\\), so the sum is \\(25 × 100\\). Check: \\(900 + 1\\,600 = 2\\,500 = 25 × 100\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for pulling out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r5-A",
        "description": "Chose \\(25 × 36 + 64\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first number by \\(25\\) and added the second unchanged: \\(900 + 64 = 964\\).",
        "remediation": "Both parts are multiplied: \\(25 × 36 + 25 × 64 = 900 + 1\\,600 = 2\\,500\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r5-B",
        "description": "Chose \\(36 × 64\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the common \\(25\\) and multiplied the other two numbers: \\(36 × 64 = 2\\,304\\), but \\(25 × 36 + 25 × 64 = 900 + 1\\,600 = 2\\,500\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r5-C",
        "description": "Chose \\(50 × 100\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two 25s, \\(25 + 25 = 50\\), and \\(36 + 64 = 100\\), then multiplied.",
        "remediation": "The common \\(25\\) is used once: \\(25 × 100 = 2\\,500\\), but \\(50 × 100 = 5\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "\\(3\\,60\\,000\\) bicycles are crated \\(100\\) to a crate. \\(450\\) crates are damaged. Good crates?",
    "options": [
      {
        "text": "\\(4\\,050\\) crates",
        "correct": false,
        "feedback": "Chose \\(4\\,050\\) crates. Added the damaged crates to the \\(3\\,600\\) crates instead of taking them away: \\(3\\,600 + 450 = 4\\,050\\).",
        "misconceptionId": "G6-WRONGOP:r6-A"
      },
      {
        "text": "\\(3\\,150\\) crates",
        "correct": true,
        "feedback": "Correct. \\(3\\,60\\,000 ÷ 100 = 3\\,600\\) crates, and \\(3\\,600 − 450 = 3\\,150\\) crates."
      },
      {
        "text": "\\(450\\) crates",
        "correct": false,
        "feedback": "Chose \\(450\\) crates. Reported the \\(450\\) damaged crates instead of the good ones, not subtracting them from the \\(3\\,600\\) crates; the good crates are \\(3\\,600 − 450 = 3\\,150\\).",
        "misconceptionId": "G6-WRONGOP:r6-C"
      },
      {
        "text": "\\(3\\,250\\) crates",
        "correct": false,
        "feedback": "Chose \\(3\\,250\\) crates. Divided \\(3\\,60\\,000\\) by \\(100\\) to get \\(3\\,600\\), then took the smaller digit from the larger in each column: \\(3 − 0 = 3\\), \\(6 − 4 = 2\\) and \\(5 − 0 = 5\\) give \\(3\\,250\\); the right working is \\(3\\,600 − 450 = 3\\,150\\).",
        "misconceptionId": "G6-BORROW:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing a total into boxes and removing the failed ones.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r6-A",
        "description": "Chose \\(4\\,050\\) crates",
        "rootCause": "Wrong Operation Substituted — Added the damaged crates to the \\(3\\,600\\) crates instead of taking them away: \\(3\\,600 + 450 = 4\\,050\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r6-C",
        "description": "Chose \\(450\\) crates",
        "rootCause": "Wrong Operation Substituted — Reported the \\(450\\) damaged crates instead of the good ones, not subtracting them from the \\(3\\,600\\) crates; the good crates are \\(3\\,600 − 450 = 3\\,150\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BORROW:r6-D",
        "description": "Chose \\(3\\,250\\) crates",
        "rootCause": "Borrowing Error in Subtraction — Divided \\(3\\,60\\,000\\) by \\(100\\) to get \\(3\\,600\\), then took the smaller digit from the larger in each column: \\(3 − 0 = 3\\), \\(6 − 4 = 2\\) and \\(5 − 0 = 5\\) give \\(3\\,250\\); the right working is \\(3\\,600 − 450 = 3\\,150\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Read \\(207\\,040\\,000\\) in the Indian system.",
    "options": [
      {
        "text": "twenty crore seventy lakh forty thousand",
        "correct": true,
        "feedback": "Correct. Regroup for India: \\(20\\,70\\,40\\,000\\), which reads twenty crore, seventy lakh, forty thousand."
      },
      {
        "text": "twenty lakh seventy thousand and forty",
        "correct": false,
        "feedback": "Chose twenty lakh seventy thousand and forty. Skipped the word crore and named the pairs \\(20\\), \\(70\\) and \\(40\\) as lakh, thousand and units in turn, so the group \\(000\\) was never read.",
        "misconceptionId": "G6-SYSTEMS:r7-B"
      },
      {
        "text": "twenty crore seventy lakh and forty",
        "correct": false,
        "feedback": "Chose twenty crore seventy lakh and forty. Dropped the word thousand after forty, so the group \\(40\\) became units, but \\(40\\) is in the thousands group: forty thousand.",
        "misconceptionId": "G6-REPEAT:r7-C"
      },
      {
        "text": "twenty million seventy lakh forty thousand",
        "correct": false,
        "feedback": "Chose twenty million seventy lakh forty thousand. Read the crore as a million: replaced the word crore by million, but a crore is ten million, so twenty crore is \\(200\\) million.",
        "misconceptionId": "G6-SYSTEMS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading an international numeral in the Indian system.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r7-B",
        "description": "Chose twenty lakh seventy thousand and forty",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Skipped the word crore and named the pairs \\(20\\), \\(70\\) and \\(40\\) as lakh, thousand and units in turn, so the group \\(000\\) was never read.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-REPEAT:r7-C",
        "description": "Chose twenty crore seventy lakh and forty",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the word thousand after forty, so the group \\(40\\) became units, but \\(40\\) is in the thousands group: forty thousand.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r7-D",
        "description": "Chose twenty million seventy lakh forty thousand",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the crore as a million: replaced the word crore by million, but a crore is ten million, so twenty crore is \\(200\\) million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Find \\(0 ÷ 4\\,500\\) and \\(4\\,500 ÷ 0\\).",
    "options": [
      {
        "text": "No answer, then no answer",
        "correct": false,
        "feedback": "Chose No answer, then no answer. Treated any \\(0\\) in a division as making it undefined. \\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\); only \\(4\\,500 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:r8-A"
      },
      {
        "text": "\\(1\\), then no answer",
        "correct": false,
        "feedback": "Chose \\(1\\), then no answer. Divided \\(0\\) by \\(4\\,500\\) and wrote \\(1\\), as if dividing a number by itself. \\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\), not \\(1\\).",
        "misconceptionId": "G6-PROPERTY:r8-B"
      },
      {
        "text": "\\(0\\), then no answer",
        "correct": true,
        "feedback": "Correct. \\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\); no number times \\(0\\) gives \\(4\\,500\\), so \\(4\\,500 ÷ 0\\) has no answer."
      },
      {
        "text": "No answer, then \\(0\\)",
        "correct": false,
        "feedback": "Chose No answer, then \\(0\\). Put the zero in the wrong place: took \\(0 ÷ 4\\,500\\) as having no answer and \\(4\\,500 ÷ 0\\) as \\(0\\). \\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\); no number times \\(0\\) gives \\(4\\,500\\), so \\(4\\,500 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling a zero dividend from a zero divisor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROPERTY:r8-A",
        "description": "Chose No answer, then no answer",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Treated any \\(0\\) in a division as making it undefined.",
        "remediation": "\\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\); only \\(4\\,500 ÷ 0\\) has no answer."
      },
      {
        "misconceptionId": "G6-PROPERTY:r8-B",
        "description": "Chose \\(1\\), then no answer",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Divided \\(0\\) by \\(4\\,500\\) and wrote \\(1\\), as if dividing a number by itself.",
        "remediation": "\\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\), not \\(1\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:r8-D",
        "description": "Chose No answer, then \\(0\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Put the zero in the wrong place: took \\(0 ÷ 4\\,500\\) as having no answer and \\(4\\,500 ÷ 0\\) as \\(0\\).",
        "remediation": "\\(4\\,500 × 0 = 0\\), so \\(0 ÷ 4\\,500 = 0\\); no number times \\(0\\) gives \\(4\\,500\\), so \\(4\\,500 ÷ 0\\) has no answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "\\(8\\)-digit tile count: lakhs digit \\(4\\); crores digit twice that; ten thousands digit \\(1\\) less than crores; rest \\(0\\). Which?",
    "options": [
      {
        "text": "\\(2\\,04\\,10\\,000\\) tiles",
        "correct": false,
        "feedback": "Chose \\(2\\,04\\,10\\,000\\) tiles. Halved \\(4\\) to get the crores digit \\(2\\) instead of doubling it, so \\(4 ÷ 2 = 2\\), then took \\(2 − 1 = 1\\) for ten thousands. Twice \\(4\\) is \\(8\\) and \\(8 − 1 = 7\\), so the numeral is \\(8\\,04\\,70\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r9-A"
      },
      {
        "text": "\\(8\\,04\\,70\\,000\\) tiles",
        "correct": true,
        "feedback": "Correct. The crores digit is \\(4 × 2 = 8\\), the ten thousands digit is \\(8 − 1 = 7\\), the lakhs digit is \\(4\\), and zeros fill the rest: \\(8\\,04\\,70\\,000\\)."
      },
      {
        "text": "\\(8\\,04\\,90\\,000\\) tiles",
        "correct": false,
        "feedback": "Chose \\(8\\,04\\,90\\,000\\) tiles. Added \\(1\\) to the crores digit \\(8\\) instead of taking \\(1\\) away, so \\(8 + 1 = 9\\). \"\\(1\\) less\" means subtract, so \\(8 − 1 = 7\\).",
        "misconceptionId": "G6-SYSTEMS:r9-C"
      },
      {
        "text": "\\(4\\,04\\,30\\,000\\) tiles",
        "correct": false,
        "feedback": "Chose \\(4\\,04\\,30\\,000\\) tiles. Used the lakhs digit \\(4\\) itself as the crores digit, so ten thousands came to \\(4 − 1 = 3\\). The crores digit is twice \\(4\\), so \\(4 × 2 = 8\\), and \\(8 − 1 = 7\\).",
        "misconceptionId": "G6-SYSTEMS:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a numeral from clues about its places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r9-A",
        "description": "Chose \\(2\\,04\\,10\\,000\\) tiles",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Halved \\(4\\) to get the crores digit \\(2\\) instead of doubling it, so \\(4 ÷ 2 = 2\\), then took \\(2 − 1 = 1\\) for ten thousands.",
        "remediation": "Twice \\(4\\) is \\(8\\) and \\(8 − 1 = 7\\), so the numeral is \\(8\\,04\\,70\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-C",
        "description": "Chose \\(8\\,04\\,90\\,000\\) tiles",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Added \\(1\\) to the crores digit \\(8\\) instead of taking \\(1\\) away, so \\(8 + 1 = 9\\).",
        "remediation": "\"\\(1\\) less\" means subtract, so \\(8 − 1 = 7\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-D",
        "description": "Chose \\(4\\,04\\,30\\,000\\) tiles",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Used the lakhs digit \\(4\\) itself as the crores digit, so ten thousands came to \\(4 − 1 = 3\\).",
        "remediation": "The crores digit is twice \\(4\\), so \\(4 × 2 = 8\\), and \\(8 − 1 = 7\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Multiply \\(840\\) packets by \\(1\\,000\\), then divide by \\(10\\). How many packets?",
    "options": [
      {
        "text": "\\(8\\,40\\,000\\) packets",
        "correct": false,
        "feedback": "Chose \\(8\\,40\\,000\\) packets. Multiplied by \\(1\\,000\\) and stopped there, leaving out the division: \\(840 × 1\\,000 = 8\\,40\\,000\\). Then ÷ \\(10\\) gives \\(8\\,40\\,000 ÷ 10 = 84\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r10-A"
      },
      {
        "text": "\\(8\\,31\\,600\\) packets",
        "correct": false,
        "feedback": "Chose \\(8\\,31\\,600\\) packets. Subtracted the two numbers, \\(1\\,000 − 10 = 990\\), and multiplied by that: \\(840 × 990 = 8\\,31\\,600\\). The steps are done one after the other: \\(840 × 1\\,000 = 8\\,40\\,000\\), then ÷ \\(10 = 84\\,000\\).",
        "misconceptionId": "G6-STEPCOUNT:r10-B"
      },
      {
        "text": "\\(84\\,000\\) packets",
        "correct": true,
        "feedback": "Correct. \\(840 × 1\\,000 = 8\\,40\\,000\\), then \\(8\\,40\\,000 ÷ 10 = 84\\,000\\)."
      },
      {
        "text": "\\(80\\,040\\) packets",
        "correct": false,
        "feedback": "Chose \\(80\\,040\\) packets. Applied the net × \\(100\\) to the \\(800\\) only and left the \\(40\\) alone: \\(800 × 100 = 80\\,000\\), then \\(80\\,000 + 40 = 80\\,040\\). The \\(40\\) changes too: \\(840 × 100 = 84\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a multiply-then-divide chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r10-A",
        "description": "Chose \\(8\\,40\\,000\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied by \\(1\\,000\\) and stopped there, leaving out the division: \\(840 × 1\\,000 = 8\\,40\\,000\\).",
        "remediation": "Then ÷ \\(10\\) gives \\(8\\,40\\,000 ÷ 10 = 84\\,000\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r10-B",
        "description": "Chose \\(8\\,31\\,600\\) packets",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted the two numbers, \\(1\\,000 − 10 = 990\\), and multiplied by that: \\(840 × 990 = 8\\,31\\,600\\).",
        "remediation": "The steps are done one after the other: \\(840 × 1\\,000 = 8\\,40\\,000\\), then ÷ \\(10 = 84\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r10-D",
        "description": "Chose \\(80\\,040\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the net × \\(100\\) to the \\(800\\) only and left the \\(40\\) alone: \\(800 × 100 = 80\\,000\\), then \\(80\\,000 + 40 = 80\\,040\\).",
        "remediation": "The \\(40\\) changes too: \\(840 × 100 = 84\\,000\\)."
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
  title: "Large Numbers — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 24-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every large numbers cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 24 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1440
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
