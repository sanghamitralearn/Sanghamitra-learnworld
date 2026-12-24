// Large Numbers — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-large-numbers-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch1LargeNumbersL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-1-large-numbers";
const CHAPTER_NAME = "Large Numbers";
const LEVEL = 1;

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
    "question": "Which place comes just after thousands, counting leftward?",
    "options": [
      {
        "text": "the hundreds place",
        "correct": false,
        "feedback": "Chose the hundreds place. Moved one place to the right of thousands, not to the left, so this is the place just before thousands. Going left from thousands the next place is ten thousands.",
        "misconceptionId": "G6-POW10:w1-A"
      },
      {
        "text": "the lakhs place",
        "correct": false,
        "feedback": "Chose the lakhs place. Jumped two places left of thousands, skipping ten thousands: thousands, ten thousands, lakhs. The place right after thousands is ten thousands.",
        "misconceptionId": "G6-SYSTEMS:w1-B"
      },
      {
        "text": "the ten thousands place",
        "correct": true,
        "feedback": "Correct. Read the places from the right: ones, tens, hundreds, thousands, ten thousands, so ten thousands is next on the left."
      },
      {
        "text": "the tens place",
        "correct": false,
        "feedback": "Chose the tens place. Counted two places to the right of thousands instead of one to the left, passing hundreds on the way to tens. Going left from thousands the next place is ten thousands.",
        "misconceptionId": "G6-POW10:w1-D"
      }
    ],
    "retryHint": "Say the places aloud starting at ones, stop when you reach thousands, then say the next one.",
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:w1-A",
        "description": "Chose the hundreds place",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Moved one place to the right of thousands, not to the left, so this is the place just before thousands.",
        "remediation": "Going left from thousands the next place is ten thousands."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w1-B",
        "description": "Chose the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Jumped two places left of thousands, skipping ten thousands: thousands, ten thousands, lakhs.",
        "remediation": "The place right after thousands is ten thousands."
      },
      {
        "misconceptionId": "G6-POW10:w1-D",
        "description": "Chose the tens place",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Counted two places to the right of thousands instead of one to the left, passing hundreds on the way to tens.",
        "remediation": "Going left from thousands the next place is ten thousands."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Each packet holds \\(36\\) bottles. How many bottles in \\(10\\) packets?",
    "options": [
      {
        "text": "\\(46\\) bottles",
        "correct": false,
        "feedback": "Chose \\(46\\) bottles. Added \\(10\\) to \\(36\\) instead of multiplying, so \\(36 + 10 = 46\\). Ten packets of \\(36\\) bottles is \\(36 × 10 = 360\\).",
        "misconceptionId": "G6-OPSWAP:w2-A"
      },
      {
        "text": "\\(360\\) bottles",
        "correct": true,
        "feedback": "Correct. Ten groups of \\(36\\) bottles: \\(36 × 10 = 360\\)."
      },
      {
        "text": "\\(3\\,600\\) bottles",
        "correct": false,
        "feedback": "Chose \\(3\\,600\\) bottles. Multiplied by \\(100\\) instead of \\(10\\), writing two zeros after \\(36\\): \\(36 × 100 = 3\\,600\\). Ten packets need only one zero: \\(36 × 10 = 360\\).",
        "misconceptionId": "G6-POW10:w2-C"
      },
      {
        "text": "\\(306\\) bottles",
        "correct": false,
        "feedback": "Chose \\(306\\) bottles. Multiplied only the \\(30\\) by \\(10\\) and left the \\(6\\) alone: \\(30 × 10 = 300\\), then \\(300 + 6 = 306\\). The \\(6\\) is multiplied too: \\(36 × 10 = 360\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Picture ten packets side by side, each holding \\(36\\) bottles, and add the ten groups up in your head or on paper.",
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w2-A",
        "description": "Chose \\(46\\) bottles",
        "rootCause": "Wrong Operation Substituted — Added \\(10\\) to \\(36\\) instead of multiplying, so \\(36 + 10 = 46\\).",
        "remediation": "Ten packets of \\(36\\) bottles is \\(36 × 10 = 360\\)."
      },
      {
        "misconceptionId": "G6-POW10:w2-C",
        "description": "Chose \\(3\\,600\\) bottles",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied by \\(100\\) instead of \\(10\\), writing two zeros after \\(36\\): \\(36 × 100 = 3\\,600\\).",
        "remediation": "Ten packets need only one zero: \\(36 × 10 = 360\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-D",
        "description": "Chose \\(306\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(30\\) by \\(10\\) and left the \\(6\\) alone: \\(30 × 10 = 300\\), then \\(300 + 6 = 306\\).",
        "remediation": "The \\(6\\) is multiplied too: \\(36 × 10 = 360\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A roll has forty five thousand voters. Which count is that?",
    "options": [
      {
        "text": "\\(45\\,000\\) voters",
        "correct": true,
        "feedback": "Correct. Forty five thousand is \\(45\\) followed by the three zeros of a thousand, so \\(45\\,000\\) voters."
      },
      {
        "text": "\\(4\\,500\\) voters",
        "correct": false,
        "feedback": "Chose \\(4\\,500\\) voters. Wrote forty five hundred, \\(45 × 100\\), taking thousand for hundred, so one zero is missing: a thousand has three zeros.",
        "misconceptionId": "G6-POW10:w3-B"
      },
      {
        "text": "\\(40\\,005\\) voters",
        "correct": false,
        "feedback": "Chose \\(40\\,005\\) voters. Wrote \\(40\\) and then \\(005\\) side by side, with the thousand group holding \\(005\\), so the \\(45\\) was split: forty five thousand is \\(45\\) followed by three zeros.",
        "misconceptionId": "G6-POW10:w3-C"
      },
      {
        "text": "\\(4\\,50\\,000\\) voters",
        "correct": false,
        "feedback": "Chose \\(4\\,50\\,000\\) voters. Wrote \\(45\\) followed by four zeros, one zero too many, so the count is ten times as large: a thousand adds three zeros.",
        "misconceptionId": "G6-POW10:w3-D"
      }
    ],
    "retryHint": "A thousand has three zeros. Write the \\(45\\), add those zeros, then place the comma.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:w3-B",
        "description": "Chose \\(4\\,500\\) voters",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote forty five hundred, \\(45 × 100\\), taking thousand for hundred, so one zero is missing: a thousand has three zeros.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-POW10:w3-C",
        "description": "Chose \\(40\\,005\\) voters",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote \\(40\\) and then \\(005\\) side by side, with the thousand group holding \\(005\\), so the \\(45\\) was split: forty five thousand is \\(45\\) followed by three zeros.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-POW10:w3-D",
        "description": "Chose \\(4\\,50\\,000\\) voters",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote \\(45\\) followed by four zeros, one zero too many, so the count is ten times as large: a thousand adds three zeros.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Add \\(1\\) to \\(6\\,299\\).",
    "options": [
      {
        "text": "\\(6\\,290\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,290\\). Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), leaving the tens as \\(9\\). The carry continues: \\(6\\,299 + 1 = 6\\,300\\).",
        "misconceptionId": "G6-CARRY:w4-A"
      },
      {
        "text": "\\(6\\,399\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,399\\). Added \\(1\\) to the hundreds digit, \\(2 + 1 = 3\\), instead of to the units. \\(6\\,299 + 1 = 6\\,300\\).",
        "misconceptionId": "G6-WRONGOP:w4-B"
      },
      {
        "text": "\\(7\\,299\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,299\\). Added \\(1\\) to the thousands digit, \\(6 + 1 = 7\\), instead of to the units. \\(6\\,299 + 1 = 6\\,300\\).",
        "misconceptionId": "G6-WRONGOP:w4-C"
      },
      {
        "text": "\\(6\\,300\\)",
        "correct": true,
        "feedback": "Correct. \\(9 + 1 = 10\\) carries through the tens, and \\(2 + 1 = 3\\) in the hundreds: \\(6\\,299 + 1 = 6\\,300\\)."
      }
    ],
    "retryHint": "Add in columns from the units; when a column reaches \\(10\\), write \\(0\\) and carry \\(1\\) to the next column.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:w4-A",
        "description": "Chose \\(6\\,290\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), leaving the tens as \\(9\\).",
        "remediation": "The carry continues: \\(6\\,299 + 1 = 6\\,300\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-B",
        "description": "Chose \\(6\\,399\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to the hundreds digit, \\(2 + 1 = 3\\), instead of to the units.",
        "remediation": "\\(6\\,299 + 1 = 6\\,300\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-C",
        "description": "Chose \\(7\\,299\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to the thousands digit, \\(6 + 1 = 7\\), instead of to the units.",
        "remediation": "\\(6\\,299 + 1 = 6\\,300\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which is the greatest number?",
    "options": [
      {
        "text": "\\(5\\,003\\) visitors",
        "correct": false,
        "feedback": "Chose \\(5\\,003\\) visitors. Picked the smallest number, which answers for least when the stem asks for greatest. The smallest here is \\(5\\,003\\); the greatest is \\(5\\,570\\).",
        "misconceptionId": "G6-WRONGQ:w5-A"
      },
      {
        "text": "\\(5\\,570\\) visitors",
        "correct": true,
        "feedback": "Correct. All four have \\(5\\) thousands, so compare the hundreds: \\(5\\) is the most, in \\(5\\,570\\)."
      },
      {
        "text": "\\(5\\,208\\) visitors",
        "correct": false,
        "feedback": "Chose \\(5\\,208\\) visitors. Compared only the ones digits and took the largest, \\(8\\). The ones digit is the smallest place, so it cannot decide: the hundreds digits decide here, and \\(5\\,570\\) has \\(5\\) hundreds against \\(2\\).",
        "misconceptionId": "G6-COMPARE:w5-C"
      },
      {
        "text": "\\(5\\,391\\) visitors",
        "correct": false,
        "feedback": "Chose \\(5\\,391\\) visitors. Added the digits of each number and took the largest total, \\(5 + 3 + 9 + 1 = 18\\). Place decides size, not digit total: \\(5\\,391\\) has \\(3\\) hundreds and \\(5\\,570\\) has \\(5\\).",
        "misconceptionId": "G6-OTHER:w5-D"
      }
    ],
    "retryHint": "Line the numbers up place by place from the left and find where they first differ.",
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w5-A",
        "description": "Chose \\(5\\,003\\) visitors",
        "rootCause": "Wrong Value Reported — Picked the smallest number, which answers for least when the stem asks for greatest.",
        "remediation": "The smallest here is \\(5\\,003\\); the greatest is \\(5\\,570\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-C",
        "description": "Chose \\(5\\,208\\) visitors",
        "rootCause": "Values Not Actually Compared — Compared only the ones digits and took the largest, \\(8\\).",
        "remediation": "The ones digit is the smallest place, so it cannot decide: the hundreds digits decide here, and \\(5\\,570\\) has \\(5\\) hundreds against \\(2\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w5-D",
        "description": "Chose \\(5\\,391\\) visitors",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the digits of each number and took the largest total, \\(5 + 3 + 9 + 1 = 18\\).",
        "remediation": "Place decides size, not digit total: \\(5\\,391\\) has \\(3\\) hundreds and \\(5\\,570\\) has \\(5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "How many metres are in \\(4\\) km?",
    "options": [
      {
        "text": "\\(400\\) metres",
        "correct": false,
        "feedback": "Chose \\(400\\) metres. Multiplied \\(4\\) by \\(100\\) as though one kilometre were \\(100\\) metres; a kilometre is \\(1\\,000\\) metres, so \\(4 × 1\\,000 = 4\\,000\\).",
        "misconceptionId": "G6-OTHER:w6-A"
      },
      {
        "text": "\\(1\\,004\\) metres",
        "correct": false,
        "feedback": "Chose \\(1\\,004\\) metres. Added \\(1\\,000\\) to \\(4\\) instead of multiplying by \\(1\\,000\\), which gives \\(1\\,004\\); four kilometres are \\(4 × 1\\,000 = 4\\,000\\) metres.",
        "misconceptionId": "G6-OPSWAP:w6-B"
      },
      {
        "text": "\\(4\\,000\\) metres",
        "correct": true,
        "feedback": "Correct. One kilometre is \\(1\\,000\\) metres, so \\(4 × 1\\,000 = 4\\,000\\) metres."
      },
      {
        "text": "\\(4\\,00\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,000\\) metres. Multiplied \\(4\\) by \\(1\\,00\\,000\\), adding five zeros for a kilometre instead of three: \\(4 × 1\\,00\\,000 = 4\\,00\\,000\\); \\(4 × 1\\,000 = 4\\,000\\).",
        "misconceptionId": "G6-POW10:w6-D"
      }
    ],
    "retryHint": "Write down how many metres make one kilometre, then take that many four times.",
    "backward": "Converting between metric units, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w6-A",
        "description": "Chose \\(400\\) metres",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(4\\) by \\(100\\) as though one kilometre were \\(100\\) metres; a kilometre is \\(1\\,000\\) metres, so \\(4 × 1\\,000 = 4\\,000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-B",
        "description": "Chose \\(1\\,004\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\,000\\) to \\(4\\) instead of multiplying by \\(1\\,000\\), which gives \\(1\\,004\\); four kilometres are \\(4 × 1\\,000 = 4\\,000\\) metres.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-POW10:w6-D",
        "description": "Chose \\(4\\,00\\,000\\) metres",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(4\\) by \\(1\\,00\\,000\\), adding five zeros for a kilometre instead of three: \\(4 × 1\\,00\\,000 = 4\\,00\\,000\\); \\(4 × 1\\,000 = 4\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "What does the \\(7\\) in \\(4\\,725\\) stand for?",
    "options": [
      {
        "text": "\\(7\\) tens",
        "correct": false,
        "feedback": "Chose \\(7\\) tens. Took the place one to the right of the \\(7\\), which is the tens place and holds the \\(2\\). The \\(7\\) is in the hundreds place of \\(4\\,725\\).",
        "misconceptionId": "G6-PLACEVALUE:w7-A"
      },
      {
        "text": "\\(7\\) ones",
        "correct": false,
        "feedback": "Chose \\(7\\) ones. Read the digit alone, as \\(7\\) ones, without checking the place it stands in. The \\(5\\) is in the ones place, and the \\(7\\) stands two places to its left, in the hundreds place.",
        "misconceptionId": "G6-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(7\\) thousands",
        "correct": false,
        "feedback": "Chose \\(7\\) thousands. Counted one place too far to the left and named the place of the \\(4\\). The thousands place holds the \\(4\\), and the \\(7\\) is in the hundreds place.",
        "misconceptionId": "G6-PLACEVALUE:w7-C"
      },
      {
        "text": "\\(7\\) hundreds",
        "correct": true,
        "feedback": "Correct. From the right, \\(4\\,725\\) has ones \\(5\\), tens \\(2\\), hundreds \\(7\\) and thousands \\(4\\), so the \\(7\\) stands for \\(7\\) hundreds."
      }
    ],
    "retryHint": "List the digits of \\(4\\,725\\) under the names ones, tens, hundreds, thousands, starting from the right.",
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:w7-A",
        "description": "Chose \\(7\\) tens",
        "rootCause": "Place Value Confused (Digit Value) — Took the place one to the right of the \\(7\\), which is the tens place and holds the \\(2\\).",
        "remediation": "The \\(7\\) is in the hundreds place of \\(4\\,725\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-B",
        "description": "Chose \\(7\\) ones",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the digit alone, as \\(7\\) ones, without checking the place it stands in.",
        "remediation": "The \\(5\\) is in the ones place, and the \\(7\\) stands two places to its left, in the hundreds place."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:w7-C",
        "description": "Chose \\(7\\) thousands",
        "rootCause": "Place Value Confused (Digit Value) — Counted one place too far to the left and named the place of the \\(4\\).",
        "remediation": "The thousands place holds the \\(4\\), and the \\(7\\) is in the hundreds place."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(450\\) bottles go into packets of \\(10\\). How many packets?",
    "options": [
      {
        "text": "\\(45\\) packets",
        "correct": true,
        "feedback": "Correct. How many tens in \\(450\\): \\(450 ÷ 10 = 45\\)."
      },
      {
        "text": "\\(440\\) packets",
        "correct": false,
        "feedback": "Chose \\(440\\) packets. Subtracted \\(10\\) from \\(450\\) instead of dividing: \\(450 − 10 = 440\\). Each packet takes \\(10\\) bottles, so \\(450 ÷ 10 = 45\\).",
        "misconceptionId": "G6-OPSWAP:w8-B"
      },
      {
        "text": "\\(4\\,500\\) packets",
        "correct": false,
        "feedback": "Chose \\(4\\,500\\) packets. Multiplied \\(450\\) by \\(10\\) instead of dividing: \\(450 × 10 = 4\\,500\\). Packets of \\(10\\) means sharing out: \\(450 ÷ 10 = 45\\).",
        "misconceptionId": "G6-OPSWAP:w8-C"
      },
      {
        "text": "\\(40\\) packets",
        "correct": false,
        "feedback": "Chose \\(40\\) packets. Divided only the \\(400\\) by \\(10\\) and left the \\(50\\) out: \\(400 ÷ 10 = 40\\). The \\(50\\) bottles make \\(5\\) more packets: \\(450 ÷ 10 = 45\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Ask how many groups of ten you can make from \\(450\\), using a place-value chart if it helps.",
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w8-B",
        "description": "Chose \\(440\\) packets",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(10\\) from \\(450\\) instead of dividing: \\(450 − 10 = 440\\).",
        "remediation": "Each packet takes \\(10\\) bottles, so \\(450 ÷ 10 = 45\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-C",
        "description": "Chose \\(4\\,500\\) packets",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(450\\) by \\(10\\) instead of dividing: \\(450 × 10 = 4\\,500\\).",
        "remediation": "Packets of \\(10\\) means sharing out: \\(450 ÷ 10 = 45\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose \\(40\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(400\\) by \\(10\\) and left the \\(50\\) out: \\(400 ÷ 10 = 40\\).",
        "remediation": "The \\(50\\) bottles make \\(5\\) more packets: \\(450 ÷ 10 = 45\\)."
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
    "question": "A library has \\(5\\,81\\,469\\) books. Which digit is in the thousands place?",
    "options": [
      {
        "text": "the digit \\(4\\), in the thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(4\\), in the thousands place. Counted four digits from the left-hand end, \\(5\\), \\(8\\), \\(1\\), \\(4\\), instead of four places from the right, and took the \\(4\\), which stands in the hundreds place. From the right, the thousands place holds the \\(1\\).",
        "misconceptionId": "G6-PLACEVALUE:d1-A"
      },
      {
        "text": "the digit \\(1\\), in the thousands place",
        "correct": true,
        "feedback": "Correct. Counting from the right: ones \\(9\\), tens \\(6\\), hundreds \\(4\\), thousands \\(1\\), so the digit in the thousands place is \\(1\\)."
      },
      {
        "text": "the digit \\(8\\), in the thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(8\\), in the thousands place. Named the place one to the left of thousands, the ten thousands place, and took the \\(8\\) there. The thousands place is the 4th from the right and holds the \\(1\\).",
        "misconceptionId": "G6-PLACEVALUE:d1-C"
      },
      {
        "text": "the digit \\(5\\), in the thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(5\\), in the thousands place. Took the first digit of the numeral, which stands in the lakhs place, instead of finding the thousands place. The thousands place is the 4th from the right and holds the \\(1\\).",
        "misconceptionId": "G6-SYSTEMS:d1-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d1-A",
        "description": "Chose the digit \\(4\\), in the thousands place",
        "rootCause": "Place Value Confused (Digit Value) — Counted four digits from the left-hand end, \\(5\\), \\(8\\), \\(1\\), \\(4\\), instead of four places from the right, and took the \\(4\\), which stands in the hundreds place.",
        "remediation": "From the right, the thousands place holds the \\(1\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d1-C",
        "description": "Chose the digit \\(8\\), in the thousands place",
        "rootCause": "Place Value Confused (Digit Value) — Named the place one to the left of thousands, the ten thousands place, and took the \\(8\\) there.",
        "remediation": "The thousands place is the 4th from the right and holds the \\(1\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d1-D",
        "description": "Chose the digit \\(5\\), in the thousands place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took the first digit of the numeral, which stands in the lakhs place, instead of finding the thousands place.",
        "remediation": "The thousands place is the 4th from the right and holds the \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(2\\,758\\) bulbs a day. How many bulbs in \\(100\\) days?",
    "options": [
      {
        "text": "\\(27\\,580\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(27\\,580\\) bulbs. Multiplied by \\(10\\) instead of \\(100\\), writing one zero: \\(2\\,758 × 10 = 27\\,580\\). A hundred days needs two zeros: \\(2\\,758 × 100 = 2\\,75\\,800\\).",
        "misconceptionId": "G6-POW10:d2-A"
      },
      {
        "text": "\\(2\\,858\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(2\\,858\\) bulbs. Added \\(100\\) to \\(2\\,758\\) instead of multiplying: \\(2\\,758 + 100 = 2\\,858\\). A hundred days of \\(2\\,758\\) is \\(2\\,758 × 100 = 2\\,75\\,800\\).",
        "misconceptionId": "G6-OPSWAP:d2-B"
      },
      {
        "text": "\\(2\\,70\\,058\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(2\\,70\\,058\\) bulbs. Multiplied only the \\(2\\,700\\) by \\(100\\) and left the \\(58\\) alone: \\(2\\,700 × 100 = 2\\,70\\,000\\), then \\(2\\,70\\,000 + 58 = 2\\,70\\,058\\). The \\(58\\) is multiplied too: \\(2\\,758 × 100 = 2\\,75\\,800\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(2\\,75\\,800\\) bulbs",
        "correct": true,
        "feedback": "Correct. Each digit moves two places left: \\(2\\,758 × 100 = 2\\,75\\,800\\)."
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d2-A",
        "description": "Chose \\(27\\,580\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied by \\(10\\) instead of \\(100\\), writing one zero: \\(2\\,758 × 10 = 27\\,580\\).",
        "remediation": "A hundred days needs two zeros: \\(2\\,758 × 100 = 2\\,75\\,800\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-B",
        "description": "Chose \\(2\\,858\\) bulbs",
        "rootCause": "Wrong Operation Substituted — Added \\(100\\) to \\(2\\,758\\) instead of multiplying: \\(2\\,758 + 100 = 2\\,858\\).",
        "remediation": "A hundred days of \\(2\\,758\\) is \\(2\\,758 × 100 = 2\\,75\\,800\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(2\\,70\\,058\\) bulbs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(2\\,700\\) by \\(100\\) and left the \\(58\\) alone: \\(2\\,700 × 100 = 2\\,70\\,000\\), then \\(2\\,70\\,000 + 58 = 2\\,70\\,058\\).",
        "remediation": "The \\(58\\) is multiplied too: \\(2\\,758 × 100 = 2\\,75\\,800\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Which reading matches \\(2\\,45\\,600\\) in the Indian system?",
    "options": [
      {
        "text": "two million forty five thousand six hundred",
        "correct": false,
        "feedback": "Chose two million forty five thousand six hundred. Read the lakh as a million: replaced the word lakh by million, but a million is ten lakh, so \\(2\\,45\\,600\\) is far below two million.",
        "misconceptionId": "G6-SYSTEMS:d3-A"
      },
      {
        "text": "twenty four lakh fifty six thousand",
        "correct": false,
        "feedback": "Chose twenty four lakh fifty six thousand. Grouped the digits in pairs from the left, \\(24\\), \\(56\\) and \\(00\\), then named them lakh and thousand, but Indian commas are counted from the right: \\(2\\), \\(45\\), \\(600\\).",
        "misconceptionId": "G6-SYSTEMS:d3-B"
      },
      {
        "text": "two lakh forty five thousand six hundred",
        "correct": true,
        "feedback": "Correct. Reading groups from the right, \\(600\\) is six hundred, \\(45\\) is forty five thousand and \\(2\\) is two lakh."
      },
      {
        "text": "two lakh forty five thousand and six",
        "correct": false,
        "feedback": "Chose two lakh forty five thousand and six. Read the last group \\(600\\) as \\(6\\), dropping its two zeros, so the hundreds were lost: \\(600\\) is six hundred.",
        "misconceptionId": "G6-POW10:d3-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d3-A",
        "description": "Chose two million forty five thousand six hundred",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the lakh as a million: replaced the word lakh by million, but a million is ten lakh, so \\(2\\,45\\,600\\) is far below two million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-B",
        "description": "Chose twenty four lakh fifty six thousand",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Grouped the digits in pairs from the left, \\(24\\), \\(56\\) and \\(00\\), then named them lakh and thousand, but Indian commas are counted from the right: \\(2\\), \\(45\\), \\(600\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-POW10:d3-D",
        "description": "Chose two lakh forty five thousand and six",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Read the last group \\(600\\) as \\(6\\), dropping its two zeros, so the hundreds were lost: \\(600\\) is six hundred.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "What is the successor of \\(6\\,309\\)?",
    "options": [
      {
        "text": "\\(6\\,310\\)",
        "correct": true,
        "feedback": "Correct. The successor is \\(1\\) more: \\(9 + 1 = 10\\) carries into the tens, so \\(6\\,309 + 1 = 6\\,310\\)."
      },
      {
        "text": "\\(6\\,319\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,319\\). Added \\(1\\) to the tens digit, \\(0 + 1 = 1\\), and left the units as \\(9\\). The units reach \\(10\\) and carry: \\(6\\,309 + 1 = 6\\,310\\).",
        "misconceptionId": "G6-CARRY:d4-B"
      },
      {
        "text": "\\(6\\,300\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,300\\). Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), leaving the tens as \\(0\\). The carry goes on: \\(6\\,309 + 1 = 6\\,310\\).",
        "misconceptionId": "G6-CARRY:d4-C"
      },
      {
        "text": "\\(6\\,308\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,308\\). Subtracted \\(1\\), which finds the predecessor, not the successor. \\(6\\,309 + 1 = 6\\,310\\).",
        "misconceptionId": "G6-PROPERTY:d4-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d4-B",
        "description": "Chose \\(6\\,319\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(1\\) to the tens digit, \\(0 + 1 = 1\\), and left the units as \\(9\\).",
        "remediation": "The units reach \\(10\\) and carry: \\(6\\,309 + 1 = 6\\,310\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d4-C",
        "description": "Chose \\(6\\,300\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), leaving the tens as \\(0\\).",
        "remediation": "The carry goes on: \\(6\\,309 + 1 = 6\\,310\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d4-D",
        "description": "Chose \\(6\\,308\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Subtracted \\(1\\), which finds the predecessor, not the successor.",
        "remediation": "\\(6\\,309 + 1 = 6\\,310\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which is the smallest number?",
    "options": [
      {
        "text": "\\(43\\,603\\) tickets",
        "correct": false,
        "feedback": "Chose \\(43\\,603\\) tickets. Picked the greatest number, answering for most when the stem asks for smallest. The greatest here is \\(43\\,603\\); the smallest is \\(40\\,289\\).",
        "misconceptionId": "G6-WRONGQ:d5-A"
      },
      {
        "text": "\\(42\\,561\\) tickets",
        "correct": false,
        "feedback": "Chose \\(42\\,561\\) tickets. Compared only the ones digits and took the smallest, \\(1\\). The ones place is the least important place: the thousands decide first, and \\(42\\,561\\) has \\(2\\) thousands against \\(0\\).",
        "misconceptionId": "G6-COMPARE:d5-B"
      },
      {
        "text": "\\(43\\,034\\) tickets",
        "correct": false,
        "feedback": "Chose \\(43\\,034\\) tickets. Added the digits of each number and took the smallest total, \\(4 + 3 + 0 + 3 + 4 = 14\\). Size comes from place, not digit total: \\(43\\,034\\) has \\(3\\) thousands and \\(40\\,289\\) has \\(0\\).",
        "misconceptionId": "G6-OTHER:d5-C"
      },
      {
        "text": "\\(40\\,289\\) tickets",
        "correct": true,
        "feedback": "Correct. All four have \\(4\\) ten thousands, so compare the thousands: \\(0\\) is the least, in \\(40\\,289\\)."
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d5-A",
        "description": "Chose \\(43\\,603\\) tickets",
        "rootCause": "Wrong Value Reported — Picked the greatest number, answering for most when the stem asks for smallest.",
        "remediation": "The greatest here is \\(43\\,603\\); the smallest is \\(40\\,289\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-B",
        "description": "Chose \\(42\\,561\\) tickets",
        "rootCause": "Values Not Actually Compared — Compared only the ones digits and took the smallest, \\(1\\).",
        "remediation": "The ones place is the least important place: the thousands decide first, and \\(42\\,561\\) has \\(2\\) thousands against \\(0\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d5-C",
        "description": "Chose \\(43\\,034\\) tickets",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the digits of each number and took the smallest total, \\(4 + 3 + 0 + 3 + 4 = 14\\).",
        "remediation": "Size comes from place, not digit total: \\(43\\,034\\) has \\(3\\) thousands and \\(40\\,289\\) has \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Stock: \\(8\\,40\\,000\\) litres of petrol. Sold: \\(3\\,65\\,000\\) litres. How many litres remain?",
    "options": [
      {
        "text": "\\(5\\,25\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(5\\,25\\,000\\) litres of petrol. Subtracted the smaller digit from the larger in every column instead of borrowing: \\(8 − 3 = 5\\), \\(6 − 4 = 2\\) and \\(5 − 0 = 5\\) give \\(5\\,25\\,000\\); the right working is \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "misconceptionId": "G6-BORROW:d6-A"
      },
      {
        "text": "\\(4\\,75\\,000\\) litres of petrol",
        "correct": true,
        "feedback": "Correct. \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\) litres."
      },
      {
        "text": "\\(4\\,85\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(4\\,85\\,000\\) litres of petrol. Borrowed from the \\(4\\) in the ten thousands place to fix the thousands, but kept using \\(4\\) instead of \\(3\\) there, which leaves \\(10\\,000\\) too much; \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "misconceptionId": "G6-BORROW:d6-C"
      },
      {
        "text": "\\(5\\,75\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(5\\,75\\,000\\) litres of petrol. Borrowed from the \\(8\\) in the lakhs place to fix the ten thousands, but kept using \\(8\\) for the lakhs, which leaves \\(1\\,00\\,000\\) too much; \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d6-D"
      }
    ],
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d6-A",
        "description": "Chose \\(5\\,25\\,000\\) litres of petrol",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in every column instead of borrowing: \\(8 − 3 = 5\\), \\(6 − 4 = 2\\) and \\(5 − 0 = 5\\) give \\(5\\,25\\,000\\); the right working is \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-BORROW:d6-C",
        "description": "Chose \\(4\\,85\\,000\\) litres of petrol",
        "rootCause": "Borrowing Error in Subtraction — Borrowed from the \\(4\\) in the ten thousands place to fix the thousands, but kept using \\(4\\) instead of \\(3\\) there, which leaves \\(10\\,000\\) too much; \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d6-D",
        "description": "Chose \\(5\\,75\\,000\\) litres of petrol",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Borrowed from the \\(8\\) in the lakhs place to fix the ten thousands, but kept using \\(8\\) for the lakhs, which leaves \\(1\\,00\\,000\\) too much; \\(8\\,40\\,000 − 3\\,65\\,000 = 4\\,75\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "What is the digit \\(2\\) worth in \\(7\\,26\\,540\\)?",
    "options": [
      {
        "text": "twenty thousand",
        "correct": true,
        "feedback": "Correct. The \\(2\\) is the 5th digit from the right, in the ten thousands place, so it is worth \\(2 × 10\\,000 = 20\\,000\\)."
      },
      {
        "text": "twenty",
        "correct": false,
        "feedback": "Chose twenty. Read the pair \\(26\\) on its own, so the \\(2\\) counted as a tens digit and was valued as \\(2 × 10 = 20\\). Within \\(7\\,26\\,540\\) the \\(2\\) is in the ten thousands place, worth \\(2 × 10\\,000 = 20\\,000\\).",
        "misconceptionId": "G6-MULTIPLES:d7-B"
      },
      {
        "text": "two thousand",
        "correct": false,
        "feedback": "Chose two thousand. Read the \\(2\\) as sitting in the thousands place, one place too far right, and valued it as \\(2 × 1\\,000 = 2\\,000\\). The \\(2\\) is in the ten thousands place, so it is worth \\(2 × 10\\,000 = 20\\,000\\).",
        "misconceptionId": "G6-PLACEVALUE:d7-C"
      },
      {
        "text": "two",
        "correct": false,
        "feedback": "Chose two. Gave the face of the digit and ignored the place it stands in. The \\(2\\) is in the ten thousands place, so it is worth \\(2 × 10\\,000 = 20\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d7-B",
        "description": "Chose twenty",
        "rootCause": "Multiple Missed When Counting in a Table — Read the pair \\(26\\) on its own, so the \\(2\\) counted as a tens digit and was valued as \\(2 × 10 = 20\\).",
        "remediation": "Within \\(7\\,26\\,540\\) the \\(2\\) is in the ten thousands place, worth \\(2 × 10\\,000 = 20\\,000\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d7-C",
        "description": "Chose two thousand",
        "rootCause": "Place Value Confused (Digit Value) — Read the \\(2\\) as sitting in the thousands place, one place too far right, and valued it as \\(2 × 1\\,000 = 2\\,000\\).",
        "remediation": "The \\(2\\) is in the ten thousands place, so it is worth \\(2 × 10\\,000 = 20\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose two",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the face of the digit and ignored the place it stands in.",
        "remediation": "The \\(2\\) is in the ten thousands place, so it is worth \\(2 × 10\\,000 = 20\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Multiplying \\(4\\,568\\) by \\(100\\) moves every digit how far?",
    "options": [
      {
        "text": "One place to the left",
        "correct": false,
        "feedback": "Chose One place to the left. Moved each digit once, as for × \\(10\\): \\(4\\,568 × 10 = 45\\,680\\). A hundred has two zeros, so each digit moves twice: \\(4\\,568 × 100 = 4\\,56\\,800\\).",
        "misconceptionId": "G6-POW10:d8-A"
      },
      {
        "text": "Three places to the left",
        "correct": false,
        "feedback": "Chose Three places to the left. Counted the three digits of \\(100\\) and moved that many places: \\(4\\,568 × 1\\,000 = 45\\,68\\,000\\). Only the two zeros count: \\(4\\,568 × 100 = 4\\,56\\,800\\).",
        "misconceptionId": "G6-COUNT:d8-B"
      },
      {
        "text": "Two places to the left",
        "correct": true,
        "feedback": "Correct. \\(100\\) has two zeros, so each digit moves two places left: \\(4\\,568 × 100 = 4\\,56\\,800\\)."
      },
      {
        "text": "Two places to the right",
        "correct": false,
        "feedback": "Chose Two places to the right. Moved each digit right, which is the move for dividing by \\(100\\). Multiplying moves them left: \\(4\\,568 × 100 = 4\\,56\\,800\\).",
        "misconceptionId": "G6-POW10:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d8-A",
        "description": "Chose One place to the left",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Moved each digit once, as for × \\(10\\): \\(4\\,568 × 10 = 45\\,680\\).",
        "remediation": "A hundred has two zeros, so each digit moves twice: \\(4\\,568 × 100 = 4\\,56\\,800\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d8-B",
        "description": "Chose Three places to the left",
        "rootCause": "Counting Off-By-One — Counted the three digits of \\(100\\) and moved that many places: \\(4\\,568 × 1\\,000 = 45\\,68\\,000\\).",
        "remediation": "Only the two zeros count: \\(4\\,568 × 100 = 4\\,56\\,800\\)."
      },
      {
        "misconceptionId": "G6-POW10:d8-D",
        "description": "Chose Two places to the right",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Moved each digit right, which is the move for dividing by \\(100\\).",
        "remediation": "Multiplying moves them left: \\(4\\,568 × 100 = 4\\,56\\,800\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Place the commas in \\(7305168\\) for the Indian system.",
    "options": [
      {
        "text": "\\(7\\,30\\,51\\,68\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,30\\,51\\,68\\). Placed the commas in pairs all the way from the right, so the last group became \\(68\\) and not three digits: the Indian rule keeps three digits at the right end.",
        "misconceptionId": "G6-SYSTEMS:d9-A"
      },
      {
        "text": "\\(7\\,305\\,168\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,305\\,168\\). Grouped the digits in threes from the right, which is the international rule: \\(7\\,305\\,168\\). The Indian rule makes the first group from the right three digits, then pairs.",
        "misconceptionId": "G6-SYSTEMS:d9-B"
      },
      {
        "text": "\\(73\\,05\\,168\\)",
        "correct": true,
        "feedback": "Correct. From the right take three digits, \\(168\\), then pairs: \\(05\\), then \\(73\\). The numeral is \\(73\\,05\\,168\\)."
      },
      {
        "text": "\\(73\\,05\\,16\\,8\\)",
        "correct": false,
        "feedback": "Chose \\(73\\,05\\,16\\,8\\). Cut the digits in pairs from the left, \\(73\\), \\(05\\), \\(16\\) and \\(8\\), but commas are always counted from the right.",
        "misconceptionId": "G6-SYSTEMS:d9-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d9-A",
        "description": "Chose \\(7\\,30\\,51\\,68\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the commas in pairs all the way from the right, so the last group became \\(68\\) and not three digits: the Indian rule keeps three digits at the right end.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-B",
        "description": "Chose \\(7\\,305\\,168\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Grouped the digits in threes from the right, which is the international rule: \\(7\\,305\\,168\\).",
        "remediation": "The Indian rule makes the first group from the right three digits, then pairs."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-D",
        "description": "Chose \\(73\\,05\\,16\\,8\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Cut the digits in pairs from the left, \\(73\\), \\(05\\), \\(16\\) and \\(8\\), but commas are always counted from the right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Marks every \\(10\\) from \\(4\\,250\\). Which number is \\(3\\) steps from \\(4\\,250\\)?",
    "options": [
      {
        "text": "\\(4\\,253\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,253\\). Added \\(3\\) to \\(4\\,250\\), counting the steps as ones. Each step is \\(10\\), so \\(3\\) steps add \\(3 × 10 = 30\\), and \\(4\\,250 + 30 = 4\\,280\\).",
        "misconceptionId": "G6-STEPCOUNT:d10-A"
      },
      {
        "text": "\\(4\\,270\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,270\\). Took \\(2\\) steps of \\(10\\) and stopped one mark short: \\(4\\,250 + 20 = 4\\,270\\). Three steps add \\(3 × 10 = 30\\), so the number is \\(4\\,250 + 30 = 4\\,280\\).",
        "misconceptionId": "G6-NUMLINE:d10-B"
      },
      {
        "text": "\\(4\\,290\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,290\\). Took \\(4\\) steps of \\(10\\), one step too many: \\(4\\,250 + 40 = 4\\,290\\). Three steps add \\(3 × 10 = 30\\), so the number is \\(4\\,250 + 30 = 4\\,280\\).",
        "misconceptionId": "G6-STEPCOUNT:d10-C"
      },
      {
        "text": "\\(4\\,280\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) steps of \\(10\\) add \\(3 × 10 = 30\\), and \\(4\\,250 + 30 = 4\\,280\\)."
      }
    ],
    "backward": "Placing a four-digit number on an empty line, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d10-A",
        "description": "Chose \\(4\\,253\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(3\\) to \\(4\\,250\\), counting the steps as ones.",
        "remediation": "Each step is \\(10\\), so \\(3\\) steps add \\(3 × 10 = 30\\), and \\(4\\,250 + 30 = 4\\,280\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d10-B",
        "description": "Chose \\(4\\,270\\)",
        "rootCause": "Number Line Reading Error — Took \\(2\\) steps of \\(10\\) and stopped one mark short: \\(4\\,250 + 20 = 4\\,270\\).",
        "remediation": "Three steps add \\(3 × 10 = 30\\), so the number is \\(4\\,250 + 30 = 4\\,280\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d10-C",
        "description": "Chose \\(4\\,290\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took \\(4\\) steps of \\(10\\), one step too many: \\(4\\,250 + 40 = 4\\,290\\).",
        "remediation": "Three steps add \\(3 × 10 = 30\\), so the number is \\(4\\,250 + 30 = 4\\,280\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(47\\,538\\) to the nearest thousand.",
    "options": [
      {
        "text": "\\(47\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(47\\,000\\). Cut off \\(538\\) and kept \\(47\\,000\\) without looking at the hundreds digit. The hundreds digit is \\(5\\), which rounds the thousands up.",
        "misconceptionId": "G6-INCOMPLETE:d11-A"
      },
      {
        "text": "\\(48\\,000\\)",
        "correct": true,
        "feedback": "Correct. The hundreds digit is \\(5\\), so round up: \\(47\\,000 + 1\\,000 = 48\\,000\\)."
      },
      {
        "text": "\\(50\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,000\\). Rounded to the nearest ten thousand by looking at the \\(7\\) in the thousands place, which sends \\(47\\,538\\) up to \\(50\\,000\\). The question names the thousand, so the hundreds digit decides.",
        "misconceptionId": "G6-ROUND:d11-C"
      },
      {
        "text": "\\(47\\,500\\)",
        "correct": false,
        "feedback": "Chose \\(47\\,500\\). Rounded to the nearest hundred by looking at the \\(3\\) in the tens place, so \\(47\\,538\\) became \\(47\\,500\\). The question names the thousand, so look at the hundreds digit.",
        "misconceptionId": "G6-ROUND:d11-D"
      }
    ],
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d11-A",
        "description": "Chose \\(47\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off \\(538\\) and kept \\(47\\,000\\) without looking at the hundreds digit.",
        "remediation": "The hundreds digit is \\(5\\), which rounds the thousands up."
      },
      {
        "misconceptionId": "G6-ROUND:d11-C",
        "description": "Chose \\(50\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten thousand by looking at the \\(7\\) in the thousands place, which sends \\(47\\,538\\) up to \\(50\\,000\\).",
        "remediation": "The question names the thousand, so the hundreds digit decides."
      },
      {
        "misconceptionId": "G6-ROUND:d11-D",
        "description": "Chose \\(47\\,500\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest hundred by looking at the \\(3\\) in the tens place, so \\(47\\,538\\) became \\(47\\,500\\).",
        "remediation": "The question names the thousand, so look at the hundreds digit."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A pack holds \\(100\\) tablets. How many tablets in \\(3\\,650\\) packs?",
    "options": [
      {
        "text": "\\(3\\,65\\,000\\) tablets",
        "correct": true,
        "feedback": "Correct. \\(3\\,650 × 100 = 3\\,65\\,000\\) tablets."
      },
      {
        "text": "\\(36\\,500\\) tablets",
        "correct": false,
        "feedback": "Chose \\(36\\,500\\) tablets. Multiplied \\(3\\,650\\) by \\(10\\), adding one zero instead of two, because a pack holds \\(100\\) and not \\(10\\); \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "misconceptionId": "G6-POW10:d12-B"
      },
      {
        "text": "\\(3\\,00\\,650\\) tablets",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,650\\) tablets. Multiplied only the \\(3\\,000\\) by \\(100\\) and added the \\(650\\) unchanged: \\(3\\,000 × 100 = 3\\,00\\,000\\) and \\(3\\,00\\,000 + 650 = 3\\,00\\,650\\); the whole of \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "misconceptionId": "G6-PARTIAL:d12-C"
      },
      {
        "text": "\\(3\\,65\\,00\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose \\(3\\,65\\,00\\,000\\) tablets. Multiplied \\(3\\,650\\) by \\(10\\,000\\), adding four zeros instead of two: \\(3\\,650 × 10\\,000 = 3\\,65\\,00\\,000\\); \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "misconceptionId": "G6-POW10:d12-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d12-B",
        "description": "Chose \\(36\\,500\\) tablets",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(3\\,650\\) by \\(10\\), adding one zero instead of two, because a pack holds \\(100\\) and not \\(10\\); \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-PARTIAL:d12-C",
        "description": "Chose \\(3\\,00\\,650\\) tablets",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the \\(3\\,000\\) by \\(100\\) and added the \\(650\\) unchanged: \\(3\\,000 × 100 = 3\\,00\\,000\\) and \\(3\\,00\\,000 + 650 = 3\\,00\\,650\\); the whole of \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-POW10:d12-D",
        "description": "Chose \\(3\\,65\\,00\\,000\\) tablets",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(3\\,650\\) by \\(10\\,000\\), adding four zeros instead of two: \\(3\\,650 × 10\\,000 = 3\\,65\\,00\\,000\\); \\(3\\,650 × 100 = 3\\,65\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "A kiln fired \\(3\\,45\\,62\\,180\\) bricks. Which digit is in the lakhs place?",
    "options": [
      {
        "text": "the digit \\(6\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(6\\), in the lakhs place. Stopped the count one place short, at the 5th place from the right, and took the \\(6\\) there, which is the ten thousands place. The lakhs place is the 6th from the right.",
        "misconceptionId": "G6-PLACEVALUE:d13-A"
      },
      {
        "text": "the digit \\(3\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(3\\), in the lakhs place. Took the first digit of the numeral as the lakhs digit, but the first digit of this eight-digit numeral is in the crores place. The lakhs place is the 6th from the right and holds the \\(5\\).",
        "misconceptionId": "G6-SYSTEMS:d13-B"
      },
      {
        "text": "the digit \\(4\\), in the lakhs place",
        "correct": false,
        "feedback": "Chose the digit \\(4\\), in the lakhs place. Named the place one to the left of lakhs, the ten lakhs place, and took the \\(4\\) there. The lakhs place is the 6th from the right and holds the \\(5\\).",
        "misconceptionId": "G6-SYSTEMS:d13-C"
      },
      {
        "text": "the digit \\(5\\), in the lakhs place",
        "correct": true,
        "feedback": "Correct. From the right: ones \\(0\\), tens \\(8\\), hundreds \\(1\\), thousands \\(2\\), ten thousands \\(6\\), lakhs \\(5\\), so the lakhs digit is \\(5\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d13-A",
        "description": "Chose the digit \\(6\\), in the lakhs place",
        "rootCause": "Place Value Confused (Digit Value) — Stopped the count one place short, at the 5th place from the right, and took the \\(6\\) there, which is the ten thousands place.",
        "remediation": "The lakhs place is the 6th from the right."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d13-B",
        "description": "Chose the digit \\(3\\), in the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took the first digit of the numeral as the lakhs digit, but the first digit of this eight-digit numeral is in the crores place.",
        "remediation": "The lakhs place is the 6th from the right and holds the \\(5\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d13-C",
        "description": "Chose the digit \\(4\\), in the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Named the place one to the left of lakhs, the ten lakhs place, and took the \\(4\\) there.",
        "remediation": "The lakhs place is the 6th from the right and holds the \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(637\\) pages an hour. How many pages in \\(1\\,000\\) hours?",
    "options": [
      {
        "text": "\\(6\\,00\\,037\\) pages",
        "correct": false,
        "feedback": "Chose \\(6\\,00\\,037\\) pages. Multiplied only the \\(600\\) by \\(1\\,000\\) and left the \\(37\\) alone: \\(600 × 1\\,000 = 6\\,00\\,000\\), then \\(6\\,00\\,000 + 37 = 6\\,00\\,037\\). The \\(37\\) is multiplied too: \\(637 × 1\\,000 = 6\\,37\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(6\\,37\\,000\\) pages",
        "correct": true,
        "feedback": "Correct. Three zeros for \\(1\\,000\\), each digit moves three places left: \\(637 × 1\\,000 = 6\\,37\\,000\\)."
      },
      {
        "text": "\\(1\\,637\\) pages",
        "correct": false,
        "feedback": "Chose \\(1\\,637\\) pages. Added \\(1\\,000\\) to \\(637\\) instead of multiplying: \\(637 + 1\\,000 = 1\\,637\\). A thousand hours is \\(637 × 1\\,000 = 6\\,37\\,000\\).",
        "misconceptionId": "G6-OPSWAP:d14-C"
      },
      {
        "text": "\\(63\\,70\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(63\\,70\\,000\\) pages. Wrote four zeros after \\(637\\), counting the four digits of \\(1\\,000\\): \\(637 × 10\\,000 = 63\\,70\\,000\\). Only its three zeros count: \\(637 × 1\\,000 = 6\\,37\\,000\\).",
        "misconceptionId": "G6-POW10:d14-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d14-A",
        "description": "Chose \\(6\\,00\\,037\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(600\\) by \\(1\\,000\\) and left the \\(37\\) alone: \\(600 × 1\\,000 = 6\\,00\\,000\\), then \\(6\\,00\\,000 + 37 = 6\\,00\\,037\\).",
        "remediation": "The \\(37\\) is multiplied too: \\(637 × 1\\,000 = 6\\,37\\,000\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d14-C",
        "description": "Chose \\(1\\,637\\) pages",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\,000\\) to \\(637\\) instead of multiplying: \\(637 + 1\\,000 = 1\\,637\\).",
        "remediation": "A thousand hours is \\(637 × 1\\,000 = 6\\,37\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d14-D",
        "description": "Chose \\(63\\,70\\,000\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote four zeros after \\(637\\), counting the four digits of \\(1\\,000\\): \\(637 × 10\\,000 = 63\\,70\\,000\\).",
        "remediation": "Only its three zeros count: \\(637 × 1\\,000 = 6\\,37\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "How many whole lakhs are in \\(25\\,40\\,000\\)?",
    "options": [
      {
        "text": "\\(25\\) lakhs",
        "correct": true,
        "feedback": "Correct. Cut off the last five digits, \\(40\\,000\\), and \\(25\\) is left: \\(25\\,40\\,000\\) is \\(25\\) lakh \\(40\\) thousand, so \\(25\\) lakhs."
      },
      {
        "text": "\\(254\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(254\\) lakhs. Counted tens of thousands instead of lakhs: \\(25\\,40\\,000 ÷ 10\\,000 = 254\\), but a lakh is \\(1\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d15-B"
      },
      {
        "text": "\\(26\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(26\\) lakhs. Added one for the \\(40\\) thousand left over, \\(25 + 1 = 26\\) lakhs, but a part of a lakh is not a whole lakh.",
        "misconceptionId": "G6-SYSTEMS:d15-C"
      },
      {
        "text": "\\(5\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(5\\) lakhs. Named the digit standing in the lakhs place, \\(5\\), instead of counting all the lakhs, which includes the \\(2\\) of the ten lakhs: \\(25\\).",
        "misconceptionId": "G6-SYSTEMS:d15-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d15-B",
        "description": "Chose \\(254\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted tens of thousands instead of lakhs: \\(25\\,40\\,000 ÷ 10\\,000 = 254\\), but a lakh is \\(1\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-C",
        "description": "Chose \\(26\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Added one for the \\(40\\) thousand left over, \\(25 + 1 = 26\\) lakhs, but a part of a lakh is not a whole lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d15-D",
        "description": "Chose \\(5\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Named the digit standing in the lakhs place, \\(5\\), instead of counting all the lakhs, which includes the \\(2\\) of the ten lakhs: \\(25\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which number lies right of \\(5\\,430\\) on a number line?",
    "options": [
      {
        "text": "\\(5\\,429\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,429\\). Picked the number just before \\(5\\,430\\), which lies to its left. \\(5\\,429\\) is \\(1\\) less than \\(5\\,430\\), so it is on the left.",
        "misconceptionId": "G6-OTHER:d16-A"
      },
      {
        "text": "\\(4\\,530\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,530\\). Compared only the last three digits, \\(530\\) against \\(430\\), and ignored the thousands. \\(4\\,530\\) has \\(4\\) thousands against \\(5\\) thousands, so it is less than \\(5\\,430\\) and lies left.",
        "misconceptionId": "G6-COMPARE:d16-B"
      },
      {
        "text": "\\(5\\,431\\)",
        "correct": true,
        "feedback": "Correct. Numbers further right are greater. \\(5\\,431\\) matches \\(5\\,430\\) in thousands, hundreds and tens, and its units \\(1\\) beat \\(0\\)."
      },
      {
        "text": "\\(5\\,340\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,340\\). Compared only the last two digits, \\(40\\) against \\(30\\), and ignored the hundreds. \\(5\\,340\\) has \\(3\\) hundreds against \\(4\\) hundreds, so it is less than \\(5\\,430\\) and lies left.",
        "misconceptionId": "G6-DIVTEST:d16-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d16-A",
        "description": "Chose \\(5\\,429\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Picked the number just before \\(5\\,430\\), which lies to its left.",
        "remediation": "\\(5\\,429\\) is \\(1\\) less than \\(5\\,430\\), so it is on the left."
      },
      {
        "misconceptionId": "G6-COMPARE:d16-B",
        "description": "Chose \\(4\\,530\\)",
        "rootCause": "Values Not Actually Compared — Compared only the last three digits, \\(530\\) against \\(430\\), and ignored the thousands.",
        "remediation": "\\(4\\,530\\) has \\(4\\) thousands against \\(5\\) thousands, so it is less than \\(5\\,430\\) and lies left."
      },
      {
        "misconceptionId": "G6-DIVTEST:d16-D",
        "description": "Chose \\(5\\,340\\)",
        "rootCause": "Divisibility Test Misapplied — Compared only the last two digits, \\(40\\) against \\(30\\), and ignored the hundreds.",
        "remediation": "\\(5\\,340\\) has \\(3\\) hundreds against \\(4\\) hundreds, so it is less than \\(5\\,430\\) and lies left."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(45\\,306 &gt; 45\\,360\\)",
        "correct": false,
        "feedback": "Chose \\(45\\,306 &gt; 45\\,360\\). Compared the ones digits first, \\(6\\) against \\(0\\), and took \\(6\\) as larger. The thousands, hundreds and tens come first, and \\(45\\,306\\) has \\(0\\) tens against \\(6\\), so it is the smaller.",
        "misconceptionId": "G6-COMPARE:d17-A"
      },
      {
        "text": "\\(9\\,850 &gt; 10\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,850 &gt; 10\\,200\\). Compared only the first digit of each number, \\(9\\) against \\(1\\), and ignored the length. \\(10\\,200\\) has five digits and \\(9\\,850\\) has four, so \\(10\\,200\\) is greater.",
        "misconceptionId": "G6-PARTIAL:d17-B"
      },
      {
        "text": "\\(29\\,400 &gt; 31\\,100\\)",
        "correct": false,
        "feedback": "Chose \\(29\\,400 &gt; 31\\,100\\). Added the digits of each number, \\(15\\) against \\(5\\), and took the larger total. Place decides size, not digit total: \\(31\\,100\\) has \\(3\\) ten thousands and \\(29\\,400\\) has \\(2\\).",
        "misconceptionId": "G6-COMPARE:d17-C"
      },
      {
        "text": "\\(71\\,056 &gt; 71\\,046\\)",
        "correct": true,
        "feedback": "Correct. \\(71\\,056\\) and \\(71\\,046\\) match until the tens: \\(5\\) tens beat \\(4\\) tens, so \\(71\\,056\\) is greater."
      }
    ],
    "backward": "The greater than and less than signs, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d17-A",
        "description": "Chose \\(45\\,306 &gt; 45\\,360\\)",
        "rootCause": "Values Not Actually Compared — Compared the ones digits first, \\(6\\) against \\(0\\), and took \\(6\\) as larger.",
        "remediation": "The thousands, hundreds and tens come first, and \\(45\\,306\\) has \\(0\\) tens against \\(6\\), so it is the smaller."
      },
      {
        "misconceptionId": "G6-PARTIAL:d17-B",
        "description": "Chose \\(9\\,850 &gt; 10\\,200\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Compared only the first digit of each number, \\(9\\) against \\(1\\), and ignored the length.",
        "remediation": "\\(10\\,200\\) has five digits and \\(9\\,850\\) has four, so \\(10\\,200\\) is greater."
      },
      {
        "misconceptionId": "G6-COMPARE:d17-C",
        "description": "Chose \\(29\\,400 &gt; 31\\,100\\)",
        "rootCause": "Values Not Actually Compared — Added the digits of each number, \\(15\\) against \\(5\\), and took the larger total.",
        "remediation": "Place decides size, not digit total: \\(31\\,100\\) has \\(3\\) ten thousands and \\(29\\,400\\) has \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Winner: \\(2\\,45\\,000\\) votes. Runner-up: \\(1\\,98\\,000\\) votes. Winning margin?",
    "options": [
      {
        "text": "\\(45\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(45\\,000\\) votes. Rounded \\(1\\,98\\,000\\) up to \\(2\\,00\\,000\\) and subtracted, forgetting to give back the \\(2\\,000\\) that rounding added: \\(2\\,45\\,000 − 2\\,00\\,000 = 45\\,000\\); the true margin is \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "misconceptionId": "G6-ROUND:d18-A"
      },
      {
        "text": "\\(1\\,47\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(1\\,47\\,000\\) votes. Borrowed from the \\(2\\) in the lakhs place but kept using \\(2\\) there, so the lakh digit gave \\(2 − 1 = 1\\) instead of \\(0\\); that leaves \\(1\\,00\\,000\\) too much, since \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d18-B"
      },
      {
        "text": "\\(47\\,000\\) votes",
        "correct": true,
        "feedback": "Correct. \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\) votes."
      },
      {
        "text": "\\(1\\,53\\,000\\) votes",
        "correct": false,
        "feedback": "Chose \\(1\\,53\\,000\\) votes. Subtracted the smaller digit from the larger in every column instead of borrowing: \\(2 − 1 = 1\\), \\(9 − 4 = 5\\) and \\(8 − 5 = 3\\) give \\(1\\,53\\,000\\); the right working is \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "misconceptionId": "G6-BORROW:d18-D"
      }
    ],
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d18-A",
        "description": "Chose \\(45\\,000\\) votes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1\\,98\\,000\\) up to \\(2\\,00\\,000\\) and subtracted, forgetting to give back the \\(2\\,000\\) that rounding added: \\(2\\,45\\,000 − 2\\,00\\,000 = 45\\,000\\); the true margin is \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d18-B",
        "description": "Chose \\(1\\,47\\,000\\) votes",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Borrowed from the \\(2\\) in the lakhs place but kept using \\(2\\) there, so the lakh digit gave \\(2 − 1 = 1\\) instead of \\(0\\); that leaves \\(1\\,00\\,000\\) too much, since \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-BORROW:d18-D",
        "description": "Chose \\(1\\,53\\,000\\) votes",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in every column instead of borrowing: \\(2 − 1 = 1\\), \\(9 − 4 = 5\\) and \\(8 − 5 = 3\\) give \\(1\\,53\\,000\\); the right working is \\(2\\,45\\,000 − 1\\,98\\,000 = 47\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "What is the \\(3\\) in the thousands place of \\(3\\,52\\,43\\,104\\) worth?",
    "options": [
      {
        "text": "thirty thousand",
        "correct": false,
        "feedback": "Chose thirty thousand. Counted five places from the right instead of four and valued the \\(3\\) as \\(3 × 10\\,000 = 30\\,000\\). The \\(3\\) in the thousands place is 4th from the right, worth \\(3 × 1\\,000 = 3\\,000\\).",
        "misconceptionId": "G6-COUNT:d19-A"
      },
      {
        "text": "three thousand",
        "correct": true,
        "feedback": "Correct. The thousands place is 4th from the right (ones \\(4\\), tens \\(0\\), hundreds \\(1\\), thousands \\(3\\)), so that \\(3\\) is worth \\(3 × 1\\,000 = 3\\,000\\)."
      },
      {
        "text": "three crore",
        "correct": false,
        "feedback": "Chose three crore. Picked the other \\(3\\), the leading digit in the crores place, because it is the first \\(3\\) seen. The \\(3\\) asked about is in the thousands place, worth \\(3 × 1\\,000 = 3\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d19-C"
      },
      {
        "text": "three",
        "correct": false,
        "feedback": "Chose three. Gave the face of the digit and ignored its place. The \\(3\\) in the thousands place is worth \\(3 × 1\\,000 = 3\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d19-A",
        "description": "Chose thirty thousand",
        "rootCause": "Counting Off-By-One — Counted five places from the right instead of four and valued the \\(3\\) as \\(3 × 10\\,000 = 30\\,000\\).",
        "remediation": "The \\(3\\) in the thousands place is 4th from the right, worth \\(3 × 1\\,000 = 3\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-C",
        "description": "Chose three crore",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Picked the other \\(3\\), the leading digit in the crores place, because it is the first \\(3\\) seen.",
        "remediation": "The \\(3\\) asked about is in the thousands place, worth \\(3 × 1\\,000 = 3\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-D",
        "description": "Chose three",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the face of the digit and ignored its place.",
        "remediation": "The \\(3\\) in the thousands place is worth \\(3 × 1\\,000 = 3\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(4\\,05\\,000\\) bottles filled in \\(100\\) days. How many bottles a day?",
    "options": [
      {
        "text": "\\(4\\,050\\) bottles",
        "correct": true,
        "feedback": "Correct. \\(100\\) has two zeros, so take two zeros off the end: \\(4\\,05\\,000 ÷ 100 = 4\\,050\\)."
      },
      {
        "text": "\\(40\\,500\\) bottles",
        "correct": false,
        "feedback": "Chose \\(40\\,500\\) bottles. Struck off one zero, which divides by \\(10\\): \\(4\\,05\\,000 ÷ 10 = 40\\,500\\). A hundred days needs two zeros gone: \\(4\\,05\\,000 ÷ 100 = 4\\,050\\).",
        "misconceptionId": "G6-POW10:d20-B"
      },
      {
        "text": "\\(4\\,000\\) bottles",
        "correct": false,
        "feedback": "Chose \\(4\\,000\\) bottles. Divided only the \\(4\\,00\\,000\\) by \\(100\\) and left the \\(5\\,000\\) out: \\(4\\,00\\,000 ÷ 100 = 4\\,000\\). The \\(5\\,000\\) is divided too: \\(5\\,000 ÷ 100 = 50\\), so \\(4\\,000 + 50 = 4\\,050\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(4\\,04\\,900\\) bottles",
        "correct": false,
        "feedback": "Chose \\(4\\,04\\,900\\) bottles. Subtracted \\(100\\) from the total instead of dividing: \\(4\\,05\\,000 − 100 = 4\\,04\\,900\\). Sharing over \\(100\\) days is \\(4\\,05\\,000 ÷ 100 = 4\\,050\\).",
        "misconceptionId": "G6-OPSWAP:d20-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d20-B",
        "description": "Chose \\(40\\,500\\) bottles",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off one zero, which divides by \\(10\\): \\(4\\,05\\,000 ÷ 10 = 40\\,500\\).",
        "remediation": "A hundred days needs two zeros gone: \\(4\\,05\\,000 ÷ 100 = 4\\,050\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-C",
        "description": "Chose \\(4\\,000\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(4\\,00\\,000\\) by \\(100\\) and left the \\(5\\,000\\) out: \\(4\\,00\\,000 ÷ 100 = 4\\,000\\).",
        "remediation": "The \\(5\\,000\\) is divided too: \\(5\\,000 ÷ 100 = 50\\), so \\(4\\,000 + 50 = 4\\,050\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d20-D",
        "description": "Chose \\(4\\,04\\,900\\) bottles",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(100\\) from the total instead of dividing: \\(4\\,05\\,000 − 100 = 4\\,04\\,900\\).",
        "remediation": "Sharing over \\(100\\) days is \\(4\\,05\\,000 ÷ 100 = 4\\,050\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Which reading matches \\(3\\,05\\,07\\,040\\) in the Indian system?",
    "options": [
      {
        "text": "three crore fifty lakh seventy thousand and forty",
        "correct": false,
        "feedback": "Chose three crore fifty lakh seventy thousand and forty. Read each pair \\(05\\) and \\(07\\) as \\(50\\) and \\(70\\), putting the digit after the zero in the tens, but a leading zero holds the place: \\(05\\) is five and \\(07\\) is seven.",
        "misconceptionId": "G6-PLACEVALUE:d21-A"
      },
      {
        "text": "three crore five lakh seven hundred and forty",
        "correct": false,
        "feedback": "Chose three crore five lakh seven hundred and forty. Dropped the word thousand and read \\(7\\,040\\) as seven hundred and forty, but the group \\(07\\) before it is the thousands: \\(7\\,040\\) is seven thousand and forty.",
        "misconceptionId": "G6-REPEAT:d21-B"
      },
      {
        "text": "three crore five lakh seven thousand and forty",
        "correct": true,
        "feedback": "Correct. Groups from the right are \\(040\\), \\(07\\), \\(05\\) and \\(3\\): three crore, five lakh, seven thousand and forty."
      },
      {
        "text": "thirty five lakh seven thousand and forty",
        "correct": false,
        "feedback": "Chose thirty five lakh seven thousand and forty. Joined \\(3\\) and \\(5\\) into thirty five, ignoring the \\(0\\) between them, but the \\(0\\) in \\(05\\) is the empty ten lakhs place: \\(3\\) crore and \\(5\\) lakh.",
        "misconceptionId": "G6-SYSTEMS:d21-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d21-A",
        "description": "Chose three crore fifty lakh seventy thousand and forty",
        "rootCause": "Place Value Confused (Digit Value) — Read each pair \\(05\\) and \\(07\\) as \\(50\\) and \\(70\\), putting the digit after the zero in the tens, but a leading zero holds the place: \\(05\\) is five and \\(07\\) is seven.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-REPEAT:d21-B",
        "description": "Chose three crore five lakh seven hundred and forty",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the word thousand and read \\(7\\,040\\) as seven hundred and forty, but the group \\(07\\) before it is the thousands: \\(7\\,040\\) is seven thousand and forty.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d21-D",
        "description": "Chose thirty five lakh seven thousand and forty",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Joined \\(3\\) and \\(5\\) into thirty five, ignoring the \\(0\\) between them, but the \\(0\\) in \\(05\\) is the empty ten lakhs place: \\(3\\) crore and \\(5\\) lakh.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "What is the successor of \\(7\\,999\\)?",
    "options": [
      {
        "text": "\\(7\\,990\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,990\\). Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), so the tens stayed \\(9\\). The carry runs through every \\(9\\): \\(7\\,999 + 1 = 8\\,000\\).",
        "misconceptionId": "G6-CARRY:d22-A"
      },
      {
        "text": "\\(8\\,999\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,999\\). Added \\(1\\) to the thousands digit, \\(7 + 1 = 8\\), and left the \\(999\\). \\(7\\,999 + 1 = 8\\,000\\).",
        "misconceptionId": "G6-OTHER:d22-B"
      },
      {
        "text": "\\(7\\,998\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,998\\). Subtracted \\(1\\), which finds the predecessor, not the successor. \\(7\\,999 + 1 = 8\\,000\\).",
        "misconceptionId": "G6-PROPERTY:d22-C"
      },
      {
        "text": "\\(8\\,000\\)",
        "correct": true,
        "feedback": "Correct. Each \\(9\\) plus the carried \\(1\\) makes \\(10\\), so the units, tens and hundreds become \\(0\\), and \\(7 + 1 = 8\\) in the thousands: \\(7\\,999 + 1 = 8\\,000\\)."
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d22-A",
        "description": "Chose \\(7\\,990\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Wrote \\(0\\) for \\(9 + 1\\) in the units and dropped the carried \\(1\\), so the tens stayed \\(9\\).",
        "remediation": "The carry runs through every \\(9\\): \\(7\\,999 + 1 = 8\\,000\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d22-B",
        "description": "Chose \\(8\\,999\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(1\\) to the thousands digit, \\(7 + 1 = 8\\), and left the \\(999\\).",
        "remediation": "\\(7\\,999 + 1 = 8\\,000\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d22-C",
        "description": "Chose \\(7\\,998\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Subtracted \\(1\\), which finds the predecessor, not the successor.",
        "remediation": "\\(7\\,999 + 1 = 8\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Arrange in ascending order: \\(4\\,56\\,120\\); \\(4\\,56\\,210\\); \\(4\\,65\\,120\\); \\(4\\,56\\,102\\).",
    "options": [
      {
        "text": "\\(4\\,56\\,102\\); \\(4\\,56\\,120\\); \\(4\\,56\\,210\\); \\(4\\,65\\,120\\)",
        "correct": true,
        "feedback": "Correct. Three numbers share their first three digits, \\(456\\), so compare the rest: \\(102\\), then \\(120\\), then \\(210\\). \\(4\\,65\\,120\\) has \\(6\\) ten thousands against \\(5\\), so it is last."
      },
      {
        "text": "\\(4\\,65\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,120\\); \\(4\\,56\\,102\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,65\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,120\\); \\(4\\,56\\,102\\). Arranged the numbers from greatest to smallest, which is descending order. Ascending runs from the smallest, \\(4\\,56\\,102\\), up to \\(4\\,65\\,120\\).",
        "misconceptionId": "G6-COMPARE:d23-B"
      },
      {
        "text": "\\(4\\,56\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,102\\); \\(4\\,65\\,120\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,56\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,102\\); \\(4\\,65\\,120\\). Compared only the first three digits and left ties in the order given, so \\(4\\,56\\,102\\) stayed after \\(4\\,56\\,210\\). The remaining digits must also be compared: \\(4\\,56\\,102\\) is the smallest.",
        "misconceptionId": "G6-PARTIAL:d23-C"
      },
      {
        "text": "\\(4\\,56\\,102\\); \\(4\\,56\\,120\\); \\(4\\,65\\,120\\); \\(4\\,56\\,210\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,56\\,102\\); \\(4\\,56\\,120\\); \\(4\\,65\\,120\\); \\(4\\,56\\,210\\). Compared only the last three digits and ignored the lakhs, ten thousands and thousands. \\(4\\,65\\,120\\) has \\(6\\) ten thousands against \\(5\\) in \\(4\\,56\\,210\\), so it is greater and comes after it, not before.",
        "misconceptionId": "G6-SYSTEMS:d23-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d23-B",
        "description": "Chose \\(4\\,65\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,120\\); \\(4\\,56\\,102\\)",
        "rootCause": "Values Not Actually Compared — Arranged the numbers from greatest to smallest, which is descending order.",
        "remediation": "Ascending runs from the smallest, \\(4\\,56\\,102\\), up to \\(4\\,65\\,120\\)."
      },
      {
        "misconceptionId": "G6-PARTIAL:d23-C",
        "description": "Chose \\(4\\,56\\,120\\); \\(4\\,56\\,210\\); \\(4\\,56\\,102\\); \\(4\\,65\\,120\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Compared only the first three digits and left ties in the order given, so \\(4\\,56\\,102\\) stayed after \\(4\\,56\\,210\\).",
        "remediation": "The remaining digits must also be compared: \\(4\\,56\\,102\\) is the smallest."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d23-D",
        "description": "Chose \\(4\\,56\\,102\\); \\(4\\,56\\,120\\); \\(4\\,65\\,120\\); \\(4\\,56\\,210\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Compared only the last three digits and ignored the lakhs, ten thousands and thousands.",
        "remediation": "\\(4\\,65\\,120\\) has \\(6\\) ten thousands against \\(5\\) in \\(4\\,56\\,210\\), so it is greater and comes after it, not before."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "How many metres are in \\(12\\,500\\) km?",
    "options": [
      {
        "text": "\\(12\\,50\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(12\\,50\\,000\\) metres. Multiplied \\(12\\,500\\) by \\(100\\), treating a kilometre as \\(100\\) metres: \\(12\\,500 × 100 = 12\\,50\\,000\\); a kilometre is \\(1\\,000\\) metres, so \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "misconceptionId": "G6-OTHER:d24-A"
      },
      {
        "text": "\\(1\\,25\\,00\\,000\\) metres",
        "correct": true,
        "feedback": "Correct. A kilometre is \\(1\\,000\\) metres, so \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\) metres."
      },
      {
        "text": "\\(1\\,25\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(1\\,25\\,000\\) metres. Multiplied \\(12\\,500\\) by \\(10\\), adding one zero for a kilometre instead of three: \\(12\\,500 × 10 = 1\\,25\\,000\\); \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d24-C"
      },
      {
        "text": "\\(13\\,500\\) metres",
        "correct": false,
        "feedback": "Chose \\(13\\,500\\) metres. Added \\(1\\,000\\) to \\(12\\,500\\) instead of multiplying by \\(1\\,000\\): \\(12\\,500 + 1\\,000 = 13\\,500\\); \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "misconceptionId": "G6-OPSWAP:d24-D"
      }
    ],
    "backward": "Converting between metric units, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d24-A",
        "description": "Chose \\(12\\,50\\,000\\) metres",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(12\\,500\\) by \\(100\\), treating a kilometre as \\(100\\) metres: \\(12\\,500 × 100 = 12\\,50\\,000\\); a kilometre is \\(1\\,000\\) metres, so \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-POW10:d24-C",
        "description": "Chose \\(1\\,25\\,000\\) metres",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(12\\,500\\) by \\(10\\), adding one zero for a kilometre instead of three: \\(12\\,500 × 10 = 1\\,25\\,000\\); \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-D",
        "description": "Chose \\(13\\,500\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\,000\\) to \\(12\\,500\\) instead of multiplying by \\(1\\,000\\): \\(12\\,500 + 1\\,000 = 13\\,500\\); \\(12\\,500 × 1\\,000 = 1\\,25\\,00\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "question": "What is the \\(8\\) in the lakhs place of \\(8\\,08\\,08\\,080\\) worth?",
    "options": [
      {
        "text": "\\(8\\,00\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,00\\,00\\,000\\). Took the \\(8\\) at the front of the numeral, which stands in the crores place, instead of the one in the lakhs place. The \\(8\\) in the lakhs place is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r1-A"
      },
      {
        "text": "\\(8\\,08\\,080\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,08\\,080\\). Gave the number made by the \\(8\\) and every digit to its right, rather than the worth of the \\(8\\) alone. Only the \\(8\\) counts here: \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-WRONGQ:r1-B"
      },
      {
        "text": "\\(80\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(80\\,000\\). Counted five places from the right instead of six and valued the \\(8\\) as \\(8 × 10\\,000 = 80\\,000\\). The lakhs place is 6th from the right, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-COUNT:r1-C"
      },
      {
        "text": "\\(8\\,00\\,000\\)",
        "correct": true,
        "feedback": "Correct. The lakhs place is 6th from the right, so the \\(8\\) there is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the worth of a digit at a named place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r1-A",
        "description": "Chose \\(8\\,00\\,00\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took the \\(8\\) at the front of the numeral, which stands in the crores place, instead of the one in the lakhs place.",
        "remediation": "The \\(8\\) in the lakhs place is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:r1-B",
        "description": "Chose \\(8\\,08\\,080\\)",
        "rootCause": "Wrong Value Reported — Gave the number made by the \\(8\\) and every digit to its right, rather than the worth of the \\(8\\) alone.",
        "remediation": "Only the \\(8\\) counts here: \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-COUNT:r1-C",
        "description": "Chose \\(80\\,000\\)",
        "rootCause": "Counting Off-By-One — Counted five places from the right instead of six and valued the \\(8\\) as \\(8 × 10\\,000 = 80\\,000\\).",
        "remediation": "The lakhs place is 6th from the right, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(5\\,07\\,000\\) pages go into \\(100\\) equal books. How many pages in each?",
    "options": [
      {
        "text": "\\(5\\,700\\) pages",
        "correct": false,
        "feedback": "Chose \\(5\\,700\\) pages. Crossed out two zeros wherever they stood, the one between the \\(5\\) and the \\(7\\) and one at the end: that leaves \\(5\\,700\\), but \\(5\\,07\\,000 ÷ 100 = 5\\,070\\).",
        "misconceptionId": "G6-POW10:r2-A"
      },
      {
        "text": "\\(5\\,070\\) pages",
        "correct": true,
        "feedback": "Correct. Take two zeros off the end: \\(5\\,07\\,000 ÷ 100 = 5\\,070\\)."
      },
      {
        "text": "\\(507\\) pages",
        "correct": false,
        "feedback": "Chose \\(507\\) pages. Counted the three digits of \\(100\\) and struck off that many zeros, so \\(5\\,07\\,000 ÷ 1\\,000 = 507\\). Only the two zeros of \\(100\\) count: \\(5\\,07\\,000 ÷ 100 = 5\\,070\\).",
        "misconceptionId": "G6-POW10:r2-C"
      },
      {
        "text": "\\(5\\,07\\,00\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(5\\,07\\,00\\,000\\) pages. Multiplied the total by \\(100\\) as if the books were being joined, not shared: \\(5\\,07\\,000 × 100 = 5\\,07\\,00\\,000\\). Sharing means dividing: \\(5\\,07\\,000 ÷ 100 = 5\\,070\\).",
        "misconceptionId": "G6-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing a count by \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:r2-A",
        "description": "Chose \\(5\\,700\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Crossed out two zeros wherever they stood, the one between the \\(5\\) and the \\(7\\) and one at the end: that leaves \\(5\\,700\\), but \\(5\\,07\\,000 ÷ 100 = 5\\,070\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-POW10:r2-C",
        "description": "Chose \\(507\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Counted the three digits of \\(100\\) and struck off that many zeros, so \\(5\\,07\\,000 ÷ 1\\,000 = 507\\).",
        "remediation": "Only the two zeros of \\(100\\) count: \\(5\\,07\\,000 ÷ 100 = 5\\,070\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r2-D",
        "description": "Chose \\(5\\,07\\,00\\,000\\) pages",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied the total by \\(100\\) as if the books were being joined, not shared: \\(5\\,07\\,000 × 100 = 5\\,07\\,00\\,000\\).",
        "remediation": "Sharing means dividing: \\(5\\,07\\,000 ÷ 100 = 5\\,070\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A state has \\(2\\,00\\,65\\,300\\) people. How is that read?",
    "options": [
      {
        "text": "two crore sixty five thousand three hundred",
        "correct": true,
        "feedback": "Correct. Groups from the right are \\(300\\), \\(65\\), \\(00\\) and \\(2\\): three hundred, sixty five thousand, no lakh, two crore."
      },
      {
        "text": "two crore sixty five thousand and three",
        "correct": false,
        "feedback": "Chose two crore sixty five thousand and three. Read the last group \\(300\\) as \\(3\\), dropping its two zeros, so the hundreds were lost: \\(300\\) is three hundred.",
        "misconceptionId": "G6-POW10:r3-B"
      },
      {
        "text": "two million sixty five thousand three hundred",
        "correct": false,
        "feedback": "Chose two million sixty five thousand three hundred. Read the crore as a million: used the name million for the \\(2\\) at the left, but \\(2\\,00\\,65\\,300\\) is in crores, \\(10\\) million each, so two crore is twenty million.",
        "misconceptionId": "G6-SYSTEMS:r3-C"
      },
      {
        "text": "two crore sixty five lakh three hundred",
        "correct": false,
        "feedback": "Chose two crore sixty five lakh three hundred. Named the group \\(65\\) as lakh because lakh comes after crore, skipping the empty \\(00\\) lakh group: \\(65\\) sits in the thousands group.",
        "misconceptionId": "G6-SYSTEMS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a numeral with empty groups in words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:r3-B",
        "description": "Chose two crore sixty five thousand and three",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Read the last group \\(300\\) as \\(3\\), dropping its two zeros, so the hundreds were lost: \\(300\\) is three hundred.",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r3-C",
        "description": "Chose two million sixty five thousand three hundred",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read the crore as a million: used the name million for the \\(2\\) at the left, but \\(2\\,00\\,65\\,300\\) is in crores, \\(10\\) million each, so two crore is twenty million.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r3-D",
        "description": "Chose two crore sixty five lakh three hundred",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Named the group \\(65\\) as lakh because lakh comes after crore, skipping the empty \\(00\\) lakh group: \\(65\\) sits in the thousands group.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which ledger page follows page \\(4\\,999\\)?",
    "options": [
      {
        "text": "page \\(4\\,900\\)",
        "correct": false,
        "feedback": "Chose page \\(4\\,900\\). Carried through the units and tens, writing \\(0\\) each time, then stopped before the hundreds \\(9\\). The carry continues: \\(9 + 1 = 10\\) in the hundreds, and \\(4 + 1 = 5\\) in the thousands, so \\(4\\,999 + 1 = 5\\,000\\).",
        "misconceptionId": "G6-CARRY:r4-A"
      },
      {
        "text": "page \\(5\\,001\\)",
        "correct": false,
        "feedback": "Chose page \\(5\\,001\\). Added \\(1\\) twice, \\(4\\,999 + 1 = 5\\,000\\) and then \\(5\\,000 + 1 = 5\\,001\\), which is one page too far. The page that follows is \\(5\\,000\\).",
        "misconceptionId": "G6-DOUBLE:r4-B"
      },
      {
        "text": "page \\(5\\,000\\)",
        "correct": true,
        "feedback": "Correct. The 9s in the units, tens and hundreds each reach \\(10\\) and carry, and \\(4 + 1 = 5\\): \\(4\\,999 + 1 = 5\\,000\\)."
      },
      {
        "text": "page \\(4\\,998\\)",
        "correct": false,
        "feedback": "Chose page \\(4\\,998\\). Subtracted \\(1\\), which gives the page before, not the page after. \\(4\\,999 + 1 = 5\\,000\\).",
        "misconceptionId": "G6-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the successor of a four-digit number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:r4-A",
        "description": "Chose page \\(4\\,900\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried through the units and tens, writing \\(0\\) each time, then stopped before the hundreds \\(9\\).",
        "remediation": "The carry continues: \\(9 + 1 = 10\\) in the hundreds, and \\(4 + 1 = 5\\) in the thousands, so \\(4\\,999 + 1 = 5\\,000\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:r4-B",
        "description": "Chose page \\(5\\,001\\)",
        "rootCause": "Number Counted Twice or Left Out — Added \\(1\\) twice, \\(4\\,999 + 1 = 5\\,000\\) and then \\(5\\,000 + 1 = 5\\,001\\), which is one page too far.",
        "remediation": "The page that follows is \\(5\\,000\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r4-D",
        "description": "Chose page \\(4\\,998\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(1\\), which gives the page before, not the page after.",
        "remediation": "\\(4\\,999 + 1 = 5\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which list is in ascending order?",
    "options": [
      {
        "text": "\\(3\\,36\\,457\\); \\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,36\\,457\\); \\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\). Listed the numbers from greatest to smallest, which is descending order. Ascending starts with the smallest, \\(3\\,36\\,092\\).",
        "misconceptionId": "G6-COMPARE:r5-A"
      },
      {
        "text": "\\(3\\,36\\,092\\); \\(3\\,36\\,145\\); \\(3\\,36\\,310\\); \\(3\\,36\\,457\\)",
        "correct": true,
        "feedback": "Correct. All share their first three digits, \\(336\\), so compare the rest: \\(092\\), \\(145\\), \\(310\\), \\(457\\)."
      },
      {
        "text": "\\(3\\,36\\,310\\); \\(3\\,36\\,092\\); \\(3\\,36\\,145\\); \\(3\\,36\\,457\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,36\\,310\\); \\(3\\,36\\,092\\); \\(3\\,36\\,145\\); \\(3\\,36\\,457\\). Ordered the numbers by their ones digits, \\(0\\), \\(2\\), \\(5\\), \\(7\\), and ignored the other places. The ones place is the smallest place: \\(3\\,36\\,092\\) has \\(0\\) hundreds against \\(3\\) in \\(3\\,36\\,310\\), so it comes first.",
        "misconceptionId": "G6-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\); \\(3\\,36\\,457\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\); \\(3\\,36\\,457\\). Added the digits of each number and ordered the totals \\(16\\), \\(22\\), \\(23\\), \\(28\\). Order comes from place, not digit total: \\(3\\,36\\,092\\) has \\(0\\) hundreds against \\(3\\) in \\(3\\,36\\,310\\), so it is smaller.",
        "misconceptionId": "G6-COMPARE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering four numbers in ascending order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r5-A",
        "description": "Chose \\(3\\,36\\,457\\); \\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\)",
        "rootCause": "Values Not Actually Compared — Listed the numbers from greatest to smallest, which is descending order.",
        "remediation": "Ascending starts with the smallest, \\(3\\,36\\,092\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-C",
        "description": "Chose \\(3\\,36\\,310\\); \\(3\\,36\\,092\\); \\(3\\,36\\,145\\); \\(3\\,36\\,457\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered the numbers by their ones digits, \\(0\\), \\(2\\), \\(5\\), \\(7\\), and ignored the other places.",
        "remediation": "The ones place is the smallest place: \\(3\\,36\\,092\\) has \\(0\\) hundreds against \\(3\\) in \\(3\\,36\\,310\\), so it comes first."
      },
      {
        "misconceptionId": "G6-COMPARE:r5-D",
        "description": "Chose \\(3\\,36\\,310\\); \\(3\\,36\\,145\\); \\(3\\,36\\,092\\); \\(3\\,36\\,457\\)",
        "rootCause": "Values Not Actually Compared — Added the digits of each number and ordered the totals \\(16\\), \\(22\\), \\(23\\), \\(28\\).",
        "remediation": "Order comes from place, not digit total: \\(3\\,36\\,092\\) has \\(0\\) hundreds against \\(3\\) in \\(3\\,36\\,310\\), so it is smaller."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "How many litres are in \\(7\\,000\\) kilolitres?",
    "options": [
      {
        "text": "\\(7\\) litres",
        "correct": false,
        "feedback": "Chose \\(7\\) litres. Divided \\(7\\,000\\) by \\(1\\,000\\), running the conversion the wrong way: \\(7\\,000 ÷ 1\\,000 = 7\\); a kilolitre is the larger unit, so the litres are more, \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "misconceptionId": "G6-UNITS:r6-A"
      },
      {
        "text": "\\(7\\,000\\) litres",
        "correct": false,
        "feedback": "Chose \\(7\\,000\\) litres. Left \\(7\\,000\\) as it was, treating kilolitres and litres as the same unit and skipping the conversion step; a kilolitre is \\(1\\,000\\) litres, so \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "misconceptionId": "G6-STEPCOUNT:r6-B"
      },
      {
        "text": "\\(700\\) litres",
        "correct": false,
        "feedback": "Chose \\(700\\) litres. Divided \\(7\\,000\\) by \\(10\\), taking the kilo in kilolitre to mean ten and shrinking the count: \\(7\\,000 ÷ 10 = 700\\); the kilo means \\(1\\,000\\) and the count grows, \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "misconceptionId": "G6-UNITS:r6-C"
      },
      {
        "text": "\\(70\\,00\\,000\\) litres",
        "correct": true,
        "feedback": "Correct. A kilolitre is \\(1\\,000\\) litres, so \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning kilometres into metres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITS:r6-A",
        "description": "Chose \\(7\\) litres",
        "rootCause": "Unit Conversion Error — Divided \\(7\\,000\\) by \\(1\\,000\\), running the conversion the wrong way: \\(7\\,000 ÷ 1\\,000 = 7\\); a kilolitre is the larger unit, so the litres are more, \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r6-B",
        "description": "Chose \\(7\\,000\\) litres",
        "rootCause": "Counting Pattern Step Misapplied — Left \\(7\\,000\\) as it was, treating kilolitres and litres as the same unit and skipping the conversion step; a kilolitre is \\(1\\,000\\) litres, so \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-UNITS:r6-C",
        "description": "Chose \\(700\\) litres",
        "rootCause": "Unit Conversion Error — Divided \\(7\\,000\\) by \\(10\\), taking the kilo in kilolitre to mean ten and shrinking the count: \\(7\\,000 ÷ 10 = 700\\); the kilo means \\(1\\,000\\) and the count grows, \\(7\\,000 × 1\\,000 = 70\\,00\\,000\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "\\(2\\,06\\,43\\,751\\) seats: which digit is in the ten thousands place?",
    "options": [
      {
        "text": "the digit \\(3\\), in the ten thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(3\\), in the ten thousands place. Counted five digits from the left-hand end, \\(2\\), \\(0\\), \\(6\\), \\(4\\), \\(3\\), instead of five places from the right, and took the \\(3\\), which stands in the thousands place. From the right, the fifth place is ten thousands, which holds the \\(4\\).",
        "misconceptionId": "G6-PLACEVALUE:r7-A"
      },
      {
        "text": "the digit \\(0\\), in the ten thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(0\\), in the ten thousands place. Swapped the names ten thousands and ten lakhs, which sit two places apart, and took the \\(0\\) in the ten lakhs place. The ten thousands place is the 5th from the right and holds the \\(4\\).",
        "misconceptionId": "G6-SYSTEMS:r7-B"
      },
      {
        "text": "the digit \\(4\\), in the ten thousands place",
        "correct": true,
        "feedback": "Correct. From the right: ones \\(1\\), tens \\(5\\), hundreds \\(7\\), thousands \\(3\\), ten thousands \\(4\\), so the digit is \\(4\\)."
      },
      {
        "text": "the digit \\(7\\), in the ten thousands place",
        "correct": false,
        "feedback": "Chose the digit \\(7\\), in the ten thousands place. Stopped counting at three places from the right instead of five, which reaches the hundreds place and the \\(7\\). Two places further left, the ten thousands place holds the \\(4\\).",
        "misconceptionId": "G6-PLACEVALUE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the digit at a named place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:r7-A",
        "description": "Chose the digit \\(3\\), in the ten thousands place",
        "rootCause": "Place Value Confused (Digit Value) — Counted five digits from the left-hand end, \\(2\\), \\(0\\), \\(6\\), \\(4\\), \\(3\\), instead of five places from the right, and took the \\(3\\), which stands in the thousands place.",
        "remediation": "From the right, the fifth place is ten thousands, which holds the \\(4\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r7-B",
        "description": "Chose the digit \\(0\\), in the ten thousands place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Swapped the names ten thousands and ten lakhs, which sit two places apart, and took the \\(0\\) in the ten lakhs place.",
        "remediation": "The ten thousands place is the 5th from the right and holds the \\(4\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:r7-D",
        "description": "Chose the digit \\(7\\), in the ten thousands place",
        "rootCause": "Place Value Confused (Digit Value) — Stopped counting at three places from the right instead of five, which reaches the hundreds place and the \\(7\\).",
        "remediation": "Two places further left, the ten thousands place holds the \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(908\\) bulbs in a pack. How many bulbs in \\(1\\,000\\) packs?",
    "options": [
      {
        "text": "\\(9\\,08\\,000\\) bulbs",
        "correct": true,
        "feedback": "Correct. Three zeros for \\(1\\,000\\): \\(908 × 1\\,000 = 9\\,08\\,000\\)."
      },
      {
        "text": "\\(90\\,800\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(90\\,800\\) bulbs. Wrote two zeros after \\(908\\), as for × \\(100\\): \\(908 × 100 = 90\\,800\\). A thousand packs needs three zeros: \\(908 × 1\\,000 = 9\\,08\\,000\\).",
        "misconceptionId": "G6-POW10:r8-B"
      },
      {
        "text": "\\(9\\,080\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(9\\,080\\) bulbs. Wrote a single zero after \\(908\\), as for × \\(10\\): \\(908 × 10 = 9\\,080\\). A thousand packs needs three zeros: \\(908 × 1\\,000 = 9\\,08\\,000\\).",
        "misconceptionId": "G6-ZERO:r8-C"
      },
      {
        "text": "\\(9\\,00\\,008\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(9\\,00\\,008\\) bulbs. Multiplied only the \\(900\\) by \\(1\\,000\\) and left the \\(8\\) alone: \\(900 × 1\\,000 = 9\\,00\\,000\\), then \\(9\\,00\\,000 + 8 = 9\\,00\\,008\\). The \\(8\\) is multiplied too: \\(908 × 1\\,000 = 9\\,08\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a count by \\(1\\,000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:r8-B",
        "description": "Chose \\(90\\,800\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote two zeros after \\(908\\), as for × \\(100\\): \\(908 × 100 = 90\\,800\\).",
        "remediation": "A thousand packs needs three zeros: \\(908 × 1\\,000 = 9\\,08\\,000\\)."
      },
      {
        "misconceptionId": "G6-ZERO:r8-C",
        "description": "Chose \\(9\\,080\\) bulbs",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote a single zero after \\(908\\), as for × \\(10\\): \\(908 × 10 = 9\\,080\\).",
        "remediation": "A thousand packs needs three zeros: \\(908 × 1\\,000 = 9\\,08\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r8-D",
        "description": "Chose \\(9\\,00\\,008\\) bulbs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(900\\) by \\(1\\,000\\) and left the \\(8\\) alone: \\(900 × 1\\,000 = 9\\,00\\,000\\), then \\(9\\,00\\,000 + 8 = 9\\,00\\,008\\).",
        "remediation": "The \\(8\\) is multiplied too: \\(908 × 1\\,000 = 9\\,08\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A district has \\(6\\,25\\,00\\,000\\) people. How many lakhs is that?",
    "options": [
      {
        "text": "\\(600\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(600\\) lakhs. Counted only the crores in lakhs, \\(6 × 100 = 600\\), and left out the \\(25\\) lakh that sit beside them.",
        "misconceptionId": "G6-SYSTEMS:r9-A"
      },
      {
        "text": "\\(6\\,250\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(6\\,250\\) lakhs. Counted tens of thousands instead of lakhs: \\(6\\,25\\,00\\,000 ÷ 10\\,000 = 6\\,250\\), but a lakh is \\(1\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r9-B"
      },
      {
        "text": "\\(625\\) lakhs",
        "correct": true,
        "feedback": "Correct. One crore is \\(100\\) lakh, so \\(6\\) crore is \\(600\\) lakh, plus \\(25\\) lakh: \\(625\\) lakhs."
      },
      {
        "text": "\\(25\\) lakhs",
        "correct": false,
        "feedback": "Chose \\(25\\) lakhs. Took the digits after the crore comma, \\(25\\), as the lakhs and ignored the crores, but the \\(6\\) crore is \\(600\\) lakhs more.",
        "misconceptionId": "G6-SYSTEMS:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the lakhs in a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r9-A",
        "description": "Chose \\(600\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted only the crores in lakhs, \\(6 × 100 = 600\\), and left out the \\(25\\) lakh that sit beside them.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-B",
        "description": "Chose \\(6\\,250\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted tens of thousands instead of lakhs: \\(6\\,25\\,00\\,000 ÷ 10\\,000 = 6\\,250\\), but a lakh is \\(1\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-D",
        "description": "Chose \\(25\\) lakhs",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Took the digits after the crore comma, \\(25\\), as the lakhs and ignored the crores, but the \\(6\\) crore is \\(600\\) lakhs more.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which mark on a tape lies right of \\(6\\,180\\)?",
    "options": [
      {
        "text": "\\(5\\,990\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,990\\). Added the digits of each number, \\(5 + 9 + 9 + 0 = 23\\) against \\(6 + 1 + 8 + 0 = 15\\), and took the larger total. Size is decided by place from the left: \\(5\\,990\\) has \\(5\\) thousands against \\(6\\) thousands, so it is less and lies left.",
        "misconceptionId": "G6-COMPARE:r10-A"
      },
      {
        "text": "\\(6\\,181\\)",
        "correct": true,
        "feedback": "Correct. Numbers further right are greater. \\(6\\,181\\) matches \\(6\\,180\\) in thousands, hundreds and tens, and its units \\(1\\) beat \\(0\\)."
      },
      {
        "text": "\\(5\\,180\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,180\\). Moved \\(1\\,000\\) to the left, \\(6\\,180 − 1\\,000 = 5\\,180\\), taking left for right. Numbers on the right are greater, and \\(5\\,180\\) is \\(1\\,000\\) less than \\(6\\,180\\), so it lies left.",
        "misconceptionId": "G6-OTHER:r10-C"
      },
      {
        "text": "\\(6\\,170\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,170\\). Moved \\(10\\) to the left, \\(6\\,180 − 10 = 6\\,170\\), taking left for right. \\(6\\,170\\) is less than \\(6\\,180\\), so it lies left; the number just to the right is \\(6\\,181\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number to the right on a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r10-A",
        "description": "Chose \\(5\\,990\\)",
        "rootCause": "Values Not Actually Compared — Added the digits of each number, \\(5 + 9 + 9 + 0 = 23\\) against \\(6 + 1 + 8 + 0 = 15\\), and took the larger total.",
        "remediation": "Size is decided by place from the left: \\(5\\,990\\) has \\(5\\) thousands against \\(6\\) thousands, so it is less and lies left."
      },
      {
        "misconceptionId": "G6-OTHER:r10-C",
        "description": "Chose \\(5\\,180\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Moved \\(1\\,000\\) to the left, \\(6\\,180 − 1\\,000 = 5\\,180\\), taking left for right.",
        "remediation": "Numbers on the right are greater, and \\(5\\,180\\) is \\(1\\,000\\) less than \\(6\\,180\\), so it lies left."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(6\\,170\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Moved \\(10\\) to the left, \\(6\\,180 − 10 = 6\\,170\\), taking left for right.",
        "remediation": "\\(6\\,170\\) is less than \\(6\\,180\\), so it lies left; the number just to the right is \\(6\\,181\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(30\\,500 &lt; 29\\,800\\)",
        "correct": false,
        "feedback": "Chose \\(30\\,500 &lt; 29\\,800\\). Added the digits of each number, \\(8\\) against \\(19\\), and took the smaller total as the smaller number. Place decides size: \\(30\\,500\\) has \\(3\\) ten thousands against \\(2\\), so it is greater.",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "\\(52\\,380 &lt; 48\\,720\\)",
        "correct": false,
        "feedback": "Chose \\(52\\,380 &lt; 48\\,720\\). Skipped the leading digits and compared the hundreds digits, \\(3\\) against \\(7\\). The ten thousands decide first: \\(52\\,380\\) has \\(5\\) ten thousands against \\(4\\), so it is greater.",
        "misconceptionId": "G6-ORDER:r11-B"
      },
      {
        "text": "\\(61\\,205 &lt; 59\\,340\\)",
        "correct": false,
        "feedback": "Chose \\(61\\,205 &lt; 59\\,340\\). Compared only the last two digits as numbers, \\(05\\) against \\(40\\), and took \\(05\\) as smaller. The ten thousands decide first: \\(61\\,205\\) has \\(6\\) ten thousands against \\(5\\), so it is greater.",
        "misconceptionId": "G6-DIVTEST:r11-C"
      },
      {
        "text": "\\(47\\,308 &lt; 47\\,380\\)",
        "correct": true,
        "feedback": "Correct. \\(47\\,308\\) and \\(47\\,380\\) match until the tens: \\(0\\) tens is fewer than \\(8\\) tens, so \\(47\\,308\\) is less."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the true greater-than or less-than statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose \\(30\\,500 &lt; 29\\,800\\)",
        "rootCause": "Values Not Actually Compared — Added the digits of each number, \\(8\\) against \\(19\\), and took the smaller total as the smaller number.",
        "remediation": "Place decides size: \\(30\\,500\\) has \\(3\\) ten thousands against \\(2\\), so it is greater."
      },
      {
        "misconceptionId": "G6-ORDER:r11-B",
        "description": "Chose \\(52\\,380 &lt; 48\\,720\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Skipped the leading digits and compared the hundreds digits, \\(3\\) against \\(7\\).",
        "remediation": "The ten thousands decide first: \\(52\\,380\\) has \\(5\\) ten thousands against \\(4\\), so it is greater."
      },
      {
        "misconceptionId": "G6-DIVTEST:r11-C",
        "description": "Chose \\(61\\,205 &lt; 59\\,340\\)",
        "rootCause": "Divisibility Test Misapplied — Compared only the last two digits as numbers, \\(05\\) against \\(40\\), and took \\(05\\) as smaller.",
        "remediation": "The ten thousands decide first: \\(61\\,205\\) has \\(6\\) ten thousands against \\(5\\), so it is greater."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Made: \\(5\\,60\\,000\\) bicycles this year; \\(4\\,85\\,000\\) last year. How many more?",
    "options": [
      {
        "text": "\\(75\\,000\\) bicycles",
        "correct": true,
        "feedback": "Correct. \\(5\\,60\\,000 − 4\\,85\\,000 = 75\\,000\\) bicycles."
      },
      {
        "text": "\\(15\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(15\\,000\\) bicycles. Counted up from \\(4\\,85\\,000\\) only to \\(5\\,00\\,000\\) and stopped there, finding the first gap, \\(5\\,00\\,000 − 4\\,85\\,000 = 15\\,000\\); the full gap adds \\(60\\,000\\) more, \\(15\\,000 + 60\\,000 = 75\\,000\\).",
        "misconceptionId": "G6-RULE:r12-B"
      },
      {
        "text": "\\(1\\,25\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(1\\,25\\,000\\) bicycles. Subtracted the smaller digit from the larger in every column instead of borrowing: \\(5 − 4 = 1\\), \\(8 − 6 = 2\\) and \\(5 − 0 = 5\\) give \\(1\\,25\\,000\\); the right working is \\(5\\,60\\,000 − 4\\,85\\,000 = 75\\,000\\).",
        "misconceptionId": "G6-BORROW:r12-C"
      },
      {
        "text": "\\(85\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose \\(85\\,000\\) bicycles. Borrowed from the \\(6\\) in the ten thousands place but kept using \\(6\\) there, so the ten thousands step gave an extra \\(10\\,000\\); \\(5\\,60\\,000 − 4\\,85\\,000 = 75\\,000\\).",
        "misconceptionId": "G6-BORROW:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a winning margin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r12-B",
        "description": "Chose \\(15\\,000\\) bicycles",
        "rootCause": "Sequence Rule Misread — Counted up from \\(4\\,85\\,000\\) only to \\(5\\,00\\,000\\) and stopped there, finding the first gap, \\(5\\,00\\,000 − 4\\,85\\,000 = 15\\,000\\); the full gap adds \\(60\\,000\\) more, \\(15\\,000 + 60\\,000 = 75\\,000\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-BORROW:r12-C",
        "description": "Chose \\(1\\,25\\,000\\) bicycles",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in every column instead of borrowing: \\(5 − 4 = 1\\), \\(8 − 6 = 2\\) and \\(5 − 0 = 5\\) give \\(1\\,25\\,000\\); the right working is \\(5\\,60\\,000 − 4\\,85\\,000 = 75\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-BORROW:r12-D",
        "description": "Chose \\(85\\,000\\) bicycles",
        "rootCause": "Borrowing Error in Subtraction — Borrowed from the \\(6\\) in the ten thousands place but kept using \\(6\\) there, so the ten thousands step gave an extra \\(10\\,000\\); \\(5\\,60\\,000 − 4\\,85\\,000 = 75\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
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
  title: "Large Numbers — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Place value and expanded form, the Indian and international systems, comparing, ordering and rounding, powers of ten, whole numbers and their properties, and large numbers in daily life — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: place value and expanded form, reading and writing large numbers in the Indian and the international systems, comparing and ordering and rounding, multiplying and dividing by powers of ten, the properties of whole numbers, and large numbers in daily life. Write your working on paper before you choose. Some questions use the Indian system of numeration and some use the international system; numerals are printed as written, so check the commas to see which one each uses.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
