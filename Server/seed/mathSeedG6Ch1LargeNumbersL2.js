// Large Numbers — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-large-numbers-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch1LargeNumbersL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-1-large-numbers";
const CHAPTER_NAME = "Large Numbers";
const LEVEL = 2;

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
    "question": "In \\(3\\,25\\,914\\), which place holds the \\(5\\)?",
    "options": [
      {
        "text": "the hundreds place",
        "correct": false,
        "feedback": "Chose the hundreds place. Counted from the left, taking \\(3\\), \\(2\\), \\(5\\) as ones, tens, hundreds, so the \\(5\\) landed on hundreds. Counting from the right, the \\(5\\) is the 4th digit, in the thousands place.",
        "misconceptionId": "G6-COUNT:w1-A"
      },
      {
        "text": "the ones place",
        "correct": false,
        "feedback": "Chose the ones place. Read the \\(5\\) as \\(5\\) ones, ignoring the place it stands in. Counting from the right: ones \\(4\\), tens \\(1\\), hundreds \\(9\\), thousands \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "the thousands place",
        "correct": true,
        "feedback": "Correct. Counting from the right: ones \\(4\\), tens \\(1\\), hundreds \\(9\\), thousands \\(5\\), so the \\(5\\) is in the thousands place."
      },
      {
        "text": "the ten thousands place",
        "correct": false,
        "feedback": "Chose the ten thousands place. Counted one place too far left and gave the \\(5\\) the place of the \\(2\\). The \\(5\\) is the 4th digit from the right, so it is in the thousands place.",
        "misconceptionId": "G6-PLACEVALUE:w1-D"
      }
    ],
    "retryHint": "Write the digits in a row and label the places from ones, going left, until you reach the \\(5\\).",
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w1-A",
        "description": "Chose the hundreds place",
        "rootCause": "Counting Off-By-One — Counted from the left, taking \\(3\\), \\(2\\), \\(5\\) as ones, tens, hundreds, so the \\(5\\) landed on hundreds.",
        "remediation": "Counting from the right, the \\(5\\) is the 4th digit, in the thousands place."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose the ones place",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(5\\) as \\(5\\) ones, ignoring the place it stands in.",
        "remediation": "Counting from the right: ones \\(4\\), tens \\(1\\), hundreds \\(9\\), thousands \\(5\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:w1-D",
        "description": "Chose the ten thousands place",
        "rootCause": "Place Value Confused (Digit Value) — Counted one place too far left and gave the \\(5\\) the place of the \\(2\\).",
        "remediation": "The \\(5\\) is the 4th digit from the right, so it is in the thousands place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "What is \\(100\\) times as many as \\(3\\,164\\) packets?",
    "options": [
      {
        "text": "\\(3\\,16\\,400\\) packets",
        "correct": true,
        "feedback": "Correct. Hundred times means × \\(100\\): \\(3\\,164 × 100 = 3\\,16\\,400\\)."
      },
      {
        "text": "\\(3\\,264\\) packets",
        "correct": false,
        "feedback": "Chose \\(3\\,264\\) packets. Added \\(100\\) to \\(3\\,164\\) instead of multiplying: \\(3\\,164 + 100 = 3\\,264\\). Hundred times as many is \\(3\\,164 × 100 = 3\\,16\\,400\\).",
        "misconceptionId": "G6-OPSWAP:w2-B"
      },
      {
        "text": "\\(3\\,10\\,064\\) packets",
        "correct": false,
        "feedback": "Chose \\(3\\,10\\,064\\) packets. Multiplied only the \\(3\\,100\\) by \\(100\\) and left the \\(64\\) alone: \\(3\\,100 × 100 = 3\\,10\\,000\\), then \\(3\\,10\\,000 + 64 = 3\\,10\\,064\\). The \\(64\\) is multiplied too: \\(3\\,164 × 100 = 3\\,16\\,400\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(31\\,640\\) packets",
        "correct": false,
        "feedback": "Chose \\(31\\,640\\) packets. Multiplied by \\(10\\) instead of \\(100\\), writing one zero: \\(3\\,164 × 10 = 31\\,640\\). Hundred times needs two zeros: \\(3\\,164 × 100 = 3\\,16\\,400\\).",
        "misconceptionId": "G6-POW10:w2-D"
      }
    ],
    "retryHint": "Write \\(3\\,164\\) in a place-value chart and ask what \\(100\\) times each digit would be worth, then put the pieces together.",
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w2-B",
        "description": "Chose \\(3\\,264\\) packets",
        "rootCause": "Wrong Operation Substituted — Added \\(100\\) to \\(3\\,164\\) instead of multiplying: \\(3\\,164 + 100 = 3\\,264\\).",
        "remediation": "Hundred times as many is \\(3\\,164 × 100 = 3\\,16\\,400\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose \\(3\\,10\\,064\\) packets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(3\\,100\\) by \\(100\\) and left the \\(64\\) alone: \\(3\\,100 × 100 = 3\\,10\\,000\\), then \\(3\\,10\\,000 + 64 = 3\\,10\\,064\\).",
        "remediation": "The \\(64\\) is multiplied too: \\(3\\,164 × 100 = 3\\,16\\,400\\)."
      },
      {
        "misconceptionId": "G6-POW10:w2-D",
        "description": "Chose \\(31\\,640\\) packets",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied by \\(10\\) instead of \\(100\\), writing one zero: \\(3\\,164 × 10 = 31\\,640\\).",
        "remediation": "Hundred times needs two zeros: \\(3\\,164 × 100 = 3\\,16\\,400\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "\\(4\\,08\\,000\\) is read four lakh ___. Which fills the blank?",
    "options": [
      {
        "text": "eighty thousand",
        "correct": false,
        "feedback": "Chose eighty thousand. Read \\(08\\) as \\(80\\), putting the \\(8\\) in the tens of thousands, but the \\(0\\) before the \\(8\\) holds the ten thousands place: \\(08\\) is eight.",
        "misconceptionId": "G6-PLACEVALUE:w3-A"
      },
      {
        "text": "eight hundred",
        "correct": false,
        "feedback": "Chose eight hundred. Dropped the word thousand and named the \\(8\\) as hundreds, but the group \\(08\\) sits before the last three digits \\(000\\), so it counts thousands.",
        "misconceptionId": "G6-REPEAT:w3-B"
      },
      {
        "text": "eight lakh",
        "correct": false,
        "feedback": "Chose eight lakh. Repeated the word lakh from the first group, but the lakh group is the \\(4\\): the next group, \\(08\\), is thousands.",
        "misconceptionId": "G6-SYSTEMS:w3-C"
      },
      {
        "text": "eight thousand",
        "correct": true,
        "feedback": "Correct. Groups from the right are \\(000\\) and \\(08\\), so \\(08\\) is read eight thousand: four lakh eight thousand."
      }
    ],
    "retryHint": "Split \\(4\\,08\\,000\\) into groups from the right. Name the group just left of \\(000\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:w3-A",
        "description": "Chose eighty thousand",
        "rootCause": "Place Value Confused (Digit Value) — Read \\(08\\) as \\(80\\), putting the \\(8\\) in the tens of thousands, but the \\(0\\) before the \\(8\\) holds the ten thousands place: \\(08\\) is eight.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-REPEAT:w3-B",
        "description": "Chose eight hundred",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the word thousand and named the \\(8\\) as hundreds, but the group \\(08\\) sits before the last three digits \\(000\\), so it counts thousands.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w3-C",
        "description": "Chose eight lakh",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Repeated the word lakh from the first group, but the lakh group is the \\(4\\): the next group, \\(08\\), is thousands.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Beads are numbered in order. What comes right after \\(3\\,498\\)?",
    "options": [
      {
        "text": "\\(3\\,598\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,598\\). Added \\(1\\) to the hundreds digit, \\(4 + 1 = 5\\), instead of to the units. \\(3\\,498 + 1 = 3\\,499\\).",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "\\(3\\,499\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) more than \\(3\\,498\\): \\(8 + 1 = 9\\) in the units, so \\(3\\,498 + 1 = 3\\,499\\)."
      },
      {
        "text": "\\(4\\,498\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,498\\). Added \\(1\\) to the thousands digit, \\(3 + 1 = 4\\), instead of to the units. \\(3\\,498 + 1 = 3\\,499\\).",
        "misconceptionId": "G6-WRONGOP:w4-C"
      },
      {
        "text": "\\(3\\,497\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,497\\). Subtracted \\(1\\), which gives the bead before, not the bead after. \\(3\\,498 + 1 = 3\\,499\\).",
        "misconceptionId": "G6-REPEAT:w4-D"
      }
    ],
    "retryHint": "The next bead is \\(1\\) more than this one; add \\(1\\) in the units column.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose \\(3\\,598\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to the hundreds digit, \\(4 + 1 = 5\\), instead of to the units.",
        "remediation": "\\(3\\,498 + 1 = 3\\,499\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-C",
        "description": "Chose \\(4\\,498\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to the thousands digit, \\(3 + 1 = 4\\), instead of to the units.",
        "remediation": "\\(3\\,498 + 1 = 3\\,499\\)."
      },
      {
        "misconceptionId": "G6-REPEAT:w4-D",
        "description": "Chose \\(3\\,497\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Subtracted \\(1\\), which gives the bead before, not the bead after.",
        "remediation": "\\(3\\,498 + 1 = 3\\,499\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Arranged smallest to greatest, which number comes first?",
    "options": [
      {
        "text": "\\(3\\,57\\,716\\) steps",
        "correct": false,
        "feedback": "Chose \\(3\\,57\\,716\\) steps. Picked the greatest number, which would come last when arranged smallest to greatest. The smallest is \\(3\\,50\\,589\\).",
        "misconceptionId": "G6-COMPARE:w5-A"
      },
      {
        "text": "\\(3\\,51\\,490\\) steps",
        "correct": false,
        "feedback": "Chose \\(3\\,51\\,490\\) steps. Compared only the ones digits and took the smallest, \\(0\\). The ones place matters least: compare from the left, and \\(3\\,51\\,490\\) has \\(1\\) thousand against \\(0\\) in \\(3\\,50\\,589\\).",
        "misconceptionId": "G6-COMPARE:w5-B"
      },
      {
        "text": "\\(3\\,53\\,131\\) steps",
        "correct": false,
        "feedback": "Chose \\(3\\,53\\,131\\) steps. Added the digits of each number and took the smallest total, \\(3 + 5 + 3 + 1 + 3 + 1 = 16\\). Size comes from place, not digit total: \\(3\\,53\\,131\\) has \\(3\\) thousands against \\(0\\) in \\(3\\,50\\,589\\).",
        "misconceptionId": "G6-STEPCOUNT:w5-C"
      },
      {
        "text": "\\(3\\,50\\,589\\) steps",
        "correct": true,
        "feedback": "Correct. All share the same first two digits, \\(3\\) and \\(5\\); compare the thousands: \\(0\\) in \\(3\\,50\\,589\\) is the least."
      }
    ],
    "retryHint": "Compare from the left, one place at a time, and stop where two numbers first differ.",
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w5-A",
        "description": "Chose \\(3\\,57\\,716\\) steps",
        "rootCause": "Values Not Actually Compared — Picked the greatest number, which would come last when arranged smallest to greatest.",
        "remediation": "The smallest is \\(3\\,50\\,589\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-B",
        "description": "Chose \\(3\\,51\\,490\\) steps",
        "rootCause": "Values Not Actually Compared — Compared only the ones digits and took the smallest, \\(0\\).",
        "remediation": "The ones place matters least: compare from the left, and \\(3\\,51\\,490\\) has \\(1\\) thousand against \\(0\\) in \\(3\\,50\\,589\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w5-C",
        "description": "Chose \\(3\\,53\\,131\\) steps",
        "rootCause": "Counting Pattern Step Misapplied — Added the digits of each number and took the smallest total, \\(3 + 5 + 3 + 1 + 3 + 1 = 16\\).",
        "remediation": "Size comes from place, not digit total: \\(3\\,53\\,131\\) has \\(3\\) thousands against \\(0\\) in \\(3\\,50\\,589\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "League target: \\(12\\,00\\,000\\) runs. Scored so far: \\(8\\,75\\,000\\). Runs still needed?",
    "options": [
      {
        "text": "\\(3\\,00\\,000\\) runs",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,000\\) runs. Rounded \\(8\\,75\\,000\\) up to \\(9\\,00\\,000\\) and subtracted, forgetting to give back the \\(25\\,000\\): \\(12\\,00\\,000 − 9\\,00\\,000 = 3\\,00\\,000\\); \\(12\\,00\\,000 − 8\\,75\\,000 = 3\\,25\\,000\\).",
        "misconceptionId": "G6-ROUND:w6-A"
      },
      {
        "text": "\\(3\\,35\\,000\\) runs",
        "correct": false,
        "feedback": "Chose \\(3\\,35\\,000\\) runs. Borrowed across the zeros in \\(12\\,00\\,000\\) but kept \\(10\\) instead of \\(9\\) in the ten thousands place, giving \\(10 − 7 = 3\\) there and so \\(3\\,35\\,000\\); the true working is \\(12\\,00\\,000 − 8\\,75\\,000 = 3\\,25\\,000\\).",
        "misconceptionId": "G6-BORROW:w6-B"
      },
      {
        "text": "\\(3\\,25\\,000\\) runs",
        "correct": true,
        "feedback": "Correct. \\(12\\,00\\,000 − 8\\,75\\,000 = 3\\,25\\,000\\) runs."
      },
      {
        "text": "\\(4\\,25\\,000\\) runs",
        "correct": false,
        "feedback": "Chose \\(4\\,25\\,000\\) runs. Took \\(8\\,00\\,000\\) off first to reach \\(4\\,00\\,000\\), then added the \\(25\\,000\\) left from \\(1\\,00\\,000 − 75\\,000\\) instead of subtracting the \\(75\\,000\\): \\(4\\,00\\,000 + 25\\,000 = 4\\,25\\,000\\).",
        "misconceptionId": "G6-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Subtract in columns from the right and write down each borrow before you move on.",
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w6-A",
        "description": "Chose \\(3\\,00\\,000\\) runs",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(8\\,75\\,000\\) up to \\(9\\,00\\,000\\) and subtracted, forgetting to give back the \\(25\\,000\\): \\(12\\,00\\,000 − 9\\,00\\,000 = 3\\,00\\,000\\); \\(12\\,00\\,000 − 8\\,75\\,000 = 3\\,25\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-BORROW:w6-B",
        "description": "Chose \\(3\\,35\\,000\\) runs",
        "rootCause": "Borrowing Error in Subtraction — Borrowed across the zeros in \\(12\\,00\\,000\\) but kept \\(10\\) instead of \\(9\\) in the ten thousands place, giving \\(10 − 7 = 3\\) there and so \\(3\\,35\\,000\\); the true working is \\(12\\,00\\,000 − 8\\,75\\,000 = 3\\,25\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-D",
        "description": "Chose \\(4\\,25\\,000\\) runs",
        "rootCause": "Wrong Operation Substituted — Took \\(8\\,00\\,000\\) off first to reach \\(4\\,00\\,000\\), then added the \\(25\\,000\\) left from \\(1\\,00\\,000 − 75\\,000\\) instead of subtracting the \\(75\\,000\\): \\(4\\,00\\,000 + 25\\,000 = 4\\,25\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A state has two million five hundred thousand people. Write that count.",
    "options": [
      {
        "text": "\\(2\\,500\\,000\\) people",
        "correct": true,
        "feedback": "Correct. Two million is \\(2\\), then the groups \\(500\\) and \\(000\\): \\(2\\,500\\,000\\) people."
      },
      {
        "text": "\\(2\\,000\\,500\\) people",
        "correct": false,
        "feedback": "Chose \\(2\\,000\\,500\\) people. Wrote the \\(500\\) in the last group and forgot the word thousand, but five hundred thousand sits one group left, beside the millions.",
        "misconceptionId": "G6-SYSTEMS:w7-B"
      },
      {
        "text": "\\(25\\,000\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(25\\,000\\,000\\) people. Wrote \\(25\\) and then the six zeros of a million, but the \\(2\\) of two million and the \\(500\\) of the thousand group are separate groups.",
        "misconceptionId": "G6-SYSTEMS:w7-C"
      },
      {
        "text": "\\(2\\,050\\,000\\) people",
        "correct": false,
        "feedback": "Chose \\(2\\,050\\,000\\) people. Wrote five hundred thousand as \\(50\\) thousand, dropping a zero, but five hundred thousand has six digits: \\(500\\) then \\(000\\).",
        "misconceptionId": "G6-OTHER:w7-D"
      }
    ],
    "retryHint": "Write the millions first, then the thousand group, then the last three digits.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:w7-B",
        "description": "Chose \\(2\\,000\\,500\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the \\(500\\) in the last group and forgot the word thousand, but five hundred thousand sits one group left, beside the millions.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:w7-C",
        "description": "Chose \\(25\\,000\\,000\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote \\(25\\) and then the six zeros of a million, but the \\(2\\) of two million and the \\(500\\) of the thousand group are separate groups.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-OTHER:w7-D",
        "description": "Chose \\(2\\,050\\,000\\) people",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote five hundred thousand as \\(50\\) thousand, dropping a zero, but five hundred thousand has six digits: \\(500\\) then \\(000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Subtract \\(1\\) from \\(4\\,060\\).",
    "options": [
      {
        "text": "\\(4\\,050\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,050\\). Took \\(1\\) from the tens digit, \\(6 − 1 = 5\\), instead of from the units. \\(4\\,060 − 1 = 4\\,059\\).",
        "misconceptionId": "G6-WRONGOP:w8-A"
      },
      {
        "text": "\\(4\\,059\\)",
        "correct": true,
        "feedback": "Correct. The units \\(0\\) cannot lose \\(1\\), so borrow from the tens: \\(6\\) tens become \\(5\\) tens and the units \\(10 − 1 = 9\\). \\(4\\,060 − 1 = 4\\,059\\)."
      },
      {
        "text": "\\(4\\,069\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,069\\). Wrote \\(9\\) in the units for the borrow but left the tens as \\(6\\), so the borrowed \\(1\\) was never taken from it. \\(4\\,060 − 1 = 4\\,059\\).",
        "misconceptionId": "G6-BORROW:w8-C"
      },
      {
        "text": "\\(4\\,061\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,061\\). Added \\(1\\) instead of subtracting it. \\(4\\,060 − 1 = 4\\,059\\).",
        "misconceptionId": "G6-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Subtract from the units column; if you cannot take \\(1\\) from \\(0\\), borrow from the next column.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-A",
        "description": "Chose \\(4\\,050\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(1\\) from the tens digit, \\(6 − 1 = 5\\), instead of from the units.",
        "remediation": "\\(4\\,060 − 1 = 4\\,059\\)."
      },
      {
        "misconceptionId": "G6-BORROW:w8-C",
        "description": "Chose \\(4\\,069\\)",
        "rootCause": "Borrowing Error in Subtraction — Wrote \\(9\\) in the units for the borrow but left the tens as \\(6\\), so the borrowed \\(1\\) was never taken from it.",
        "remediation": "\\(4\\,060 − 1 = 4\\,059\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-D",
        "description": "Chose \\(4\\,061\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) instead of subtracting it.",
        "remediation": "\\(4\\,060 − 1 = 4\\,059\\)."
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
    "question": "A library has \\(6\\,00\\,000 + 4\\,000 + 70\\) books. How many books?",
    "options": [
      {
        "text": "\\(6\\,40\\,070\\) books",
        "correct": false,
        "feedback": "Chose \\(6\\,40\\,070\\) books. Placed \\(4\\,000\\) as \\(4\\) ten thousands, one place too far left, so the sum is \\(6\\,00\\,000 + 40\\,000 + 70 = 6\\,40\\,070\\). The \\(4\\,000\\) sits in the thousands place: \\(6\\,00\\,000 + 4\\,000 + 70 = 6\\,04\\,070\\).",
        "misconceptionId": "G6-PLACEVALUE:d1-A"
      },
      {
        "text": "\\(6\\,04\\,700\\) books",
        "correct": false,
        "feedback": "Chose \\(6\\,04\\,700\\) books. Read \\(70\\) as \\(700\\), one place too far left: \\(6\\,00\\,000 + 4\\,000 + 700 = 6\\,04\\,700\\). The \\(70\\) is \\(7\\) tens, so the sum is \\(6\\,00\\,000 + 4\\,000 + 70 = 6\\,04\\,070\\).",
        "misconceptionId": "G6-PLACEVALUE:d1-B"
      },
      {
        "text": "\\(6\\,04\\,070\\) books",
        "correct": true,
        "feedback": "Correct. Lakhs place gets \\(6\\), thousands gets \\(4\\), tens gets \\(7\\) and zeros fill the rest: \\(6\\,00\\,000 + 4\\,000 + 70 = 6\\,04\\,070\\)."
      },
      {
        "text": "\\(64\\,070\\) books",
        "correct": false,
        "feedback": "Chose \\(64\\,070\\) books. Joined \\(6\\) and \\(4\\,070\\) into \\(64\\,070\\), which leaves out the \\(0\\) of the ten thousands place. Putting \\(6\\,00\\,000 + 4\\,000 + 70\\) together needs that zero: \\(6\\,04\\,070\\).",
        "misconceptionId": "G6-PLACEVALUE:d1-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d1-A",
        "description": "Chose \\(6\\,40\\,070\\) books",
        "rootCause": "Place Value Confused (Digit Value) — Placed \\(4\\,000\\) as \\(4\\) ten thousands, one place too far left, so the sum is \\(6\\,00\\,000 + 40\\,000 + 70 = 6\\,40\\,070\\).",
        "remediation": "The \\(4\\,000\\) sits in the thousands place: \\(6\\,00\\,000 + 4\\,000 + 70 = 6\\,04\\,070\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d1-B",
        "description": "Chose \\(6\\,04\\,700\\) books",
        "rootCause": "Place Value Confused (Digit Value) — Read \\(70\\) as \\(700\\), one place too far left: \\(6\\,00\\,000 + 4\\,000 + 700 = 6\\,04\\,700\\).",
        "remediation": "The \\(70\\) is \\(7\\) tens, so the sum is \\(6\\,00\\,000 + 4\\,000 + 70 = 6\\,04\\,070\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d1-D",
        "description": "Chose \\(64\\,070\\) books",
        "rootCause": "Place Value Confused (Digit Value) — Joined \\(6\\) and \\(4\\,070\\) into \\(64\\,070\\), which leaves out the \\(0\\) of the ten thousands place.",
        "remediation": "Putting \\(6\\,00\\,000 + 4\\,000 + 70\\) together needs that zero: \\(6\\,04\\,070\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(40\\,50\\,000\\) pages are printed in \\(1\\,000\\) hours. Pages each hour?",
    "options": [
      {
        "text": "\\(4\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(4\\,000\\) pages. Divided only the \\(40\\,00\\,000\\) by \\(1\\,000\\) and left the \\(50\\,000\\) out: \\(40\\,00\\,000 ÷ 1\\,000 = 4\\,000\\). The \\(50\\,000\\) is divided too: \\(50\\,000 ÷ 1\\,000 = 50\\), so \\(4\\,000 + 50 = 4\\,050\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-A"
      },
      {
        "text": "\\(4\\,050\\) pages",
        "correct": true,
        "feedback": "Correct. Take three zeros off the end and keep the zero between \\(4\\) and \\(5\\): \\(40\\,50\\,000 ÷ 1\\,000 = 4\\,050\\)."
      },
      {
        "text": "\\(40\\,500\\) pages",
        "correct": false,
        "feedback": "Chose \\(40\\,500\\) pages. Struck off two zeros, which divides by \\(100\\): \\(40\\,50\\,000 ÷ 100 = 40\\,500\\). A thousand hours needs three zeros gone: \\(40\\,50\\,000 ÷ 1\\,000 = 4\\,050\\).",
        "misconceptionId": "G6-POW10:d2-C"
      },
      {
        "text": "\\(4\\,05\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(4\\,05\\,000\\) pages. Struck off one zero, which divides by \\(10\\): \\(40\\,50\\,000 ÷ 10 = 4\\,05\\,000\\). Three zeros must go for \\(1\\,000\\): \\(40\\,50\\,000 ÷ 1\\,000 = 4\\,050\\).",
        "misconceptionId": "G6-POW10:d2-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d2-A",
        "description": "Chose \\(4\\,000\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(40\\,00\\,000\\) by \\(1\\,000\\) and left the \\(50\\,000\\) out: \\(40\\,00\\,000 ÷ 1\\,000 = 4\\,000\\).",
        "remediation": "The \\(50\\,000\\) is divided too: \\(50\\,000 ÷ 1\\,000 = 50\\), so \\(4\\,000 + 50 = 4\\,050\\)."
      },
      {
        "misconceptionId": "G6-POW10:d2-C",
        "description": "Chose \\(40\\,500\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off two zeros, which divides by \\(100\\): \\(40\\,50\\,000 ÷ 100 = 40\\,500\\).",
        "remediation": "A thousand hours needs three zeros gone: \\(40\\,50\\,000 ÷ 1\\,000 = 4\\,050\\)."
      },
      {
        "misconceptionId": "G6-POW10:d2-D",
        "description": "Chose \\(4\\,05\\,000\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Struck off one zero, which divides by \\(10\\): \\(40\\,50\\,000 ÷ 10 = 4\\,05\\,000\\).",
        "remediation": "Three zeros must go for \\(1\\,000\\): \\(40\\,50\\,000 ÷ 1\\,000 = 4\\,050\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Rewrite \\(3\\,45\\,60\\,000\\) with international commas.",
    "options": [
      {
        "text": "\\(345\\,600\\,00\\)",
        "correct": false,
        "feedback": "Chose \\(345\\,600\\,00\\). Grouped the digits in threes from the left instead of the right, so the last group has only two digits: commas count from the right.",
        "misconceptionId": "G6-SYSTEMS:d3-A"
      },
      {
        "text": "\\(3\\,456\\,0000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,456\\,0000\\). Placed the first comma after four digits from the right, then threes, so every later comma shifts: the first group is three digits.",
        "misconceptionId": "G6-SYSTEMS:d3-B"
      },
      {
        "text": "\\(3\\,45\\,60\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,45\\,60\\,000\\). Handed back the Indian numeral unchanged, \\(3\\,45\\,60\\,000\\), so the commas still follow the Indian rule: three digits, then pairs.",
        "misconceptionId": "G6-SYSTEMS:d3-C"
      },
      {
        "text": "\\(34\\,560\\,000\\)",
        "correct": true,
        "feedback": "Correct. Remove the commas, then group in threes from the right: \\(34\\,560\\,000\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d3-A",
        "description": "Chose \\(345\\,600\\,00\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Grouped the digits in threes from the left instead of the right, so the last group has only two digits: commas count from the right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-B",
        "description": "Chose \\(3\\,456\\,0000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the first comma after four digits from the right, then threes, so every later comma shifts: the first group is three digits.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d3-C",
        "description": "Chose \\(3\\,45\\,60\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Handed back the Indian numeral unchanged, \\(3\\,45\\,60\\,000\\), so the commas still follow the Indian rule: three digits, then pairs.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "What is the predecessor of \\(6\\,000\\)?",
    "options": [
      {
        "text": "\\(5\\,999\\)",
        "correct": true,
        "feedback": "Correct. Subtracting \\(1\\) borrows through the three 0s: \\(6\\,000 − 1 = 5\\,999\\)."
      },
      {
        "text": "\\(5\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,000\\). Took \\(1\\) from the thousands digit, \\(6 − 1 = 5\\), which takes off \\(1\\,000\\). \\(6\\,000 − 1 = 5\\,999\\).",
        "misconceptionId": "G6-OTHER:d4-B"
      },
      {
        "text": "\\(5\\,900\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,900\\). Borrowed from the hundreds only, which takes off \\(100\\): \\(6\\,000 − 100 = 5\\,900\\). The borrow runs through every \\(0\\): \\(6\\,000 − 1 = 5\\,999\\).",
        "misconceptionId": "G6-BORROW:d4-C"
      },
      {
        "text": "\\(6\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,001\\). Added \\(1\\), which finds the successor, not the predecessor. \\(6\\,000 − 1 = 5\\,999\\).",
        "misconceptionId": "G6-PROPERTY:d4-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d4-B",
        "description": "Chose \\(5\\,000\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(1\\) from the thousands digit, \\(6 − 1 = 5\\), which takes off \\(1\\,000\\).",
        "remediation": "\\(6\\,000 − 1 = 5\\,999\\)."
      },
      {
        "misconceptionId": "G6-BORROW:d4-C",
        "description": "Chose \\(5\\,900\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed from the hundreds only, which takes off \\(100\\): \\(6\\,000 − 100 = 5\\,900\\).",
        "remediation": "The borrow runs through every \\(0\\): \\(6\\,000 − 1 = 5\\,999\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d4-D",
        "description": "Chose \\(6\\,001\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Added \\(1\\), which finds the successor, not the predecessor.",
        "remediation": "\\(6\\,000 − 1 = 5\\,999\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(4\\,56\\,780\\) trees to the nearest ten thousand.",
    "options": [
      {
        "text": "\\(5\\,00\\,000\\) trees",
        "correct": false,
        "feedback": "Chose \\(5\\,00\\,000\\) trees. Rounded to the nearest lakh by looking at the \\(5\\) in the ten thousands place, so \\(4\\,56\\,780\\) became \\(5\\,00\\,000\\). The question names the ten thousand, so the thousands digit decides.",
        "misconceptionId": "G6-SYSTEMS:d5-A"
      },
      {
        "text": "\\(4\\,50\\,000\\) trees",
        "correct": false,
        "feedback": "Chose \\(4\\,50\\,000\\) trees. Cut off \\(6\\,780\\) and kept \\(4\\,50\\,000\\) without checking the thousands digit. The thousands digit is \\(6\\), which rounds the ten thousands up.",
        "misconceptionId": "G6-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(4\\,60\\,000\\) trees",
        "correct": true,
        "feedback": "Correct. Find the ten thousands digit, \\(5\\); the thousands digit is \\(6\\), so round up: \\(4\\,50\\,000 + 10\\,000 = 4\\,60\\,000\\)."
      },
      {
        "text": "\\(4\\,57\\,000\\) trees",
        "correct": false,
        "feedback": "Chose \\(4\\,57\\,000\\) trees. Rounded to the nearest thousand by looking at the \\(7\\) in the hundreds place, so \\(4\\,56\\,780\\) became \\(4\\,57\\,000\\). The question names the ten thousand, so look at the thousands digit.",
        "misconceptionId": "G6-ROUND:d5-D"
      }
    ],
    "backward": "Rounding a whole number to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d5-A",
        "description": "Chose \\(5\\,00\\,000\\) trees",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Rounded to the nearest lakh by looking at the \\(5\\) in the ten thousands place, so \\(4\\,56\\,780\\) became \\(5\\,00\\,000\\).",
        "remediation": "The question names the ten thousand, so the thousands digit decides."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-B",
        "description": "Chose \\(4\\,50\\,000\\) trees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off \\(6\\,780\\) and kept \\(4\\,50\\,000\\) without checking the thousands digit.",
        "remediation": "The thousands digit is \\(6\\), which rounds the ten thousands up."
      },
      {
        "misconceptionId": "G6-ROUND:d5-D",
        "description": "Chose \\(4\\,57\\,000\\) trees",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest thousand by looking at the \\(7\\) in the hundreds place, so \\(4\\,56\\,780\\) became \\(4\\,57\\,000\\).",
        "remediation": "The question names the ten thousand, so look at the thousands digit."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "How many milligrams are in \\(6\\) kg?",
    "options": [
      {
        "text": "\\(6\\,000\\) milligrams",
        "correct": false,
        "feedback": "Chose \\(6\\,000\\) milligrams. Multiplied \\(6\\) by \\(1\\,000\\) only, turning kilograms into grams and stopping there: \\(6 × 1\\,000 = 6\\,000\\); each gram is a further \\(1\\,000\\) milligrams, \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(60\\,000\\) milligrams",
        "correct": false,
        "feedback": "Chose \\(60\\,000\\) milligrams. Multiplied \\(6\\) by \\(10\\,000\\), adding four zeros for the whole conversion instead of six: \\(6 × 10\\,000 = 60\\,000\\); \\(6 × 1\\,000 = 6\\,000\\) and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d6-B"
      },
      {
        "text": "\\(6\\,00\\,000\\) milligrams",
        "correct": false,
        "feedback": "Chose \\(6\\,00\\,000\\) milligrams. Multiplied \\(6\\) by \\(1\\,00\\,000\\), adding five zeros instead of six: \\(6 × 1\\,00\\,000 = 6\\,00\\,000\\); \\(6 × 1\\,000 = 6\\,000\\) and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d6-C"
      },
      {
        "text": "\\(60\\,00\\,000\\) milligrams",
        "correct": true,
        "feedback": "Correct. \\(6 × 1\\,000 = 6\\,000\\) grams and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\) milligrams."
      }
    ],
    "backward": "Converting between metric units, from Stage 6, extended here past a single conversion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d6-A",
        "description": "Chose \\(6\\,000\\) milligrams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6\\) by \\(1\\,000\\) only, turning kilograms into grams and stopping there: \\(6 × 1\\,000 = 6\\,000\\); each gram is a further \\(1\\,000\\) milligrams, \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-POW10:d6-B",
        "description": "Chose \\(60\\,000\\) milligrams",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(6\\) by \\(10\\,000\\), adding four zeros for the whole conversion instead of six: \\(6 × 10\\,000 = 60\\,000\\); \\(6 × 1\\,000 = 6\\,000\\) and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      },
      {
        "misconceptionId": "G6-POW10:d6-C",
        "description": "Chose \\(6\\,00\\,000\\) milligrams",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied \\(6\\) by \\(1\\,00\\,000\\), adding five zeros instead of six: \\(6 × 1\\,00\\,000 = 6\\,00\\,000\\); \\(6 × 1\\,000 = 6\\,000\\) and \\(6\\,000 × 1\\,000 = 60\\,00\\,000\\).",
        "remediation": "Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "In \\(4\\,26\\,07\\,538\\), which place does the digit \\(2\\) occupy?",
    "options": [
      {
        "text": "the ten lakhs place",
        "correct": true,
        "feedback": "Correct. Counting from the right, the \\(2\\) is the 7th digit: ones, tens, hundreds, thousands, ten thousands, lakhs, ten lakhs."
      },
      {
        "text": "the tens place",
        "correct": false,
        "feedback": "Chose the tens place. Counted from the left-hand end, taking \\(4\\) as ones and \\(2\\) as tens, instead of counting from the right. From the right the \\(2\\) is the 7th digit, so it is in the ten lakhs place.",
        "misconceptionId": "G6-COUNT:d7-B"
      },
      {
        "text": "the crores place",
        "correct": false,
        "feedback": "Chose the crores place. Gave the \\(2\\) the place of the \\(4\\) next to it, the crores place. The crores place is the 8th from the right, and the \\(2\\) is the 7th, in the ten lakhs place.",
        "misconceptionId": "G6-SYSTEMS:d7-C"
      },
      {
        "text": "the lakhs place",
        "correct": false,
        "feedback": "Chose the lakhs place. Named the whole pair \\(26\\) as lakhs without splitting it into ten lakhs and lakhs. The \\(6\\) is in the lakhs place, so the \\(2\\), one place further left, is in the ten lakhs place.",
        "misconceptionId": "G6-SYSTEMS:d7-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d7-B",
        "description": "Chose the tens place",
        "rootCause": "Counting Off-By-One — Counted from the left-hand end, taking \\(4\\) as ones and \\(2\\) as tens, instead of counting from the right.",
        "remediation": "From the right the \\(2\\) is the 7th digit, so it is in the ten lakhs place."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d7-C",
        "description": "Chose the crores place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Gave the \\(2\\) the place of the \\(4\\) next to it, the crores place.",
        "remediation": "The crores place is the 8th from the right, and the \\(2\\) is the 7th, in the ten lakhs place."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d7-D",
        "description": "Chose the lakhs place",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Named the whole pair \\(26\\) as lakhs without splitting it into ten lakhs and lakhs.",
        "remediation": "The \\(6\\) is in the lakhs place, so the \\(2\\), one place further left, is in the ten lakhs place."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(350\\) × ? = \\(35\\,00\\,000\\). What is the missing multiplier?",
    "options": [
      {
        "text": "Multiply by \\(1\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose Multiply by \\(1\\,00\\,000\\). Counted all five zeros of \\(35\\,00\\,000\\) and forgot that \\(350\\) already ends in one: \\(350 × 1\\,00\\,000 = 3\\,50\\,00\\,000\\). One zero is already there, so four more are needed.",
        "misconceptionId": "G6-POW10:d8-A"
      },
      {
        "text": "Multiply by \\(10\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(35\\,00\\,000\\) has five zeros and \\(350\\) already has one, so four zeros are added: \\(350 × 10\\,000 = 35\\,00\\,000\\)."
      },
      {
        "text": "Multiply by \\(5\\)",
        "correct": false,
        "feedback": "Chose Multiply by \\(5\\). Counted the five zeros and wrote the count itself as the multiplier: \\(350 × 5 = 1\\,750\\). The multiplier is a power of ten: \\(350 × 10\\,000 = 35\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d8-C"
      },
      {
        "text": "Multiply by \\(100\\)",
        "correct": false,
        "feedback": "Chose Multiply by \\(100\\). Read only the two zeros between the commas of \\(35\\,00\\,000\\) as the zeros to add: \\(350 × 100 = 35\\,000\\). The product needs four more zeros: \\(350 × 10\\,000 = 35\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6, extended here beyond \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d8-A",
        "description": "Chose Multiply by \\(1\\,00\\,000\\)",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Counted all five zeros of \\(35\\,00\\,000\\) and forgot that \\(350\\) already ends in one: \\(350 × 1\\,00\\,000 = 3\\,50\\,00\\,000\\).",
        "remediation": "One zero is already there, so four more are needed."
      },
      {
        "misconceptionId": "G6-POW10:d8-C",
        "description": "Chose Multiply by \\(5\\)",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Counted the five zeros and wrote the count itself as the multiplier: \\(350 × 5 = 1\\,750\\).",
        "remediation": "The multiplier is a power of ten: \\(350 × 10\\,000 = 35\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d8-D",
        "description": "Chose Multiply by \\(100\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read only the two zeros between the commas of \\(35\\,00\\,000\\) as the zeros to add: \\(350 × 100 = 35\\,000\\).",
        "remediation": "The product needs four more zeros: \\(350 × 10\\,000 = 35\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Write seven crore six lakh forty thousand as a numeral.",
    "options": [
      {
        "text": "\\(7\\,06\\,40\\,000\\)",
        "correct": true,
        "feedback": "Correct. Seven crore is \\(7\\,00\\,00\\,000\\), six lakh adds \\(6\\,00\\,000\\) and forty thousand adds \\(40\\,000\\): \\(7\\,06\\,40\\,000\\)."
      },
      {
        "text": "\\(7\\,06\\,04\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,06\\,04\\,000\\). Placed the \\(4\\) of forty thousand in the thousands place, giving \\(4\\,000\\), but forty thousand is \\(40\\,000\\), so the \\(4\\) goes in the ten thousands place.",
        "misconceptionId": "G6-PLACEVALUE:d9-B"
      },
      {
        "text": "\\(76\\,40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(76\\,40\\,000\\). Wrote the parts side by side, \\(7\\), \\(6\\), \\(40\\) and \\(000\\), leaving out the zeros of the empty places, so the crore was lost: seven crore is \\(7\\,00\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d9-C"
      },
      {
        "text": "\\(7\\,60\\,40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,60\\,40\\,000\\). Put the \\(6\\) in the ten lakhs place, writing six lakh as sixty lakh, but six lakh is \\(6\\,00\\,000\\), one place right.",
        "misconceptionId": "G6-SYSTEMS:d9-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d9-B",
        "description": "Chose \\(7\\,06\\,04\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — Placed the \\(4\\) of forty thousand in the thousands place, giving \\(4\\,000\\), but forty thousand is \\(40\\,000\\), so the \\(4\\) goes in the ten thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-C",
        "description": "Chose \\(76\\,40\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the parts side by side, \\(7\\), \\(6\\), \\(40\\) and \\(000\\), leaving out the zeros of the empty places, so the crore was lost: seven crore is \\(7\\,00\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d9-D",
        "description": "Chose \\(7\\,60\\,40\\,000\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Put the \\(6\\) in the ten lakhs place, writing six lakh as sixty lakh, but six lakh is \\(6\\,00\\,000\\), one place right.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which property gives \\(4 × 8 = 4 × 3 + 4 × 5\\)?",
    "options": [
      {
        "text": "the commutative property of multiplication",
        "correct": false,
        "feedback": "Chose the commutative property of multiplication. Matched the repeated \\(4\\) and × to a swap of order, but nothing is swapped: a swap would give \\(4 × 8 = 8 × 4\\). This line splits the \\(8\\) as \\(3 + 5\\).",
        "misconceptionId": "G6-DIGITORDER:d10-A"
      },
      {
        "text": "the distributive property of multiplication over addition",
        "correct": true,
        "feedback": "Correct. \\(8\\) is split as \\(3 + 5\\) and the \\(4\\) multiplies each part: \\(4 × 3 + 4 × 5 = 12 + 20 = 32 = 4 × 8\\)."
      },
      {
        "text": "the closure property of multiplication",
        "correct": false,
        "feedback": "Chose the closure property of multiplication. Read the whole numbers, \\(4 × 8 = 32\\), as the point, but closure only says a product is a whole number. This line splits \\(8\\) as \\(3 + 5\\).",
        "misconceptionId": "G6-PROPERTY:d10-C"
      },
      {
        "text": "the associative property of multiplication",
        "correct": false,
        "feedback": "Chose the associative property of multiplication. Took the split of \\(8\\) for a regrouping of factors, but associativity regroups three factors, as in \\(2 × 3 × 4 = 2 × 12\\). Here \\(8\\) becomes the sum \\(3 + 5\\).",
        "misconceptionId": "G6-FACTORS:d10-D"
      }
    ],
    "backward": "The laws of arithmetic used without their names, from Stage 6, extended here past using them without their names.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIGITORDER:d10-A",
        "description": "Chose the commutative property of multiplication",
        "rootCause": "Digits Arranged in the Wrong Order — Matched the repeated \\(4\\) and × to a swap of order, but nothing is swapped: a swap would give \\(4 × 8 = 8 × 4\\).",
        "remediation": "This line splits the \\(8\\) as \\(3 + 5\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d10-C",
        "description": "Chose the closure property of multiplication",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Read the whole numbers, \\(4 × 8 = 32\\), as the point, but closure only says a product is a whole number.",
        "remediation": "This line splits \\(8\\) as \\(3 + 5\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d10-D",
        "description": "Chose the associative property of multiplication",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Took the split of \\(8\\) for a regrouping of factors, but associativity regroups three factors, as in \\(2 × 3 × 4 = 2 × 12\\).",
        "remediation": "Here \\(8\\) becomes the sum \\(3 + 5\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Arrange in descending order: \\(5\\,24\\,180\\); \\(5\\,24\\,810\\); \\(5\\,21\\,840\\); \\(5\\,24\\,018\\).",
    "options": [
      {
        "text": "\\(5\\,21\\,840\\); \\(5\\,24\\,018\\); \\(5\\,24\\,180\\); \\(5\\,24\\,810\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,21\\,840\\); \\(5\\,24\\,018\\); \\(5\\,24\\,180\\); \\(5\\,24\\,810\\). Arranged the numbers from smallest to greatest, which is ascending order. Descending starts with the greatest, \\(5\\,24\\,810\\).",
        "misconceptionId": "G6-COMPARE:d11-A"
      },
      {
        "text": "\\(5\\,21\\,840\\); \\(5\\,24\\,810\\); \\(5\\,24\\,180\\); \\(5\\,24\\,018\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,21\\,840\\); \\(5\\,24\\,810\\); \\(5\\,24\\,180\\); \\(5\\,24\\,018\\). Compared only the last three digits, \\(840\\), \\(810\\), \\(180\\), \\(018\\), and ignored the lakhs, ten thousands and thousands. \\(5\\,21\\,840\\) has fewer thousands than the others, so it belongs last, not first.",
        "misconceptionId": "G6-SYSTEMS:d11-B"
      },
      {
        "text": "\\(5\\,24\\,180\\); \\(5\\,24\\,810\\); \\(5\\,24\\,018\\); \\(5\\,21\\,840\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,24\\,180\\); \\(5\\,24\\,810\\); \\(5\\,24\\,018\\); \\(5\\,21\\,840\\). Compared only the first three digits, \\(524\\), and left ties in the order given, so \\(5\\,24\\,180\\) stayed ahead of \\(5\\,24\\,810\\). The hundreds must also be compared: \\(8\\) hundreds in \\(5\\,24\\,810\\) beat \\(1\\) hundred in \\(5\\,24\\,180\\).",
        "misconceptionId": "G6-PARTIAL:d11-C"
      },
      {
        "text": "\\(5\\,24\\,810\\); \\(5\\,24\\,180\\); \\(5\\,24\\,018\\); \\(5\\,21\\,840\\)",
        "correct": true,
        "feedback": "Correct. All share their first two digits, \\(5\\) and \\(2\\); compare thousands, hundreds and tens in turn: \\(5\\,24\\,810\\), then \\(5\\,24\\,180\\), then \\(5\\,24\\,018\\), then \\(5\\,21\\,840\\)."
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d11-A",
        "description": "Chose \\(5\\,21\\,840\\); \\(5\\,24\\,018\\); \\(5\\,24\\,180\\); \\(5\\,24\\,810\\)",
        "rootCause": "Values Not Actually Compared — Arranged the numbers from smallest to greatest, which is ascending order.",
        "remediation": "Descending starts with the greatest, \\(5\\,24\\,810\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d11-B",
        "description": "Chose \\(5\\,21\\,840\\); \\(5\\,24\\,810\\); \\(5\\,24\\,180\\); \\(5\\,24\\,018\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Compared only the last three digits, \\(840\\), \\(810\\), \\(180\\), \\(018\\), and ignored the lakhs, ten thousands and thousands.",
        "remediation": "\\(5\\,21\\,840\\) has fewer thousands than the others, so it belongs last, not first."
      },
      {
        "misconceptionId": "G6-PARTIAL:d11-C",
        "description": "Chose \\(5\\,24\\,180\\); \\(5\\,24\\,810\\); \\(5\\,24\\,018\\); \\(5\\,21\\,840\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Compared only the first three digits, \\(524\\), and left ties in the order given, so \\(5\\,24\\,180\\) stayed ahead of \\(5\\,24\\,810\\).",
        "remediation": "The hundreds must also be compared: \\(8\\) hundreds in \\(5\\,24\\,810\\) beat \\(1\\) hundred in \\(5\\,24\\,180\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Day \\(1\\): \\(48\\,500\\) tablets. Day \\(2\\): \\(36\\,750\\) tablets. Day \\(3\\): \\(40\\,000\\) tablets. Total?",
    "options": [
      {
        "text": "\\(1\\,24\\,250\\) tablets",
        "correct": false,
        "feedback": "Chose \\(1\\,24\\,250\\) tablets. Added \\(48\\,500\\) and \\(36\\,750\\) but forgot to carry the \\(1\\) from \\(500 + 750 = 1\\,250\\), giving \\(84\\,250\\), and then \\(84\\,250 + 40\\,000 = 1\\,24\\,250\\); the full sum is \\(1\\,25\\,250\\).",
        "misconceptionId": "G6-CARRY:d12-A"
      },
      {
        "text": "\\(85\\,250\\) tablets",
        "correct": false,
        "feedback": "Chose \\(85\\,250\\) tablets. Added days \\(1\\) and \\(2\\) to get \\(48\\,500 + 36\\,750 = 85\\,250\\) and then left out day \\(3\\); \\(85\\,250 + 40\\,000 = 1\\,25\\,250\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(1\\,25\\,250\\) tablets",
        "correct": true,
        "feedback": "Correct. \\(48\\,500 + 36\\,750 = 85\\,250\\) and \\(85\\,250 + 40\\,000 = 1\\,25\\,250\\) tablets."
      },
      {
        "text": "\\(92\\,175\\) tablets",
        "correct": false,
        "feedback": "Chose \\(92\\,175\\) tablets. Added \\(36\\,750\\) one place out of line, as \\(3\\,675\\), under \\(48\\,500\\): \\(48\\,500 + 3\\,675 = 52\\,175\\) and \\(52\\,175 + 40\\,000 = 92\\,175\\); the right sum is \\(1\\,25\\,250\\).",
        "misconceptionId": "G6-DECIMAL:d12-D"
      }
    ],
    "backward": "Adding and subtracting two- and three-digit numbers, from Stage 6, extended here past three digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d12-A",
        "description": "Chose \\(1\\,24\\,250\\) tablets",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(48\\,500\\) and \\(36\\,750\\) but forgot to carry the \\(1\\) from \\(500 + 750 = 1\\,250\\), giving \\(84\\,250\\), and then \\(84\\,250 + 40\\,000 = 1\\,24\\,250\\); the full sum is \\(1\\,25\\,250\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose \\(85\\,250\\) tablets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added days \\(1\\) and \\(2\\) to get \\(48\\,500 + 36\\,750 = 85\\,250\\) and then left out day \\(3\\); \\(85\\,250 + 40\\,000 = 1\\,25\\,250\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-DECIMAL:d12-D",
        "description": "Chose \\(92\\,175\\) tablets",
        "rootCause": "Decimal Point Shift — Added \\(36\\,750\\) one place out of line, as \\(3\\,675\\), under \\(48\\,500\\): \\(48\\,500 + 3\\,675 = 52\\,175\\) and \\(52\\,175 + 40\\,000 = 92\\,175\\); the right sum is \\(1\\,25\\,250\\).",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "Kiln chart: crores \\(2\\), lakhs \\(7\\), thousands \\(4\\), tens \\(9\\); others empty. How many bricks?",
    "options": [
      {
        "text": "\\(2\\,70\\,40\\,900\\) bricks",
        "correct": false,
        "feedback": "Chose \\(2\\,70\\,40\\,900\\) bricks. Put the \\(7\\), \\(4\\) and \\(9\\) each one place too far left, in ten lakhs, ten thousands and hundreds. Lakhs, thousands and tens are the places named, giving \\(2\\,07\\,04\\,090\\).",
        "misconceptionId": "G6-SYSTEMS:d13-A"
      },
      {
        "text": "\\(2\\,07\\,04\\,900\\) bricks",
        "correct": false,
        "feedback": "Chose \\(2\\,07\\,04\\,900\\) bricks. Put the \\(9\\) in the hundreds place instead of the tens place, one place too far left. The chart says tens, so the \\(9\\) goes next to the final \\(0\\): \\(2\\,07\\,04\\,090\\).",
        "misconceptionId": "G6-PLACEVALUE:d13-B"
      },
      {
        "text": "\\(2\\,749\\) bricks",
        "correct": false,
        "feedback": "Chose \\(2\\,749\\) bricks. Wrote the digits \\(2\\), \\(7\\), \\(4\\) and \\(9\\) side by side and left out every empty place. The empty places need zeros, so the numeral has eight digits: \\(2\\,07\\,04\\,090\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(2\\,07\\,04\\,090\\) bricks",
        "correct": true,
        "feedback": "Correct. Crores \\(2\\), lakhs \\(7\\), thousands \\(4\\), tens \\(9\\), and a \\(0\\) in every empty place: \\(2\\,07\\,04\\,090\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d13-A",
        "description": "Chose \\(2\\,70\\,40\\,900\\) bricks",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Put the \\(7\\), \\(4\\) and \\(9\\) each one place too far left, in ten lakhs, ten thousands and hundreds.",
        "remediation": "Lakhs, thousands and tens are the places named, giving \\(2\\,07\\,04\\,090\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d13-B",
        "description": "Chose \\(2\\,07\\,04\\,900\\) bricks",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(9\\) in the hundreds place instead of the tens place, one place too far left.",
        "remediation": "The chart says tens, so the \\(9\\) goes next to the final \\(0\\): \\(2\\,07\\,04\\,090\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-C",
        "description": "Chose \\(2\\,749\\) bricks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the digits \\(2\\), \\(7\\), \\(4\\) and \\(9\\) side by side and left out every empty place.",
        "remediation": "The empty places need zeros, so the numeral has eight digits: \\(2\\,07\\,04\\,090\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Estimate \\(3\\,942\\) packets × \\(100\\) by rounding to the nearest thousand.",
    "options": [
      {
        "text": "\\(3\\,94\\,200\\) packets",
        "correct": false,
        "feedback": "Chose \\(3\\,94\\,200\\) packets. Multiplied \\(3\\,942 × 100 = 3\\,94\\,200\\) without rounding first, so it is the exact product, not the estimate. Rounding gives \\(4\\,000 × 100 = 4\\,00\\,000\\).",
        "misconceptionId": "G6-WRONGQ:d14-A"
      },
      {
        "text": "\\(40\\,000\\) packets",
        "correct": false,
        "feedback": "Chose \\(40\\,000\\) packets. Rounded to \\(4\\,000\\) correctly but wrote only one zero for \\(100\\): \\(4\\,000 × 10 = 40\\,000\\). Two zeros are needed: \\(4\\,000 × 100 = 4\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d14-B"
      },
      {
        "text": "\\(4\\,00\\,000\\) packets",
        "correct": true,
        "feedback": "Correct. \\(3\\,942\\) rounds to \\(4\\,000\\), and \\(4\\,000 × 100 = 4\\,00\\,000\\)."
      },
      {
        "text": "\\(3\\,00\\,000\\) packets",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,000\\) packets. Rounded by cutting off the \\(942\\), which leaves \\(3\\,000\\), and \\(3\\,000 × 100 = 3\\,00\\,000\\). The \\(942\\) is more than half a thousand, so \\(3\\,942\\) rounds up to \\(4\\,000\\).",
        "misconceptionId": "G6-ROUND:d14-D"
      }
    ],
    "backward": "Estimating and approximating large numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d14-A",
        "description": "Chose \\(3\\,94\\,200\\) packets",
        "rootCause": "Wrong Value Reported — Multiplied \\(3\\,942 × 100 = 3\\,94\\,200\\) without rounding first, so it is the exact product, not the estimate.",
        "remediation": "Rounding gives \\(4\\,000 × 100 = 4\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d14-B",
        "description": "Chose \\(40\\,000\\) packets",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Rounded to \\(4\\,000\\) correctly but wrote only one zero for \\(100\\): \\(4\\,000 × 10 = 40\\,000\\).",
        "remediation": "Two zeros are needed: \\(4\\,000 × 100 = 4\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d14-D",
        "description": "Chose \\(3\\,00\\,000\\) packets",
        "rootCause": "Rounding or Significant Figures Error — Rounded by cutting off the \\(942\\), which leaves \\(3\\,000\\), and \\(3\\,000 × 100 = 3\\,00\\,000\\).",
        "remediation": "The \\(942\\) is more than half a thousand, so \\(3\\,942\\) rounds up to \\(4\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Read \\(40\\,056\\,000\\) in the international system.",
    "options": [
      {
        "text": "forty million fifty six thousand",
        "correct": true,
        "feedback": "Correct. The groups are \\(40\\), \\(056\\) and \\(000\\), which read forty million, fifty six thousand."
      },
      {
        "text": "forty million and fifty six",
        "correct": false,
        "feedback": "Chose forty million and fifty six. Dropped the word thousand after fifty six, so the group \\(056\\) became units, but the group \\(056\\) is the thousands: fifty six thousand.",
        "misconceptionId": "G6-REPEAT:d15-B"
      },
      {
        "text": "forty million five hundred six thousand",
        "correct": false,
        "feedback": "Chose forty million five hundred six thousand. Read the group \\(056\\) as \\(506\\), moving the \\(5\\) to the hundreds, but the \\(0\\) in \\(056\\) holds the hundreds place: \\(056\\) is fifty six.",
        "misconceptionId": "G6-REPEAT:d15-C"
      },
      {
        "text": "forty million five thousand six hundred",
        "correct": false,
        "feedback": "Chose forty million five thousand six hundred. Split \\(056\\) into \\(5\\) thousand and \\(6\\) hundred, reading the digits one at a time, but \\(056\\) is one group, fifty six, and it is the thousand group.",
        "misconceptionId": "G6-NEGATIVE:d15-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEAT:d15-B",
        "description": "Chose forty million and fifty six",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the word thousand after fifty six, so the group \\(056\\) became units, but the group \\(056\\) is the thousands: fifty six thousand.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-REPEAT:d15-C",
        "description": "Chose forty million five hundred six thousand",
        "rootCause": "Repeating Pattern Position Miscounted — Read the group \\(056\\) as \\(506\\), moving the \\(5\\) to the hundreds, but the \\(0\\) in \\(056\\) holds the hundreds place: \\(056\\) is fifty six.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d15-D",
        "description": "Chose forty million five thousand six hundred",
        "rootCause": "Negative Number Error (Temperature) — Split \\(056\\) into \\(5\\) thousand and \\(6\\) hundred, reading the digits one at a time, but \\(056\\) is one group, fifty six, and it is the thousand group.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(4\\,800 ÷ 1 = 1\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,800 ÷ 1 = 1\\). Divided \\(4\\,800\\) by itself, \\(4\\,800 ÷ 4\\,800 = 1\\), instead of by \\(1\\). \\(4\\,800 ÷ 1 = 4\\,800\\), so the line is false.",
        "misconceptionId": "G6-WRONGOP:d16-A"
      },
      {
        "text": "\\(0 ÷ 4\\,800 = 0\\)",
        "correct": true,
        "feedback": "Correct. \\(0 × 4\\,800 = 0\\), so \\(0 ÷ 4\\,800 = 0\\). The others fail: \\(4\\,800 ÷ 1 = 4\\,800\\), and \\(4\\,800 ÷ 0\\) has no answer."
      },
      {
        "text": "\\(4\\,800 ÷ 0 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,800 ÷ 0 = 0\\). Shared \\(4\\,800\\) among nothing and wrote \\(0\\). No number times \\(0\\) gives \\(4\\,800\\), so \\(4\\,800 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:d16-C"
      },
      {
        "text": "\\(4\\,800 ÷ 0 = 4\\,800\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,800 ÷ 0 = 4\\,800\\). Treated dividing by \\(0\\) as leaving the number unchanged, as dividing by \\(1\\) does. No number times \\(0\\) gives \\(4\\,800\\), so \\(4\\,800 ÷ 0\\) has no answer.",
        "misconceptionId": "G6-PROPERTY:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d16-A",
        "description": "Chose \\(4\\,800 ÷ 1 = 1\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(4\\,800\\) by itself, \\(4\\,800 ÷ 4\\,800 = 1\\), instead of by \\(1\\).",
        "remediation": "\\(4\\,800 ÷ 1 = 4\\,800\\), so the line is false."
      },
      {
        "misconceptionId": "G6-PROPERTY:d16-C",
        "description": "Chose \\(4\\,800 ÷ 0 = 0\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Shared \\(4\\,800\\) among nothing and wrote \\(0\\).",
        "remediation": "No number times \\(0\\) gives \\(4\\,800\\), so \\(4\\,800 ÷ 0\\) has no answer."
      },
      {
        "misconceptionId": "G6-PROPERTY:d16-D",
        "description": "Chose \\(4\\,800 ÷ 0 = 4\\,800\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Treated dividing by \\(0\\) as leaving the number unchanged, as dividing by \\(1\\) does.",
        "remediation": "No number times \\(0\\) gives \\(4\\,800\\), so \\(4\\,800 ÷ 0\\) has no answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which is the greatest \\(5\\)-digit number with all digits different?",
    "options": [
      {
        "text": "\\(99\\,999\\)",
        "correct": false,
        "feedback": "Chose \\(99\\,999\\). Wrote the greatest \\(5\\)-digit number, \\(9\\) in every place, and ignored that all digits must differ. A digit can be used only once, so after \\(9\\) comes \\(8\\), then \\(7\\), \\(6\\) and \\(5\\).",
        "misconceptionId": "G6-PLACEVALUE:d17-A"
      },
      {
        "text": "\\(10\\,234\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,234\\). Wrote the smallest \\(5\\)-digit number with different digits, which answers for smallest. The greatest starts with the biggest digits: \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\).",
        "misconceptionId": "G6-PLACEVALUE:d17-B"
      },
      {
        "text": "\\(56\\,789\\)",
        "correct": false,
        "feedback": "Chose \\(56\\,789\\). Wrote five different digits in ascending order, \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\). Ascending order gives a small number; the greatest puts the biggest digit first, in the ten thousands place.",
        "misconceptionId": "G6-PLACEVALUE:d17-C"
      },
      {
        "text": "\\(98\\,765\\)",
        "correct": true,
        "feedback": "Correct. Put the biggest digit in the biggest place and never repeat one: \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\) gives \\(98\\,765\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d17-A",
        "description": "Chose \\(99\\,999\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the greatest \\(5\\)-digit number, \\(9\\) in every place, and ignored that all digits must differ.",
        "remediation": "A digit can be used only once, so after \\(9\\) comes \\(8\\), then \\(7\\), \\(6\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d17-B",
        "description": "Chose \\(10\\,234\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the smallest \\(5\\)-digit number with different digits, which answers for smallest.",
        "remediation": "The greatest starts with the biggest digits: \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\)."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d17-C",
        "description": "Chose \\(56\\,789\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote five different digits in ascending order, \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\).",
        "remediation": "Ascending order gives a small number; the greatest puts the biggest digit first, in the ten thousands place."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A plant makes \\(38\\,700\\) bicycles monthly. Which is a reasonable estimate for \\(21\\) months?",
    "options": [
      {
        "text": "about \\(80\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose about \\(80\\,000\\) bicycles. Rounded to \\(40\\,000\\) and \\(20\\), but multiplied by \\(2\\) instead of \\(20\\), dropping a zero: \\(40\\,000 × 2 = 80\\,000\\); \\(40\\,000 × 20 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-ROUND:d18-A"
      },
      {
        "text": "about \\(8\\,00\\,000\\) bicycles",
        "correct": true,
        "feedback": "Correct. \\(38\\,700\\) rounds to \\(40\\,000\\) and \\(21\\) rounds to \\(20\\), and \\(40\\,000 × 20 = 8\\,00\\,000\\); the exact product is \\(8\\,12\\,700\\)."
      },
      {
        "text": "about \\(12\\,00\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose about \\(12\\,00\\,000\\) bicycles. Rounded \\(21\\) up to \\(30\\) instead of to the nearest ten, \\(20\\): \\(40\\,000 × 30 = 12\\,00\\,000\\); \\(21\\) is nearer \\(20\\) than \\(30\\).",
        "misconceptionId": "G6-ROUND:d18-C"
      },
      {
        "text": "about \\(6\\,00\\,000\\) bicycles",
        "correct": false,
        "feedback": "Chose about \\(6\\,00\\,000\\) bicycles. Rounded \\(38\\,700\\) down to \\(30\\,000\\) by keeping only the first digit instead of up to \\(40\\,000\\): \\(30\\,000 × 20 = 6\\,00\\,000\\); \\(38\\,700\\) is nearer \\(40\\,000\\).",
        "misconceptionId": "G6-ROUND:d18-D"
      }
    ],
    "backward": "Estimating and approximating large numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d18-A",
        "description": "Chose about \\(80\\,000\\) bicycles",
        "rootCause": "Rounding or Significant Figures Error — Rounded to \\(40\\,000\\) and \\(20\\), but multiplied by \\(2\\) instead of \\(20\\), dropping a zero: \\(40\\,000 × 2 = 80\\,000\\); \\(40\\,000 × 20 = 8\\,00\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-C",
        "description": "Chose about \\(12\\,00\\,000\\) bicycles",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(21\\) up to \\(30\\) instead of to the nearest ten, \\(20\\): \\(40\\,000 × 30 = 12\\,00\\,000\\); \\(21\\) is nearer \\(20\\) than \\(30\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-D",
        "description": "Chose about \\(6\\,00\\,000\\) bicycles",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(38\\,700\\) down to \\(30\\,000\\) by keeping only the first digit instead of up to \\(40\\,000\\): \\(30\\,000 × 20 = 6\\,00\\,000\\); \\(38\\,700\\) is nearer \\(40\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "How many zeros appear in the numeral for \\(6\\) crore + \\(9\\) lakh + \\(40\\)?",
    "options": [
      {
        "text": "It has \\(5\\) zeros",
        "correct": true,
        "feedback": "Correct. \\(6\\,00\\,00\\,000 + 9\\,00\\,000 + 40 = 6\\,09\\,00\\,040\\), and its digits \\(6\\), \\(0\\), \\(9\\), \\(0\\), \\(0\\), \\(0\\), \\(4\\), \\(0\\) hold \\(5\\) zeros."
      },
      {
        "text": "It has \\(13\\) zeros",
        "correct": false,
        "feedback": "Chose It has \\(13\\) zeros. Added the zeros of each part, \\(7\\) in \\(6\\) crore, \\(5\\) in \\(9\\) lakh and \\(1\\) in \\(40\\), so \\(7 + 5 + 1 = 13\\). The parts share places, so the sum \\(6\\,09\\,00\\,040\\) has \\(8\\) digits and only \\(5\\) zeros.",
        "misconceptionId": "G6-SYSTEMS:d19-B"
      },
      {
        "text": "It has \\(7\\) zeros",
        "correct": false,
        "feedback": "Chose It has \\(7\\) zeros. Counted the zeros in \\(6\\) crore alone, \\(6\\,00\\,00\\,000\\), and ignored the other parts. Adding \\(9\\) lakh and \\(40\\) fills some of those places: \\(6\\,09\\,00\\,040\\) has \\(5\\) zeros.",
        "misconceptionId": "G6-SYSTEMS:d19-C"
      },
      {
        "text": "It has \\(4\\) zeros",
        "correct": false,
        "feedback": "Chose It has \\(4\\) zeros. Wrote \\(9\\) lakh straight after the crores, skipping the \\(0\\) for ten lakhs, giving \\(69\\,00\\,040\\) with \\(4\\) zeros. The numeral keeps that \\(0\\): \\(6\\,09\\,00\\,040\\) has \\(5\\) zeros.",
        "misconceptionId": "G6-SYSTEMS:d19-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d19-B",
        "description": "Chose It has \\(13\\) zeros",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Added the zeros of each part, \\(7\\) in \\(6\\) crore, \\(5\\) in \\(9\\) lakh and \\(1\\) in \\(40\\), so \\(7 + 5 + 1 = 13\\).",
        "remediation": "The parts share places, so the sum \\(6\\,09\\,00\\,040\\) has \\(8\\) digits and only \\(5\\) zeros."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-C",
        "description": "Chose It has \\(7\\) zeros",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted the zeros in \\(6\\) crore alone, \\(6\\,00\\,00\\,000\\), and ignored the other parts.",
        "remediation": "Adding \\(9\\) lakh and \\(40\\) fills some of those places: \\(6\\,09\\,00\\,040\\) has \\(5\\) zeros."
      },
      {
        "misconceptionId": "G6-SYSTEMS:d19-D",
        "description": "Chose It has \\(4\\) zeros",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote \\(9\\) lakh straight after the crores, skipping the \\(0\\) for ten lakhs, giving \\(69\\,00\\,040\\) with \\(4\\) zeros.",
        "remediation": "The numeral keeps that \\(0\\): \\(6\\,09\\,00\\,040\\) has \\(5\\) zeros."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(1\\,000\\) cartons hold \\(4\\,500\\) bulbs each. Total bulbs?",
    "options": [
      {
        "text": "\\(45\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(45\\,000\\) bulbs. Multiplied only the \\(45\\) by \\(1\\,000\\) and dropped the two zeros of \\(4\\,500\\): \\(45 × 1\\,000 = 45\\,000\\). The zeros stay: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d20-A"
      },
      {
        "text": "\\(4\\,50\\,00\\,000\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(4\\,50\\,00\\,000\\) bulbs. Wrote four zeros after \\(4\\,500\\), counting the four digits of \\(1\\,000\\): \\(4\\,500 × 10\\,000 = 4\\,50\\,00\\,000\\). Only its three zeros count: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:d20-B"
      },
      {
        "text": "\\(45\\,00\\,000\\) bulbs",
        "correct": true,
        "feedback": "Correct. Write three zeros after \\(4\\,500\\) and regroup: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\)."
      },
      {
        "text": "\\(40\\,00\\,500\\) bulbs",
        "correct": false,
        "feedback": "Chose \\(40\\,00\\,500\\) bulbs. Multiplied only the \\(4\\,000\\) by \\(1\\,000\\) and left the \\(500\\) alone: \\(4\\,000 × 1\\,000 = 40\\,00\\,000\\), then \\(40\\,00\\,000 + 500 = 40\\,00\\,500\\). The \\(500\\) is multiplied too: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), \\(100\\) and \\(1000\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:d20-A",
        "description": "Chose \\(45\\,000\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Multiplied only the \\(45\\) by \\(1\\,000\\) and dropped the two zeros of \\(4\\,500\\): \\(45 × 1\\,000 = 45\\,000\\).",
        "remediation": "The zeros stay: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:d20-B",
        "description": "Chose \\(4\\,50\\,00\\,000\\) bulbs",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Wrote four zeros after \\(4\\,500\\), counting the four digits of \\(1\\,000\\): \\(4\\,500 × 10\\,000 = 4\\,50\\,00\\,000\\).",
        "remediation": "Only its three zeros count: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-D",
        "description": "Chose \\(40\\,00\\,500\\) bulbs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(4\\,000\\) by \\(1\\,000\\) and left the \\(500\\) alone: \\(4\\,000 × 1\\,000 = 40\\,00\\,000\\), then \\(40\\,00\\,000 + 500 = 40\\,00\\,500\\).",
        "remediation": "The \\(500\\) is multiplied too: \\(4\\,500 × 1\\,000 = 45\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "Write nine crore eight thousand and fifty as a numeral.",
    "options": [
      {
        "text": "\\(9\\,08\\,050\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,08\\,050\\). Wrote the crore and then the thousand directly, \\(9\\) then \\(08\\,050\\), leaving out the \\(00\\) of the empty lakh group, so the \\(9\\) is only nine lakh: \\(9\\,08\\,050\\).",
        "misconceptionId": "G6-SYSTEMS:d21-A"
      },
      {
        "text": "\\(9\\,00\\,08\\,500\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,00\\,08\\,500\\). Put the \\(5\\) of fifty in the hundreds place, writing \\(500\\), but fifty is \\(5\\) tens: the last three digits are \\(050\\).",
        "misconceptionId": "G6-PLACEVALUE:d21-B"
      },
      {
        "text": "\\(9\\,00\\,80\\,050\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,00\\,80\\,050\\). Put the \\(8\\) of eight thousand in the ten thousands place, writing \\(80\\) thousand, but eight thousand is \\(8\\,000\\): the thousands group is \\(08\\).",
        "misconceptionId": "G6-PLACEVALUE:d21-C"
      },
      {
        "text": "\\(9\\,00\\,08\\,050\\)",
        "correct": true,
        "feedback": "Correct. Nine crore is \\(9\\,00\\,00\\,000\\), no lakh, eight thousand is \\(8\\,000\\) and fifty is \\(50\\): \\(9\\,00\\,08\\,050\\)."
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6, extended here past a million.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d21-A",
        "description": "Chose \\(9\\,08\\,050\\)",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote the crore and then the thousand directly, \\(9\\) then \\(08\\,050\\), leaving out the \\(00\\) of the empty lakh group, so the \\(9\\) is only nine lakh: \\(9\\,08\\,050\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d21-B",
        "description": "Chose \\(9\\,00\\,08\\,500\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(5\\) of fifty in the hundreds place, writing \\(500\\), but fifty is \\(5\\) tens: the last three digits are \\(050\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d21-C",
        "description": "Chose \\(9\\,00\\,80\\,050\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(8\\) of eight thousand in the ten thousands place, writing \\(80\\) thousand, but eight thousand is \\(8\\,000\\): the thousands group is \\(08\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Find the predecessor of the predecessor of \\(9\\,001\\).",
    "options": [
      {
        "text": "\\(9\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,000\\). Took the predecessor once, \\(9\\,001 − 1 = 9\\,000\\), and stopped. The second predecessor gives \\(9\\,000 − 1 = 8\\,999\\).",
        "misconceptionId": "G6-PROPERTY:d22-A"
      },
      {
        "text": "\\(9\\,003\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,003\\). Added \\(1\\) twice, \\(9\\,001 + 1 + 1 = 9\\,003\\), which finds successors. Two predecessors are \\(9\\,001 − 2 = 8\\,999\\).",
        "misconceptionId": "G6-PROPERTY:d22-B"
      },
      {
        "text": "\\(8\\,999\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\,001 − 1 = 9\\,000\\), then \\(9\\,000 − 1 = 8\\,999\\), borrowing through the zeros."
      },
      {
        "text": "\\(8\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,001\\). Took \\(1\\) from the thousands digit, \\(9 − 1 = 8\\), instead of \\(1\\) from the number. \\(9\\,001 − 1 = 9\\,000\\) and \\(9\\,000 − 1 = 8\\,999\\).",
        "misconceptionId": "G6-WRONGOP:d22-D"
      }
    ],
    "backward": "Ordering numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROPERTY:d22-A",
        "description": "Chose \\(9\\,000\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Took the predecessor once, \\(9\\,001 − 1 = 9\\,000\\), and stopped.",
        "remediation": "The second predecessor gives \\(9\\,000 − 1 = 8\\,999\\)."
      },
      {
        "misconceptionId": "G6-PROPERTY:d22-B",
        "description": "Chose \\(9\\,003\\)",
        "rootCause": "Property Rule Misapplied (Whole Numbers) — Added \\(1\\) twice, \\(9\\,001 + 1 + 1 = 9\\,003\\), which finds successors.",
        "remediation": "Two predecessors are \\(9\\,001 − 2 = 8\\,999\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d22-D",
        "description": "Chose \\(8\\,001\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(1\\) from the thousands digit, \\(9 − 1 = 8\\), instead of \\(1\\) from the number.",
        "remediation": "\\(9\\,001 − 1 = 9\\,000\\) and \\(9\\,000 − 1 = 8\\,999\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Using \\(8\\), \\(3\\), \\(6\\), \\(9\\), \\(1\\) once each, form the greatest even number.",
    "options": [
      {
        "text": "\\(98\\,316\\)",
        "correct": true,
        "feedback": "Correct. An even number must end in \\(8\\) or \\(6\\); ending in \\(6\\) keeps \\(8\\) in front, and \\(9\\), \\(8\\), \\(3\\), \\(1\\) in descending order before it gives \\(98\\,316\\)."
      },
      {
        "text": "\\(98\\,631\\)",
        "correct": false,
        "feedback": "Chose \\(98\\,631\\). Arranged the digits from greatest to smallest, \\(9\\), \\(8\\), \\(6\\), \\(3\\), \\(1\\), and ignored the word even. That number ends in \\(1\\), which is odd; an even number must end in \\(8\\) or \\(6\\).",
        "misconceptionId": "G6-PARITY:d23-B"
      },
      {
        "text": "\\(96\\,318\\)",
        "correct": false,
        "feedback": "Chose \\(96\\,318\\). Put the greatest even digit, \\(8\\), last and arranged the rest \\(9\\), \\(6\\), \\(3\\), \\(1\\) in descending order. That number is even but not greatest: ending in \\(6\\) lets \\(8\\) stay in the thousands place.",
        "misconceptionId": "G6-PARITY:d23-C"
      },
      {
        "text": "\\(98\\,136\\)",
        "correct": false,
        "feedback": "Chose \\(98\\,136\\). Took the greatest number, \\(98\\,631\\), and swapped its last digit \\(1\\) with the \\(6\\). That makes it even but moves the \\(6\\) down to the ones place and the \\(1\\) up to the hundreds, leaving a smaller number than \\(98\\,316\\).",
        "misconceptionId": "G6-DIGITORDER:d23-D"
      }
    ],
    "backward": "Place value in numbers up to a million, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:d23-B",
        "description": "Chose \\(98\\,631\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Arranged the digits from greatest to smallest, \\(9\\), \\(8\\), \\(6\\), \\(3\\), \\(1\\), and ignored the word even.",
        "remediation": "That number ends in \\(1\\), which is odd; an even number must end in \\(8\\) or \\(6\\)."
      },
      {
        "misconceptionId": "G6-PARITY:d23-C",
        "description": "Chose \\(96\\,318\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Put the greatest even digit, \\(8\\), last and arranged the rest \\(9\\), \\(6\\), \\(3\\), \\(1\\) in descending order.",
        "remediation": "That number is even but not greatest: ending in \\(6\\) lets \\(8\\) stay in the thousands place."
      },
      {
        "misconceptionId": "G6-DIGITORDER:d23-D",
        "description": "Chose \\(98\\,136\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Took the greatest number, \\(98\\,631\\), and swapped its last digit \\(1\\) with the \\(6\\).",
        "remediation": "That makes it even but moves the \\(6\\) down to the ones place and the \\(1\\) up to the hundreds, leaving a smaller number than \\(98\\,316\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Petrol stock: \\(14\\,60\\,000\\) litres. Sold \\(2\\,35\\,000\\) litres weekly for \\(4\\) weeks. Litres left?",
    "options": [
      {
        "text": "\\(6\\,20\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(6\\,20\\,000\\) litres of petrol. Multiplied \\(2\\,35\\,000\\) by \\(4\\) but forgot to carry the \\(1\\) from \\(3 × 4 + 2 = 14\\) into the lakh digit, getting \\(8\\,40\\,000\\) instead of \\(9\\,40\\,000\\); \\(14\\,60\\,000 − 8\\,40\\,000 = 6\\,20\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:d24-A"
      },
      {
        "text": "\\(5\\,20\\,000\\) litres of petrol",
        "correct": true,
        "feedback": "Correct. \\(2\\,35\\,000 × 4 = 9\\,40\\,000\\) litres sold, and \\(14\\,60\\,000 − 9\\,40\\,000 = 5\\,20\\,000\\) litres."
      },
      {
        "text": "\\(12\\,25\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(12\\,25\\,000\\) litres of petrol. Subtracted one week's sales and forgot to multiply by \\(4\\): \\(14\\,60\\,000 − 2\\,35\\,000 = 12\\,25\\,000\\).",
        "misconceptionId": "G6-OTHER:d24-C"
      },
      {
        "text": "\\(7\\,55\\,000\\) litres of petrol",
        "correct": false,
        "feedback": "Chose \\(7\\,55\\,000\\) litres of petrol. Multiplied \\(2\\,35\\,000\\) by \\(3\\) instead of \\(4\\), counting only \\(3\\) weeks: \\(2\\,35\\,000 × 3 = 7\\,05\\,000\\) and \\(14\\,60\\,000 − 7\\,05\\,000 = 7\\,55\\,000\\).",
        "misconceptionId": "G6-COUNT:d24-D"
      }
    ],
    "backward": "Multiplying and dividing by a single-digit number, from Stage 6, extended here past four digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:d24-A",
        "description": "Chose \\(6\\,20\\,000\\) litres of petrol",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Multiplied \\(2\\,35\\,000\\) by \\(4\\) but forgot to carry the \\(1\\) from \\(3 × 4 + 2 = 14\\) into the lakh digit, getting \\(8\\,40\\,000\\) instead of \\(9\\,40\\,000\\); \\(14\\,60\\,000 − 8\\,40\\,000 = 6\\,20\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-OTHER:d24-C",
        "description": "Chose \\(12\\,25\\,000\\) litres of petrol",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted one week's sales and forgot to multiply by \\(4\\): \\(14\\,60\\,000 − 2\\,35\\,000 = 12\\,25\\,000\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COUNT:d24-D",
        "description": "Chose \\(7\\,55\\,000\\) litres of petrol",
        "rootCause": "Counting Off-By-One — Multiplied \\(2\\,35\\,000\\) by \\(3\\) instead of \\(4\\), counting only \\(3\\) weeks: \\(2\\,35\\,000 × 3 = 7\\,05\\,000\\) and \\(14\\,60\\,000 − 7\\,05\\,000 = 7\\,55\\,000\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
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
    "question": "How many zeros appear in \\(7\\) crore + \\(2\\) lakh + \\(50\\) thousand + \\(9\\)?",
    "options": [
      {
        "text": "It has \\(3\\) zeros",
        "correct": false,
        "feedback": "Chose It has \\(3\\) zeros. Wrote \\(2\\) lakh straight after \\(7\\) crore, skipping the \\(0\\) for ten lakhs, giving \\(72\\,50\\,009\\) with \\(3\\) zeros. The \\(0\\) stays: \\(7\\,02\\,50\\,009\\) has \\(4\\) zeros.",
        "misconceptionId": "G6-SYSTEMS:r1-A"
      },
      {
        "text": "It has \\(4\\) zeros",
        "correct": true,
        "feedback": "Correct. \\(7\\,00\\,00\\,000 + 2\\,00\\,000 + 50\\,000 + 9 = 7\\,02\\,50\\,009\\), and its digits \\(7\\), \\(0\\), \\(2\\), \\(5\\), \\(0\\), \\(0\\), \\(0\\), \\(9\\) hold \\(4\\) zeros."
      },
      {
        "text": "It has no zeros",
        "correct": false,
        "feedback": "Chose It has no zeros. Joined the digits \\(7\\), \\(2\\), \\(5\\) and \\(9\\) side by side, as \\(7\\,259\\), with no zeros at all. Every empty place needs a \\(0\\), so \\(7\\,02\\,50\\,009\\) has \\(4\\) zeros.",
        "misconceptionId": "G6-OTHER:r1-C"
      },
      {
        "text": "It has \\(5\\) zeros",
        "correct": false,
        "feedback": "Chose It has \\(5\\) zeros. Read \\(50\\) thousand as \\(5\\) lakh and added \\(7\\,00\\,00\\,000 + 2\\,00\\,000 + 5\\,00\\,000 + 9 = 7\\,07\\,00\\,009\\), which has \\(5\\) zeros. \\(50\\) thousand is \\(5\\) ten thousands, so the sum is \\(7\\,02\\,50\\,009\\) with \\(4\\) zeros.",
        "misconceptionId": "G6-SYSTEMS:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the zeros that hold empty places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r1-A",
        "description": "Chose It has \\(3\\) zeros",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Wrote \\(2\\) lakh straight after \\(7\\) crore, skipping the \\(0\\) for ten lakhs, giving \\(72\\,50\\,009\\) with \\(3\\) zeros.",
        "remediation": "The \\(0\\) stays: \\(7\\,02\\,50\\,009\\) has \\(4\\) zeros."
      },
      {
        "misconceptionId": "G6-OTHER:r1-C",
        "description": "Chose It has no zeros",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the digits \\(7\\), \\(2\\), \\(5\\) and \\(9\\) side by side, as \\(7\\,259\\), with no zeros at all.",
        "remediation": "Every empty place needs a \\(0\\), so \\(7\\,02\\,50\\,009\\) has \\(4\\) zeros."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r1-D",
        "description": "Chose It has \\(5\\) zeros",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Read \\(50\\) thousand as \\(5\\) lakh and added \\(7\\,00\\,00\\,000 + 2\\,00\\,000 + 5\\,00\\,000 + 9 = 7\\,07\\,00\\,009\\), which has \\(5\\) zeros.",
        "remediation": "\\(50\\) thousand is \\(5\\) ten thousands, so the sum is \\(7\\,02\\,50\\,009\\) with \\(4\\) zeros."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "\\(6\\,300\\) pages a day for \\(10\\,000\\) days. How many pages?",
    "options": [
      {
        "text": "\\(6\\,30\\,10\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(6\\,30\\,10\\,000\\) pages. Multiplied correctly and then added the \\(10\\,000\\) on top: \\(6\\,30\\,00\\,000 + 10\\,000 = 6\\,30\\,10\\,000\\). The \\(10\\,000\\) is only the multiplier, so the total stays \\(6\\,30\\,00\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(63\\,00\\,000\\) pages",
        "correct": false,
        "feedback": "Chose \\(63\\,00\\,000\\) pages. Took \\(10\\,000\\) days for a thousand, so used \\(6\\,300 × 1\\,000 = 63\\,00\\,000\\). Ten thousand has four zeros, not three: \\(6\\,300 × 10\\,000 = 6\\,30\\,00\\,000\\).",
        "misconceptionId": "G6-POW10:r2-B"
      },
      {
        "text": "\\(16\\,300\\) pages",
        "correct": false,
        "feedback": "Chose \\(16\\,300\\) pages. Added the days to the daily pages instead of multiplying: \\(6\\,300 + 10\\,000 = 16\\,300\\). Pages each day for \\(10\\,000\\) days is \\(6\\,300 × 10\\,000 = 6\\,30\\,00\\,000\\).",
        "misconceptionId": "G6-OPSWAP:r2-C"
      },
      {
        "text": "\\(6\\,30\\,00\\,000\\) pages",
        "correct": true,
        "feedback": "Correct. Write four zeros after \\(6\\,300\\) and regroup: \\(6\\,300 × 10\\,000 = 6\\,30\\,00\\,000\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a count that ends in zeros by a power of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r2-A",
        "description": "Chose \\(6\\,30\\,10\\,000\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied correctly and then added the \\(10\\,000\\) on top: \\(6\\,30\\,00\\,000 + 10\\,000 = 6\\,30\\,10\\,000\\).",
        "remediation": "The \\(10\\,000\\) is only the multiplier, so the total stays \\(6\\,30\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:r2-B",
        "description": "Chose \\(63\\,00\\,000\\) pages",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Took \\(10\\,000\\) days for a thousand, so used \\(6\\,300 × 1\\,000 = 63\\,00\\,000\\).",
        "remediation": "Ten thousand has four zeros, not three: \\(6\\,300 × 10\\,000 = 6\\,30\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r2-C",
        "description": "Chose \\(16\\,300\\) pages",
        "rootCause": "Wrong Operation Substituted — Added the days to the daily pages instead of multiplying: \\(6\\,300 + 10\\,000 = 16\\,300\\).",
        "remediation": "Pages each day for \\(10\\,000\\) days is \\(6\\,300 × 10\\,000 = 6\\,30\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A state has four crore twenty thousand and six people. Write the count.",
    "options": [
      {
        "text": "\\(40\\,20\\,006\\) people",
        "correct": false,
        "feedback": "Chose \\(40\\,20\\,006\\) people. Counted a crore as ten lakh, so four crore became \\(40\\) lakh, but a crore is \\(100\\) lakh: four crore is \\(4\\,00\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r3-A"
      },
      {
        "text": "\\(4\\,00\\,00\\,026\\) people",
        "correct": false,
        "feedback": "Chose \\(4\\,00\\,00\\,026\\) people. Joined twenty and six into \\(26\\) because of the word and, leaving out the word thousand: \\(4\\,00\\,00\\,000 + 26 = 4\\,00\\,00\\,026\\), but twenty belongs to the thousand group.",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(4\\,00\\,20\\,006\\) people",
        "correct": true,
        "feedback": "Correct. Four crore is \\(4\\,00\\,00\\,000\\), no lakh, twenty thousand is \\(20\\,000\\) and six is \\(6\\): \\(4\\,00\\,20\\,006\\) people."
      },
      {
        "text": "\\(4\\,20\\,00\\,006\\) people",
        "correct": false,
        "feedback": "Chose \\(4\\,20\\,00\\,006\\) people. Named twenty as twenty lakh, so the \\(2\\) lands in the ten lakhs, but the number says twenty thousand, which is \\(20\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a numeral with an empty lakh group from words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r3-A",
        "description": "Chose \\(40\\,20\\,006\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted a crore as ten lakh, so four crore became \\(40\\) lakh, but a crore is \\(100\\) lakh: four crore is \\(4\\,00\\,00\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose \\(4\\,00\\,00\\,026\\) people",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Joined twenty and six into \\(26\\) because of the word and, leaving out the word thousand: \\(4\\,00\\,00\\,000 + 26 = 4\\,00\\,00\\,026\\), but twenty belongs to the thousand group.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r3-D",
        "description": "Chose \\(4\\,20\\,00\\,006\\) people",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Named twenty as twenty lakh, so the \\(2\\) lands in the ten lakhs, but the number says twenty thousand, which is \\(20\\,000\\).",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Which ledger page is two before page \\(7\\,001\\)?",
    "options": [
      {
        "text": "page \\(6\\,999\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\,001 − 1 = 7\\,000\\), then \\(7\\,000 − 1 = 6\\,999\\), borrowing through the zeros."
      },
      {
        "text": "page \\(6\\,900\\)",
        "correct": false,
        "feedback": "Chose page \\(6\\,900\\). Borrowed from the hundreds only, which takes off \\(100\\): \\(7\\,000 − 100 = 6\\,900\\). The borrow runs through every \\(0\\): \\(7\\,000 − 1 = 6\\,999\\).",
        "misconceptionId": "G6-BORROW:r4-B"
      },
      {
        "text": "page \\(7\\,000\\)",
        "correct": false,
        "feedback": "Chose page \\(7\\,000\\). Went back one page, \\(7\\,001 − 1 = 7\\,000\\), and stopped. Two pages back: \\(7\\,000 − 1 = 6\\,999\\).",
        "misconceptionId": "G6-OTHER:r4-C"
      },
      {
        "text": "page \\(6\\,998\\)",
        "correct": false,
        "feedback": "Chose page \\(6\\,998\\). Counted page \\(7\\,001\\) itself as the first of the two, so went back three pages: \\(7\\,001 − 3 = 6\\,998\\). Two pages back is \\(7\\,001 − 2 = 6\\,999\\).",
        "misconceptionId": "G6-COUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking the predecessor twice across a boundary.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:r4-B",
        "description": "Chose page \\(6\\,900\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed from the hundreds only, which takes off \\(100\\): \\(7\\,000 − 100 = 6\\,900\\).",
        "remediation": "The borrow runs through every \\(0\\): \\(7\\,000 − 1 = 6\\,999\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r4-C",
        "description": "Chose page \\(7\\,000\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Went back one page, \\(7\\,001 − 1 = 7\\,000\\), and stopped.",
        "remediation": "Two pages back: \\(7\\,000 − 1 = 6\\,999\\)."
      },
      {
        "misconceptionId": "G6-COUNT:r4-D",
        "description": "Chose page \\(6\\,998\\)",
        "rootCause": "Counting Off-By-One — Counted page \\(7\\,001\\) itself as the first of the two, so went back three pages: \\(7\\,001 − 3 = 6\\,998\\).",
        "remediation": "Two pages back is \\(7\\,001 − 2 = 6\\,999\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Using \\(2\\), \\(7\\), \\(4\\), \\(1\\), \\(5\\) once each, form the greatest even number.",
    "options": [
      {
        "text": "\\(75\\,421\\)",
        "correct": false,
        "feedback": "Chose \\(75\\,421\\). Arranged the digits from greatest to smallest, \\(7\\), \\(5\\), \\(4\\), \\(2\\), \\(1\\), and ignored the word even. That number ends in \\(1\\), which is odd; an even number must end in \\(2\\) or \\(4\\).",
        "misconceptionId": "G6-PARITY:r5-A"
      },
      {
        "text": "\\(75\\,412\\)",
        "correct": true,
        "feedback": "Correct. An even number ends in \\(2\\) or \\(4\\); ending in \\(2\\) keeps \\(4\\) in front, and \\(7\\), \\(5\\), \\(4\\), \\(1\\) in descending order before it gives \\(75\\,412\\)."
      },
      {
        "text": "\\(27\\,541\\)",
        "correct": false,
        "feedback": "Chose \\(27\\,541\\). Put the even digit \\(2\\) first, then arranged the rest \\(7\\), \\(5\\), \\(4\\), \\(1\\) in descending order. The last digit decides whether a number is even; the first digit is best kept as \\(7\\) to make the number greatest.",
        "misconceptionId": "G6-PARITY:r5-C"
      },
      {
        "text": "\\(14\\,572\\)",
        "correct": false,
        "feedback": "Chose \\(14\\,572\\). Put the even digit \\(2\\) last and arranged the other digits \\(1\\), \\(4\\), \\(5\\), \\(7\\) in ascending order. Ascending order puts small digits in the big places; the greatest number puts \\(7\\) in the ten thousands place.",
        "misconceptionId": "G6-PARITY:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for forming the greatest even number from given digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r5-A",
        "description": "Chose \\(75\\,421\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Arranged the digits from greatest to smallest, \\(7\\), \\(5\\), \\(4\\), \\(2\\), \\(1\\), and ignored the word even.",
        "remediation": "That number ends in \\(1\\), which is odd; an even number must end in \\(2\\) or \\(4\\)."
      },
      {
        "misconceptionId": "G6-PARITY:r5-C",
        "description": "Chose \\(27\\,541\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Put the even digit \\(2\\) first, then arranged the rest \\(7\\), \\(5\\), \\(4\\), \\(1\\) in descending order.",
        "remediation": "The last digit decides whether a number is even; the first digit is best kept as \\(7\\) to make the number greatest."
      },
      {
        "misconceptionId": "G6-PARITY:r5-D",
        "description": "Chose \\(14\\,572\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Put the even digit \\(2\\) last and arranged the other digits \\(1\\), \\(4\\), \\(5\\), \\(7\\) in ascending order.",
        "remediation": "Ascending order puts small digits in the big places; the greatest number puts \\(7\\) in the ten thousands place."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "Stock \\(9\\,50\\,000\\) tablets. Shipped \\(1\\,35\\,000\\) daily for \\(5\\) days. Tablets left?",
    "options": [
      {
        "text": "\\(2\\,75\\,000\\) tablets",
        "correct": true,
        "feedback": "Correct. \\(1\\,35\\,000 × 5 = 6\\,75\\,000\\) tablets shipped, and \\(9\\,50\\,000 − 6\\,75\\,000 = 2\\,75\\,000\\) tablets."
      },
      {
        "text": "\\(3\\,95\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose \\(3\\,95\\,000\\) tablets. Multiplied \\(1\\,35\\,000\\) by \\(5\\) without carrying, getting \\(5\\,55\\,000\\) instead of \\(6\\,75\\,000\\); \\(9\\,50\\,000 − 5\\,55\\,000 = 3\\,95\\,000\\).",
        "misconceptionId": "G6-CARRY:r6-B"
      },
      {
        "text": "\\(16\\,25\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose \\(16\\,25\\,000\\) tablets. Added the \\(6\\,75\\,000\\) shipped to the stock instead of taking it away: \\(9\\,50\\,000 + 6\\,75\\,000 = 16\\,25\\,000\\).",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "\\(3\\,25\\,000\\) tablets",
        "correct": false,
        "feedback": "Chose \\(3\\,25\\,000\\) tablets. Multiplied \\(1\\,35\\,000\\) by \\(5\\) to get \\(6\\,75\\,000\\) but then subtracted the smaller digit from the larger in each column: \\(9 − 6 = 3\\), \\(7 − 5 = 2\\) and \\(5 − 0 = 5\\) give \\(3\\,25\\,000\\).",
        "misconceptionId": "G6-BORROW:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what is left after repeated sales.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:r6-B",
        "description": "Chose \\(3\\,95\\,000\\) tablets",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(1\\,35\\,000\\) by \\(5\\) without carrying, getting \\(5\\,55\\,000\\) instead of \\(6\\,75\\,000\\); \\(9\\,50\\,000 − 5\\,55\\,000 = 3\\,95\\,000\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose \\(16\\,25\\,000\\) tablets",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\,75\\,000\\) shipped to the stock instead of taking it away: \\(9\\,50\\,000 + 6\\,75\\,000 = 16\\,25\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BORROW:r6-D",
        "description": "Chose \\(3\\,25\\,000\\) tablets",
        "rootCause": "Borrowing Error in Subtraction — Multiplied \\(1\\,35\\,000\\) by \\(5\\) to get \\(6\\,75\\,000\\) but then subtracted the smaller digit from the larger in each column: \\(9 − 6 = 3\\), \\(7 − 5 = 2\\) and \\(5 − 0 = 5\\) give \\(3\\,25\\,000\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Place value and expanded form",
    "question": "In \\(5\\,38\\,90\\,214\\), how much is the digit \\(8\\) worth?",
    "options": [
      {
        "text": "eight hundred",
        "correct": false,
        "feedback": "Chose eight hundred. Counted from the left-hand end, \\(5\\) as ones, \\(3\\) as tens, \\(8\\) as hundreds, and valued the \\(8\\) at \\(8 × 100 = 800\\). From the right, the \\(8\\) is the 6th digit, in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-COUNT:r7-A"
      },
      {
        "text": "eight",
        "correct": false,
        "feedback": "Chose eight. Gave the face of the digit without its place. The \\(8\\) stands in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-INCOMPLETE:r7-B"
      },
      {
        "text": "eighty lakh",
        "correct": false,
        "feedback": "Chose eighty lakh. Counted one place too far left, giving the \\(8\\) the ten lakhs place, so \\(8 × 10\\,00\\,000 = 80\\,00\\,000\\). The \\(8\\) is in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\).",
        "misconceptionId": "G6-SYSTEMS:r7-C"
      },
      {
        "text": "eight lakh",
        "correct": true,
        "feedback": "Correct. The \\(8\\) is the 6th digit from the right, in the lakhs place, so it is worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\), which is eight lakh."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the worth of a digit at its place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r7-A",
        "description": "Chose eight hundred",
        "rootCause": "Counting Off-By-One — Counted from the left-hand end, \\(5\\) as ones, \\(3\\) as tens, \\(8\\) as hundreds, and valued the \\(8\\) at \\(8 × 100 = 800\\).",
        "remediation": "From the right, the \\(8\\) is the 6th digit, in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r7-B",
        "description": "Chose eight",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the face of the digit without its place.",
        "remediation": "The \\(8\\) stands in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r7-C",
        "description": "Chose eighty lakh",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Counted one place too far left, giving the \\(8\\) the ten lakhs place, so \\(8 × 10\\,00\\,000 = 80\\,00\\,000\\).",
        "remediation": "The \\(8\\) is in the lakhs place, worth \\(8 × 1\\,00\\,000 = 8\\,00\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Powers of ten",
    "question": "Multiplying \\(3\\,075\\) by ten thousand moves every digit how far?",
    "options": [
      {
        "text": "Ten thousand places to the left",
        "correct": false,
        "feedback": "Chose Ten thousand places to the left. Took the multiplier itself as the number of places to move. The number of places is the number of zeros in \\(10\\,000\\), which is four: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\).",
        "misconceptionId": "G6-POW10:r8-A"
      },
      {
        "text": "One place to the left",
        "correct": false,
        "feedback": "Chose One place to the left. Added up the digits of \\(10\\,000\\), \\(1 + 0 + 0 + 0 + 0 = 1\\), and moved that many places. The zeros are what count, and there are four: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\).",
        "misconceptionId": "G6-POW10:r8-B"
      },
      {
        "text": "Four places to the left",
        "correct": true,
        "feedback": "Correct. Ten thousand has four zeros, so each digit moves four places left: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\)."
      },
      {
        "text": "Four places to the right",
        "correct": false,
        "feedback": "Chose Four places to the right. Moved each digit right, which is the move for dividing by ten thousand. Multiplying moves them left: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\).",
        "misconceptionId": "G6-POW10:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving digits when multiplying by \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POW10:r8-A",
        "description": "Chose Ten thousand places to the left",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Took the multiplier itself as the number of places to move.",
        "remediation": "The number of places is the number of zeros in \\(10\\,000\\), which is four: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:r8-B",
        "description": "Chose One place to the left",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Added up the digits of \\(10\\,000\\), \\(1 + 0 + 0 + 0 + 0 = 1\\), and moved that many places.",
        "remediation": "The zeros are what count, and there are four: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\)."
      },
      {
        "misconceptionId": "G6-POW10:r8-D",
        "description": "Chose Four places to the right",
        "rootCause": "Power-of-Ten Shift Miscounted (Zeros Added or Removed) — Moved each digit right, which is the move for dividing by ten thousand.",
        "remediation": "Multiplying moves them left: \\(3\\,075 × 10\\,000 = 3\\,07\\,50\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The two systems: Indian and international",
    "question": "A roll has \\(62481350\\) voters. Place the commas, Indian system.",
    "options": [
      {
        "text": "\\(62\\,48\\,1350\\) voters",
        "correct": false,
        "feedback": "Chose \\(62\\,48\\,1350\\) voters. Placed the first comma after four digits from the right, then pairs, so every later comma shifts: the first group from the right is three digits.",
        "misconceptionId": "G6-SYSTEMS:r9-A"
      },
      {
        "text": "\\(624\\,81\\,35\\,0\\) voters",
        "correct": false,
        "feedback": "Chose \\(624\\,81\\,35\\,0\\) voters. Took three digits at the left end and then pairs, \\(624\\), \\(81\\), \\(35\\) and \\(0\\), but the three-digit group belongs at the right end.",
        "misconceptionId": "G6-PAIRS:r9-B"
      },
      {
        "text": "\\(62\\,481\\,350\\) voters",
        "correct": false,
        "feedback": "Chose \\(62\\,481\\,350\\) voters. Grouped the digits in threes from the right, which is the international rule: the Indian rule takes three digits, then pairs.",
        "misconceptionId": "G6-SYSTEMS:r9-C"
      },
      {
        "text": "\\(6\\,24\\,81\\,350\\) voters",
        "correct": true,
        "feedback": "Correct. From the right take \\(350\\), then pairs \\(81\\), \\(24\\) and the last digit \\(6\\): \\(6\\,24\\,81\\,350\\) voters."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing Indian commas in a numeral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SYSTEMS:r9-A",
        "description": "Chose \\(62\\,48\\,1350\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Placed the first comma after four digits from the right, then pairs, so every later comma shifts: the first group from the right is three digits.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      },
      {
        "misconceptionId": "G6-PAIRS:r9-B",
        "description": "Chose \\(624\\,81\\,35\\,0\\) voters",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took three digits at the left end and then pairs, \\(624\\), \\(81\\), \\(35\\) and \\(0\\), but the three-digit group belongs at the right end.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-SYSTEMS:r9-C",
        "description": "Chose \\(62\\,481\\,350\\) voters",
        "rootCause": "Comma Grouping Mixed Up (Indian and International Systems) — Grouped the digits in threes from the right, which is the international rule: the Indian rule takes three digits, then pairs.",
        "remediation": "Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Whole numbers and their properties",
    "question": "Marks every \\(20\\) from \\(3\\,100\\). Which number is \\(4\\) steps from \\(3\\,100\\)?",
    "options": [
      {
        "text": "\\(3\\,108\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,108\\). Multiplied \\(4\\) by the \\(2\\) in \\(20\\) and added: \\(4 × 2 = 8\\) and \\(3\\,100 + 8 = 3\\,108\\). The spacing is the whole \\(20\\), so \\(4 × 20 = 80\\) and \\(3\\,100 + 80 = 3\\,180\\).",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(3\\,184\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,184\\). Added the \\(80\\) and then the \\(4\\) steps as well: \\(3\\,100 + 80 + 4 = 3\\,184\\). The \\(4\\) steps are already counted in \\(4 × 20 = 80\\), so \\(3\\,100 + 80 = 3\\,180\\).",
        "misconceptionId": "G6-STEPCOUNT:r10-B"
      },
      {
        "text": "\\(3\\,180\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) steps of \\(20\\) add \\(4 × 20 = 80\\), and \\(3\\,100 + 80 = 3\\,180\\)."
      },
      {
        "text": "\\(3\\,900\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,900\\). Worked \\(4 × 20 = 80\\) and wrote it as \\(8\\) hundreds: \\(3\\,100 + 800 = 3\\,900\\). \\(80\\) is \\(8\\) tens, so \\(3\\,100 + 80 = 3\\,180\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number a given count of steps along a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(3\\,108\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(4\\) by the \\(2\\) in \\(20\\) and added: \\(4 × 2 = 8\\) and \\(3\\,100 + 8 = 3\\,108\\).",
        "remediation": "The spacing is the whole \\(20\\), so \\(4 × 20 = 80\\) and \\(3\\,100 + 80 = 3\\,180\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r10-B",
        "description": "Chose \\(3\\,184\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the \\(80\\) and then the \\(4\\) steps as well: \\(3\\,100 + 80 + 4 = 3\\,184\\).",
        "remediation": "The \\(4\\) steps are already counted in \\(4 × 20 = 80\\), so \\(3\\,100 + 80 = 3\\,180\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(3\\,900\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Worked \\(4 × 20 = 80\\) and wrote it as \\(8\\) hundreds: \\(3\\,100 + 800 = 3\\,900\\).",
        "remediation": "\\(80\\) is \\(8\\) tens, so \\(3\\,100 + 80 = 3\\,180\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which is the greatest \\(5\\)-digit number with all digits odd and different?",
    "options": [
      {
        "text": "\\(98\\,765\\)",
        "correct": false,
        "feedback": "Chose \\(98\\,765\\). Wrote the greatest \\(5\\)-digit number with different digits, \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\), and ignored the word odd. The digits \\(8\\) and \\(6\\) are even; only \\(9\\), \\(7\\), \\(5\\), \\(3\\), \\(1\\) are odd.",
        "misconceptionId": "G6-PARITY:r11-A"
      },
      {
        "text": "\\(97\\,531\\)",
        "correct": true,
        "feedback": "Correct. The only odd digits are \\(9\\), \\(7\\), \\(5\\), \\(3\\), \\(1\\); biggest in the biggest place gives \\(97\\,531\\)."
      },
      {
        "text": "\\(86\\,420\\)",
        "correct": false,
        "feedback": "Chose \\(86\\,420\\). Wrote the greatest even digits in descending order, \\(8\\), \\(6\\), \\(4\\), \\(2\\), \\(0\\), which mixes up odd and even. Odd digits end in \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), and the greatest start is \\(9\\).",
        "misconceptionId": "G6-PARITY:r11-C"
      },
      {
        "text": "\\(13\\,579\\)",
        "correct": false,
        "feedback": "Chose \\(13\\,579\\). Wrote the five odd digits in ascending order, \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\). Ascending order gives the smallest number; the greatest puts \\(9\\) in the ten thousands place.",
        "misconceptionId": "G6-PARITY:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the greatest \\(5\\)-digit number with different digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r11-A",
        "description": "Chose \\(98\\,765\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Wrote the greatest \\(5\\)-digit number with different digits, \\(9\\), \\(8\\), \\(7\\), \\(6\\), \\(5\\), and ignored the word odd.",
        "remediation": "The digits \\(8\\) and \\(6\\) are even; only \\(9\\), \\(7\\), \\(5\\), \\(3\\), \\(1\\) are odd."
      },
      {
        "misconceptionId": "G6-PARITY:r11-C",
        "description": "Chose \\(86\\,420\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Wrote the greatest even digits in descending order, \\(8\\), \\(6\\), \\(4\\), \\(2\\), \\(0\\), which mixes up odd and even.",
        "remediation": "Odd digits end in \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), and the greatest start is \\(9\\)."
      },
      {
        "misconceptionId": "G6-PARITY:r11-D",
        "description": "Chose \\(13\\,579\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Wrote the five odd digits in ascending order, \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\).",
        "remediation": "Ascending order gives the smallest number; the greatest puts \\(9\\) in the ten thousands place."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Large numbers in daily life",
    "question": "A district casts \\(61\\,800\\) votes each election. Reasonable estimate for \\(19\\) elections?",
    "options": [
      {
        "text": "about \\(12\\,00\\,000\\) votes",
        "correct": true,
        "feedback": "Correct. \\(61\\,800\\) rounds to \\(60\\,000\\) and \\(19\\) rounds to \\(20\\), and \\(60\\,000 × 20 = 12\\,00\\,000\\); the exact product is \\(11\\,74\\,200\\)."
      },
      {
        "text": "about \\(14\\,00\\,000\\) votes",
        "correct": false,
        "feedback": "Chose about \\(14\\,00\\,000\\) votes. Rounded \\(61\\,800\\) up to \\(70\\,000\\) instead of to the nearest ten thousand, \\(60\\,000\\): \\(70\\,000 × 20 = 14\\,00\\,000\\); \\(61\\,800\\) is nearer \\(60\\,000\\).",
        "misconceptionId": "G6-ROUND:r12-B"
      },
      {
        "text": "about \\(60\\,020\\) votes",
        "correct": false,
        "feedback": "Chose about \\(60\\,020\\) votes. Added the rounded numbers instead of multiplying: \\(60\\,000 + 20 = 60\\,020\\); \\(60\\,000 × 20 = 12\\,00\\,000\\).",
        "misconceptionId": "G6-OPSWAP:r12-C"
      },
      {
        "text": "about \\(6\\,00\\,000\\) votes",
        "correct": false,
        "feedback": "Chose about \\(6\\,00\\,000\\) votes. Rounded \\(19\\) down to \\(10\\) by cutting the \\(9\\) instead of up to \\(20\\): \\(60\\,000 × 10 = 6\\,00\\,000\\); \\(19\\) is nearer \\(20\\).",
        "misconceptionId": "G6-ROUND:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a total from a monthly figure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r12-B",
        "description": "Chose about \\(14\\,00\\,000\\) votes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(61\\,800\\) up to \\(70\\,000\\) instead of to the nearest ten thousand, \\(60\\,000\\): \\(70\\,000 × 20 = 14\\,00\\,000\\); \\(61\\,800\\) is nearer \\(60\\,000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-OPSWAP:r12-C",
        "description": "Chose about \\(60\\,020\\) votes",
        "rootCause": "Wrong Operation Substituted — Added the rounded numbers instead of multiplying: \\(60\\,000 + 20 = 60\\,020\\); \\(60\\,000 × 20 = 12\\,00\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ROUND:r12-D",
        "description": "Chose about \\(6\\,00\\,000\\) votes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(19\\) down to \\(10\\) by cutting the \\(9\\) instead of up to \\(20\\): \\(60\\,000 × 10 = 6\\,00\\,000\\); \\(19\\) is nearer \\(20\\).",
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
  title: "Large Numbers — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Place value and expanded form, the Indian and international systems, comparing, ordering and rounding, powers of ten, whole numbers and their properties, and large numbers in daily life — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with numbers that run into lakhs and crores and questions that take two steps. It is untimed. Write your working on paper before you choose. Some questions use the Indian system of numeration and some use the international system; numerals are printed as written, so check the commas to see which one each uses.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
