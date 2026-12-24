// Factors, Multiples and Patterns — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch04-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch4FactorsMultiplesPatternsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-4-factors-multiples-patterns";
const CHAPTER_NAME = "Factors, Multiples and Patterns";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Odd and even numbers",
  "C2": "Multiples",
  "C3": "Divisibility rules",
  "C4": "Factors and square numbers",
  "C5": "Number sequences",
  "C6": "Patterns and testing statements"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Which of these statements about odd and even numbers is always true?",
    "options": [
      {
        "text": "The sum of two odd numbers is always odd.",
        "correct": false,
        "feedback": "Chose \"odd + odd is odd\". Assumed two odd numbers keep their oddness when added; \\(3 + 5 = 8\\) shows odd + odd is even.",
        "misconceptionId": "G4-PARITY:w1-A"
      },
      {
        "text": "The difference of two even numbers is always even.",
        "correct": true,
        "feedback": "Correct. Try \\(10 − 4 = 6\\) and \\(20 − 8 = 12\\): even − even is always even, because taking pairs away from pairs leaves pairs."
      },
      {
        "text": "The sum of an odd number and an even number is always even.",
        "correct": false,
        "feedback": "Chose \"odd + even is even\". Assumed the even number makes the whole sum even; \\(3 + 4 = 7\\) shows odd + even is odd.",
        "misconceptionId": "G4-PARITY:w1-C"
      },
      {
        "text": "The difference of two odd numbers is always odd.",
        "correct": false,
        "feedback": "Chose \"odd − odd is odd\". Assumed subtracting odd numbers leaves an odd answer; \\(9 − 5 = 4\\) shows odd − odd is even.",
        "misconceptionId": "G4-PARITY:w1-D"
      }
    ],
    "retryHint": "Test each statement with small numbers such as \\(3\\), \\(4\\), \\(5\\) and \\(6\\).",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w1-A",
        "description": "Chose The sum of two odd numbers is always odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed two odd numbers keep their oddness when added; \\(3 + 5 = 8\\) shows odd + odd is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-C",
        "description": "Chose The sum of an odd number and an even number is always even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed the even number makes the whole sum even; \\(3 + 4 = 7\\) shows odd + even is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-D",
        "description": "Chose The difference of two odd numbers is always odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed subtracting odd numbers leaves an odd answer; \\(9 − 5 = 4\\) shows odd − odd is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which number is both a square number and an even number?",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Checked only the square part, since \\(25 = 5 × 5\\), but \\(25\\) is odd. \\(36 = 6 × 6\\) and \\(36\\) is even.",
        "misconceptionId": "G4-PARITY:w2-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Checked only the even part, but no number times itself gives \\(18\\), so \\(18\\) is not square. \\(36 = 6 × 6\\) is.",
        "misconceptionId": "G4-PARITY:w2-B"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 6 × 6\\), so it is a square, and \\(36\\) ends in \\(6\\), so it is even."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Multiplied \\(3 × 3 × 3\\) to get \\(27\\), but a square uses two equal factors, and \\(27\\) is odd anyway. \\(36 = 6 × 6\\) and even.",
        "misconceptionId": "G4-PARITY:w2-D"
      }
    ],
    "retryHint": "First list the square numbers up to \\(100\\), then pick out the even ones.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w2-A",
        "description": "Chose \\(25\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Checked only the square part, since \\(25 = 5 × 5\\), but \\(25\\) is odd.",
        "remediation": "\\(36 = 6 × 6\\) and \\(36\\) is even."
      },
      {
        "misconceptionId": "G4-PARITY:w2-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Checked only the even part, but no number times itself gives \\(18\\), so \\(18\\) is not square.",
        "remediation": "\\(36 = 6 × 6\\) is."
      },
      {
        "misconceptionId": "G4-PARITY:w2-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Multiplied \\(3 × 3 × 3\\) to get \\(27\\), but a square uses two equal factors, and \\(27\\) is odd anyway.",
        "remediation": "\\(36 = 6 × 6\\) and even."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Meena lists every multiple of \\(100\\) bigger than \\(250\\) and smaller than \\(650\\). Which list is right?",
    "options": [
      {
        "text": "\\(300\\); \\(400\\); \\(500\\); \\(600\\)",
        "correct": true,
        "feedback": "Correct. Count in hundreds and keep those between \\(250\\) and \\(650\\): \\(300\\); \\(400\\); \\(500\\); \\(600\\)."
      },
      {
        "text": "\\(300\\); \\(400\\); \\(500\\)",
        "correct": false,
        "feedback": "Chose \\(300\\); \\(400\\); \\(500\\). Stopped at \\(500\\) and missed \\(600\\), which is also smaller than \\(650\\).",
        "misconceptionId": "G4-COMPARE:w3-B"
      },
      {
        "text": "\\(250\\); \\(350\\); \\(450\\); \\(550\\)",
        "correct": false,
        "feedback": "Chose \\(250\\); \\(350\\); \\(450\\); \\(550\\). Counted on in hundreds from \\(250\\) itself, but multiples of \\(100\\) end in \\(00\\): \\(300\\); \\(400\\); …",
        "misconceptionId": "G4-DIVTEST:w3-C"
      },
      {
        "text": "\\(300\\); \\(400\\); \\(500\\); \\(600\\); \\(700\\)",
        "correct": false,
        "feedback": "Chose \\(300\\); \\(400\\); \\(500\\); \\(600\\); \\(700\\). Included \\(700\\), but \\(700\\) is bigger than \\(650\\), so it is outside.",
        "misconceptionId": "G4-COMPARE:w3-D"
      }
    ],
    "retryHint": "Count in hundreds — \\(100\\); \\(200\\); \\(300\\); … — and keep only the numbers between \\(250\\) and \\(650\\).",
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:w3-B",
        "description": "Chose \\(300\\); \\(400\\); \\(500\\)",
        "rootCause": "Values Not Actually Compared — Stopped at \\(500\\) and missed \\(600\\), which is also smaller than \\(650\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-DIVTEST:w3-C",
        "description": "Chose \\(250\\); \\(350\\); \\(450\\); \\(550\\)",
        "rootCause": "Divisibility Test Misapplied — Counted on in hundreds from \\(250\\) itself, but multiples of \\(100\\) end in \\(00\\): \\(300\\); \\(400\\); ….",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-COMPARE:w3-D",
        "description": "Chose \\(300\\); \\(400\\); \\(500\\); \\(600\\); \\(700\\)",
        "rootCause": "Values Not Actually Compared — Included \\(700\\), but \\(700\\) is bigger than \\(650\\), so it is outside.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The pattern \\(8\\); \\(6\\); \\(4\\); \\(2\\); \\(0\\) keeps subtracting \\(2\\). Which number comes next?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Added \\(2\\), turning the pattern upward at zero; the number line continues downward: \\(0 − 2 = −2\\).",
        "misconceptionId": "G4-OTHER:w4-A"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Repeated the last term, stopping at zero; subtracting \\(2\\) again gives \\(0 − 2 = −2\\).",
        "misconceptionId": "G4-INCOMPLETE:w4-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). Subtracted \\(4\\), two steps at once: \\(0 − 2 − 2 = −4\\); one step gives \\(0 − 2 = −2\\).",
        "misconceptionId": "G4-STEPCOUNT:w4-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. Subtracting \\(2\\) from \\(0\\) goes below zero: \\(0 − 2 = −2\\)."
      }
    ],
    "retryHint": "Picture the number line and continue the same-sized step past zero.",
    "backward": "Negative numbers on the number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w4-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(2\\), turning the pattern upward at zero; the number line continues downward: \\(0 − 2 = −2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Repeated the last term, stopping at zero; subtracting \\(2\\) again gives \\(0 − 2 = −2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w4-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(4\\), two steps at once: \\(0 − 2 − 2 = −4\\); one step gives \\(0 − 2 = −2\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Padma needs a number that is divisible by \\(2\\) but not by \\(5\\). Which of these can she choose?",
    "options": [
      {
        "text": "\\(370\\)",
        "correct": false,
        "feedback": "Chose \\(370\\). Checked the test for \\(2\\) and stopped; \\(370\\) ends in \\(0\\), so it is also divisible by \\(5\\), which Padma must avoid. \\(374\\) is even and misses \\(0\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:w5-A"
      },
      {
        "text": "\\(377\\)",
        "correct": false,
        "feedback": "Chose \\(377\\). Avoided the endings \\(0\\) and \\(5\\) to escape the test for \\(5\\); that part works, but \\(377\\) ends in \\(7\\), an odd digit. \\(374\\) is even and misses \\(0\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:w5-B"
      },
      {
        "text": "\\(374\\)",
        "correct": true,
        "feedback": "Correct. \\(374\\) ends in \\(4\\), an even digit, so it is divisible by \\(2\\); it does not end in \\(0\\) or \\(5\\), so it is not divisible by \\(5\\)."
      },
      {
        "text": "\\(375\\)",
        "correct": false,
        "feedback": "Chose \\(375\\). Swapped the two conditions; \\(375\\) ends in \\(5\\), so it is divisible by \\(5\\) and is odd, the opposite of what Padma needs. \\(374\\) is even and misses \\(0\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:w5-D"
      }
    ],
    "retryHint": "First keep the options that pass the test for \\(2\\), then drop any that also pass the test for \\(5\\).",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:w5-A",
        "description": "Chose \\(370\\)",
        "rootCause": "Divisibility Test Misapplied — Checked the test for \\(2\\) and stopped; \\(370\\) ends in \\(0\\), so it is also divisible by \\(5\\), which Padma must avoid.",
        "remediation": "\\(374\\) is even and misses \\(0\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:w5-B",
        "description": "Chose \\(377\\)",
        "rootCause": "Divisibility Test Misapplied — Avoided the endings \\(0\\) and \\(5\\) to escape the test for \\(5\\); that part works, but \\(377\\) ends in \\(7\\), an odd digit.",
        "remediation": "\\(374\\) is even and misses \\(0\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:w5-D",
        "description": "Chose \\(375\\)",
        "rootCause": "Divisibility Test Misapplied — Swapped the two conditions; \\(375\\) ends in \\(5\\), so it is divisible by \\(5\\) and is odd, the opposite of what Padma needs.",
        "remediation": "\\(374\\) is even and misses \\(0\\) and \\(5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Sita strings beads marked \\(9\\); \\(2\\); \\(6\\); \\(4\\) over and over. What number is on the 25th bead?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(25 ÷ 4 = 6\\) remainder \\(1\\), so after \\(6\\) full groups the 25th bead is \\(1\\) bead into the next group: \\(9\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took the last bead of a full group; \\(24\\) beads make \\(6\\) full groups, so bead \\(25\\) starts a new group with \\(9\\).",
        "misconceptionId": "G4-REPEAT:w6-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted one bead past the remainder; remainder \\(1\\) means the 1st number of the group, which is \\(9\\).",
        "misconceptionId": "G4-REPEAT:w6-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Read the remainder \\(1\\) as the 3rd place in the group; remainder \\(1\\) points to the 1st number, which is \\(9\\).",
        "misconceptionId": "G4-REPEAT:w6-D"
      }
    ],
    "retryHint": "Divide \\(25\\) by \\(4\\) and use the remainder to count into the group \\(9\\); \\(2\\); \\(6\\); \\(4\\).",
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w6-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Took the last bead of a full group; \\(24\\) beads make \\(6\\) full groups, so bead \\(25\\) starts a new group with \\(9\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted one bead past the remainder; remainder \\(1\\) means the 1st number of the group, which is \\(9\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Read the remainder \\(1\\) as the 3rd place in the group; remainder \\(1\\) points to the 1st number, which is \\(9\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "□ stands for the missing digit. How many different digits can □ be so that \\(54\\)□ is divisible by \\(5\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Remembered only the ending \\(5\\); the ending \\(0\\) works too, so \\(540\\) and \\(545\\) are both multiples of \\(5\\), giving \\(2\\) digits.",
        "misconceptionId": "G4-DIVTEST:w7-A"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), so □ can be \\(0\\) or \\(5\\): \\(2\\) different digits."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Gave the digit \\(5\\) itself instead of counting the choices; the question asks how many digits work, and \\(0\\) and \\(5\\) both do, so the count is \\(2\\).",
        "misconceptionId": "G4-WRONGQ:w7-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted all ten digits from \\(0\\) to \\(9\\); only the endings \\(0\\) and \\(5\\) pass the test for \\(5\\), so just \\(2\\) digits work.",
        "misconceptionId": "G4-DIVTEST:w7-D"
      }
    ],
    "retryHint": "Try each digit from \\(0\\) to \\(9\\) in □, test the number for divisibility by \\(5\\), and count the digits that work.",
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:w7-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Remembered only the ending \\(5\\); the ending \\(0\\) works too, so \\(540\\) and \\(545\\) are both multiples of \\(5\\), giving \\(2\\) digits.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-WRONGQ:w7-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Value Reported — Gave the digit \\(5\\) itself instead of counting the choices; the question asks how many digits work, and \\(0\\) and \\(5\\) both do, so the count is \\(2\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-DIVTEST:w7-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Divisibility Test Misapplied — Counted all ten digits from \\(0\\) to \\(9\\); only the endings \\(0\\) and \\(5\\) pass the test for \\(5\\), so just \\(2\\) digits work.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Festival lights follow the group red; red; green again and again. How many of the first \\(20\\) lights are green?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added a green for the leftover lights, but the \\(2\\) lights after the full groups are red; red, so no green is added.",
        "misconceptionId": "G4-REPEAT:w8-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Counted the red lights; \\(6\\) groups of \\(2\\) reds plus \\(2\\) leftover reds makes \\(14\\), but the question asks for green.",
        "misconceptionId": "G4-WRONGQ:w8-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Gave the remainder from \\(20 ÷ 3\\) instead of counting greens; the remainder only describes the leftover lights.",
        "misconceptionId": "G4-REPEAT:w8-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(20 ÷ 3 = 6\\) remainder \\(2\\), so \\(6\\) full groups hold one green each, and the \\(2\\) leftover lights are both red: \\(6\\) greens."
      }
    ],
    "retryHint": "Divide \\(20\\) by \\(3\\); count one green for every full group, then check what the leftover lights are.",
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w8-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Added a green for the leftover lights, but the \\(2\\) lights after the full groups are red; red, so no green is added.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Value Reported — Counted the red lights; \\(6\\) groups of \\(2\\) reds plus \\(2\\) leftover reds makes \\(14\\), but the question asks for green.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-REPEAT:w8-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Gave the remainder from \\(20 ÷ 3\\) instead of counting greens; the remainder only describes the leftover lights.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Vijay adds \\(15\\) and \\(9\\), and then adds \\(6\\) more. Without working it out, is his total odd or even, and why?",
    "options": [
      {
        "text": "Even, because odd + odd is even, and adding even \\(6\\) keeps it even.",
        "correct": true,
        "feedback": "Correct. \\(15 + 9\\) is odd + odd, so it makes even \\(24\\); then \\(24 + 6\\) is even + even, which is even — the total is \\(30\\)."
      },
      {
        "text": "Odd, because a total of three numbers is always odd.",
        "correct": false,
        "feedback": "Chose \"three numbers make odd\". Counted the three numbers and took the parity from that count; parity comes from the numbers themselves — \\(15 + 9 + 6 = 30\\), which is even.",
        "misconceptionId": "G4-PARITY:d1-B"
      },
      {
        "text": "Even, because the last number added is \\(6\\), and the last number decides.",
        "correct": false,
        "feedback": "Chose \"the last number decides\". Took the parity from \\(6\\) alone; you must follow every step — \\(15 + 9 = 24\\) is even, and \\(24 + 6 = 30\\) stays even, which is the real reason.",
        "misconceptionId": "G4-PARITY:d1-C"
      },
      {
        "text": "Odd, because adding odd numbers always gives an odd total.",
        "correct": false,
        "feedback": "Chose \"odd numbers give odd totals\". Assumed \\(15\\) and \\(9\\) keep the total odd; odd + odd is even — \\(15 + 9 = 24\\) — and \\(24 + 6 = 30\\) is even.",
        "misconceptionId": "G4-PARITY:d1-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d1-B",
        "description": "Chose Odd, because a total of three numbers is always odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted the three numbers and took the parity from that count; parity comes from the numbers themselves — \\(15 + 9 + 6 = 30\\), which is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-C",
        "description": "Chose Even, because the last number added is \\(6\\), and the last number decides.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the parity from \\(6\\) alone; you must follow every step — \\(15 + 9 = 24\\) is even, and \\(24 + 6 = 30\\) stays even, which is the real reason.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-D",
        "description": "Chose Odd, because adding odd numbers always gives an odd total.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed \\(15\\) and \\(9\\) keep the total odd; odd + odd is even — \\(15 + 9 = 24\\) — and \\(24 + 6 = 30\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "I am a square number. I am bigger than \\(20\\) and smaller than \\(50\\). \\(6\\) is one of my factors. Which number am I?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Matched the size and factor clues, since \\(30\\) is bigger than \\(20\\) and \\(6 × 5 = 30\\), but skipped the square clue: no number times itself gives \\(30\\). \\(36 = 6 × 6\\) fits all three.",
        "misconceptionId": "G4-SQUARE:d2-A"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 6 × 6\\), so it is square, it is bigger than \\(20\\), and \\(6\\) is one of its factors."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Took the first square that came to mind, \\(16 = 4 × 4\\), but \\(16\\) is below \\(20\\) and \\(6\\) is not a factor of \\(16\\). The answer is \\(36 = 6 × 6\\).",
        "misconceptionId": "G4-SQUARE:d2-C"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Checked the square and size clues, since \\(25 = 5 × 5\\) and \\(25\\) is bigger than \\(20\\), but \\(6\\) is not a factor of \\(25\\). \\(36 = 6 × 6\\) has \\(6\\) as a factor.",
        "misconceptionId": "G4-SQUARE:d2-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:d2-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Square Number Confused — Matched the size and factor clues, since \\(30\\) is bigger than \\(20\\) and \\(6 × 5 = 30\\), but skipped the square clue: no number times itself gives \\(30\\).",
        "remediation": "\\(36 = 6 × 6\\) fits all three."
      },
      {
        "misconceptionId": "G4-SQUARE:d2-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Square Number Confused — Took the first square that came to mind, \\(16 = 4 × 4\\), but \\(16\\) is below \\(20\\) and \\(6\\) is not a factor of \\(16\\).",
        "remediation": "The answer is \\(36 = 6 × 6\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d2-D",
        "description": "Chose \\(25\\)",
        "rootCause": "Square Number Confused — Checked the square and size clues, since \\(25 = 5 × 5\\) and \\(25\\) is bigger than \\(20\\), but \\(6\\) is not a factor of \\(25\\).",
        "remediation": "\\(36 = 6 × 6\\) has \\(6\\) as a factor."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "I am a multiple of \\(50\\). I am bigger than \\(410\\) and smaller than \\(490\\). Which number am I?",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). Stopped at the multiple of \\(50\\) just below \\(410\\), but the number must be bigger than \\(410\\).",
        "misconceptionId": "G4-MULTIPLES:d3-A"
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). Went past the top; \\(500\\) is bigger than \\(490\\), not smaller, so it cannot be the number.",
        "misconceptionId": "G4-COMPARE:d3-B"
      },
      {
        "text": "\\(450\\)",
        "correct": true,
        "feedback": "Correct. Count in fifties: \\(400\\); \\(450\\); \\(500\\). Only \\(450\\) is bigger than \\(410\\) and smaller than \\(490\\)."
      },
      {
        "text": "\\(470\\)",
        "correct": false,
        "feedback": "Chose \\(470\\). Picked a multiple of \\(10\\) inside the range, but counting in fifties goes \\(450\\); \\(500\\), skipping \\(470\\).",
        "misconceptionId": "G4-MULTIPLES:d3-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d3-A",
        "description": "Chose \\(400\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Stopped at the multiple of \\(50\\) just below \\(410\\), but the number must be bigger than \\(410\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-COMPARE:d3-B",
        "description": "Chose \\(500\\)",
        "rootCause": "Values Not Actually Compared — Went past the top; \\(500\\) is bigger than \\(490\\), not smaller, so it cannot be the number.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d3-D",
        "description": "Chose \\(470\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Picked a multiple of \\(10\\) inside the range, but counting in fifties goes \\(450\\); \\(500\\), skipping \\(470\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The temperature was recorded every hour: \\(10\\); \\(6\\); \\(2\\); \\(−2\\). It falls by the same amount each hour. What is the next reading?",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). Subtracted \\(8\\), two hours of falling at once; one hour falls \\(4\\), so \\(−2 − 4 = −6\\).",
        "misconceptionId": "G4-TIME:d4-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Added \\(4\\), turning the readings upward after zero; the fall continues, so \\(−2 − 4 = −6\\).",
        "misconceptionId": "G4-NEGATIVE:d4-B"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Counted back \\(4\\) from \\(−2\\) with \\(−2\\) itself as the first count; four whole steps below \\(−2\\) is \\(−6\\).",
        "misconceptionId": "G4-MULTIPLES:d4-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. The fall is \\(10 − 6 = 4\\) each hour, so the next reading is \\(−2 − 4 = −6\\)."
      }
    ],
    "backward": "Negative numbers on the number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d4-A",
        "description": "Chose \\(−10\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted \\(8\\), two hours of falling at once; one hour falls \\(4\\), so \\(−2 − 4 = −6\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d4-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Negative Number Error (Temperature) — Added \\(4\\), turning the readings upward after zero; the fall continues, so \\(−2 − 4 = −6\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d4-C",
        "description": "Chose \\(−5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted back \\(4\\) from \\(−2\\) with \\(−2\\) itself as the first count; four whole steps below \\(−2\\) is \\(−6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "□ stands for the missing digit. The number \\(47\\)□ is divisible by \\(5\\) but not by \\(10\\). What is □?",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Made \\(470\\) to pass the test for \\(5\\); \\(470\\) ends in \\(0\\), so it is also divisible by \\(10\\), which is not allowed. The ending \\(5\\) passes \\(5\\) and misses \\(10\\).",
        "misconceptionId": "G4-DIVTEST:d5-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Avoided the ending \\(0\\) so the number misses \\(10\\); but \\(471\\) does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails. Only the ending \\(5\\) does both jobs.",
        "misconceptionId": "G4-DIVTEST:d5-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Applied the test for \\(2\\) and made \\(472\\) even; the question asks about \\(5\\) and \\(10\\), and \\(472\\) fails both. The ending must be \\(5\\), giving \\(475\\).",
        "misconceptionId": "G4-WRONGQ:d5-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\); the ending \\(0\\) would also make it divisible by \\(10\\), so □ = \\(5\\), giving \\(475\\)."
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d5-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Divisibility Test Misapplied — Made \\(470\\) to pass the test for \\(5\\); \\(470\\) ends in \\(0\\), so it is also divisible by \\(10\\), which is not allowed.",
        "remediation": "The ending \\(5\\) passes \\(5\\) and misses \\(10\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d5-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Avoided the ending \\(0\\) so the number misses \\(10\\); but \\(471\\) does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails.",
        "remediation": "Only the ending \\(5\\) does both jobs."
      },
      {
        "misconceptionId": "G4-WRONGQ:d5-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — Applied the test for \\(2\\) and made \\(472\\) even; the question asks about \\(5\\) and \\(10\\), and \\(472\\) fails both.",
        "remediation": "The ending must be \\(5\\), giving \\(475\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Ravi's bead chain repeats silver; pink; black; gold, starting from the first bead. Which colour of bead sits at place \\(23\\)?",
    "options": [
      {
        "text": "silver",
        "correct": false,
        "feedback": "Chose silver. Ignored the remainder and gave the bead that starts a new group; the remainder \\(3\\) says to count \\(3\\) beads in.",
        "misconceptionId": "G4-REPEAT:d6-A"
      },
      {
        "text": "pink",
        "correct": false,
        "feedback": "Chose pink. Counted the remainder \\(3\\) backwards from the end of the group; count forwards from silver instead: silver; pink; black.",
        "misconceptionId": "G4-REPEAT:d6-B"
      },
      {
        "text": "black",
        "correct": true,
        "feedback": "Correct. \\(23 ÷ 4 = 5\\) remainder \\(3\\), so after \\(5\\) full groups the 23rd bead is \\(3\\) beads into the next group: black."
      },
      {
        "text": "gold",
        "correct": false,
        "feedback": "Chose gold. Counted one bead past the remainder; remainder \\(3\\) means the 3rd bead of the group, black, not the 4th.",
        "misconceptionId": "G4-REPEAT:d6-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d6-A",
        "description": "Chose silver",
        "rootCause": "Repeating Pattern Position Miscounted — Ignored the remainder and gave the bead that starts a new group; the remainder \\(3\\) says to count \\(3\\) beads in.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d6-B",
        "description": "Chose pink",
        "rootCause": "Repeating Pattern Position Miscounted — Counted the remainder \\(3\\) backwards from the end of the group; count forwards from silver instead: silver; pink; black.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d6-D",
        "description": "Chose gold",
        "rootCause": "Repeating Pattern Position Miscounted — Counted one bead past the remainder; remainder \\(3\\) means the 3rd bead of the group, black, not the 4th.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Arjun says the sum of two even numbers is always even. Sita says the sum of two odd numbers is always odd. Who is right?",
    "options": [
      {
        "text": "Only Arjun",
        "correct": true,
        "feedback": "Correct. \\(4 + 6 = 10\\) and \\(20 + 8 = 28\\) are even, and even + even is always even; Sita fails the test \\(3 + 5 = 8\\), which is even."
      },
      {
        "text": "Only Sita",
        "correct": false,
        "feedback": "Chose \"only Sita\". Assumed odd + odd stays odd and doubted the even rule; \\(3 + 5 = 8\\) is even, so Sita is wrong, while \\(4 + 6 = 10\\) shows Arjun is right.",
        "misconceptionId": "G4-PARITY:d7-B"
      },
      {
        "text": "Both of them",
        "correct": false,
        "feedback": "Chose \"both of them\". Accepted Sita's rule without testing it; \\(7 + 9 = 16\\) is even, so odd + odd is even and Sita is wrong.",
        "misconceptionId": "G4-PARITY:d7-C"
      },
      {
        "text": "Neither of them",
        "correct": false,
        "feedback": "Chose \"neither of them\". Rejected Arjun's rule along with Sita's; \\(4 + 6 = 10\\) is even, so Arjun's rule works every time.",
        "misconceptionId": "G4-PARITY:d7-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d7-B",
        "description": "Chose Only Sita",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed odd + odd stays odd and doubted the even rule; \\(3 + 5 = 8\\) is even, so Sita is wrong, while \\(4 + 6 = 10\\) shows Arjun is right.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-C",
        "description": "Chose Both of them",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Accepted Sita's rule without testing it; \\(7 + 9 = 16\\) is even, so odd + odd is even and Sita is wrong.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-D",
        "description": "Chose Neither of them",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Rejected Arjun's rule along with Sita's; \\(4 + 6 = 10\\) is even, so Arjun's rule works every time.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Kiran says every square number is an even number. Which number shows that Kiran is wrong?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Picked a square that IS even, since \\(36 = 6 × 6\\), so it agrees with Kiran instead of showing him wrong. \\(25 = 5 × 5\\) is a square that is odd.",
        "misconceptionId": "G4-PARITY:d8-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\) is a square number, and \\(25\\) is odd, so one square is not even and Kiran is wrong."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Reversed the claim and found an even number that is not square, but Kiran talks about squares being even, so you need an odd SQUARE. \\(25 = 5 × 5\\) is one.",
        "misconceptionId": "G4-COUNTEREX:d8-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Picked an odd number, but \\(21\\) is not a square, since no number times itself gives \\(21\\), so it says nothing about squares. \\(25 = 5 × 5\\) is odd and square.",
        "misconceptionId": "G4-COUNTEREX:d8-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d8-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Picked a square that IS even, since \\(36 = 6 × 6\\), so it agrees with Kiran instead of showing him wrong.",
        "remediation": "\\(25 = 5 × 5\\) is a square that is odd."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d8-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Claim Accepted Without Checking It — Reversed the claim and found an even number that is not square, but Kiran talks about squares being even, so you need an odd SQUARE.",
        "remediation": "\\(25 = 5 × 5\\) is one."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d8-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked an odd number, but \\(21\\) is not a square, since no number times itself gives \\(21\\), so it says nothing about squares.",
        "remediation": "\\(25 = 5 × 5\\) is odd and square."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Ravi stacks crates of \\(25\\) bottles and writes the totals: \\(25\\); \\(50\\); \\(75\\); … How many totals are bigger than \\(300\\) and smaller than \\(500\\)?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted \\(500\\) as one of them, but \\(500\\) is not smaller than \\(500\\); the last total is \\(475\\).",
        "misconceptionId": "G4-COUNT:d9-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. The totals are \\(325\\); \\(350\\); \\(375\\); \\(400\\); \\(425\\); \\(450\\); \\(475\\) — seven of them."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Started counting at \\(350\\) and missed \\(325\\), which is also bigger than \\(300\\).",
        "misconceptionId": "G4-COUNT:d9-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Included both \\(300\\) and \\(500\\), but the totals must be bigger than \\(300\\) and smaller than \\(500\\).",
        "misconceptionId": "G4-COMPARE:d9-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d9-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — Counted \\(500\\) as one of them, but \\(500\\) is not smaller than \\(500\\); the last total is \\(475\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COUNT:d9-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Counting Off-By-One — Started counting at \\(350\\) and missed \\(325\\), which is also bigger than \\(300\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COMPARE:d9-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Values Not Actually Compared — Included both \\(300\\) and \\(500\\), but the totals must be bigger than \\(300\\) and smaller than \\(500\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A pattern goes down by the same amount each time: \\(25\\); \\(18\\); \\(11\\); \\(4\\). What term follows \\(4\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Subtracted \\(4\\) from \\(7\\) instead of \\(7\\) from \\(4\\), swapping to stay above zero; \\(4 − 7 = −3\\).",
        "misconceptionId": "G4-NEGATIVE:d10-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). Counted back \\(7\\) from \\(4\\) with \\(4\\) itself as the first count; seven whole steps below \\(4\\) is \\(−3\\).",
        "misconceptionId": "G4-MULTIPLES:d10-B"
      },
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). Subtracted \\(14\\), two steps at once, from \\(4\\); one step of \\(7\\) gives \\(4 − 7 = −3\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(25 − 18 = 7\\) down, so the term after \\(4\\) is \\(4 − 7 = −3\\)."
      }
    ],
    "backward": "Negative numbers on the number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d10-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Negative Number Error (Temperature) — Subtracted \\(4\\) from \\(7\\) instead of \\(7\\) from \\(4\\), swapping to stay above zero; \\(4 − 7 = −3\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d10-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted back \\(7\\) from \\(4\\) with \\(4\\) itself as the first count; seven whole steps below \\(4\\) is \\(−3\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d10-C",
        "description": "Chose \\(−10\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(14\\), two steps at once, from \\(4\\); one step of \\(7\\) gives \\(4 − 7 = −3\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Meena says every number ending in \\(0\\) is divisible by \\(100\\). Which number shows that she is wrong?",
    "options": [
      {
        "text": "\\(253\\)",
        "correct": false,
        "feedback": "Chose \\(253\\). Picked a number that fails the test for \\(100\\); but \\(253\\) does not end in \\(0\\), so her claim says nothing about it. The counterexample must end in \\(0\\), like \\(530\\).",
        "misconceptionId": "G4-COUNTEREX:d11-A"
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). Picked a number ending in \\(0\\) without testing it; \\(500 = 5 × 100\\), so it obeys her claim and cannot show she is wrong. \\(530\\) ends in \\(0\\) and fails the test for \\(100\\).",
        "misconceptionId": "G4-COUNTEREX:d11-B"
      },
      {
        "text": "\\(530\\)",
        "correct": true,
        "feedback": "Correct. \\(530\\) ends in \\(0\\), but its last two digits are \\(30\\), not \\(00\\), so \\(530\\) is not divisible by \\(100\\); one such number defeats her claim."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Offered the number from the claim itself; \\(100\\) ends in \\(0\\) and \\(100 = 1 × 100\\), so it fits her claim. \\(530\\) ends in \\(0\\) yet is not a multiple of \\(100\\).",
        "misconceptionId": "G4-COUNTEREX:d11-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d11-A",
        "description": "Chose \\(253\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number that fails the test for \\(100\\); but \\(253\\) does not end in \\(0\\), so her claim says nothing about it.",
        "remediation": "The counterexample must end in \\(0\\), like \\(530\\)."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d11-B",
        "description": "Chose \\(500\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number ending in \\(0\\) without testing it; \\(500 = 5 × 100\\), so it obeys her claim and cannot show she is wrong.",
        "remediation": "\\(530\\) ends in \\(0\\) and fails the test for \\(100\\)."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d11-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Claim Accepted Without Checking It — Offered the number from the claim itself; \\(100\\) ends in \\(0\\) and \\(100 = 1 × 100\\), so it fits her claim.",
        "remediation": "\\(530\\) ends in \\(0\\) yet is not a multiple of \\(100\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A row of festival lights repeats star; lamp; lamp. Vijay hangs \\(23\\) lights. How many stars does he hang?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(23 ÷ 3 = 7\\) remainder \\(2\\), giving \\(7\\) full groups with one star each; the leftover pair star; lamp adds one more. \\(7 + 1 = 8\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Dropped the \\(2\\) leftover lights after the \\(7\\) full groups, but those leftovers begin star; lamp, so one more star hangs there.",
        "misconceptionId": "G4-REPEAT:d12-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Added both leftover lights as stars, but of the leftover pair star; lamp only the first is a star.",
        "misconceptionId": "G4-REPEAT:d12-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Counted the lamps; \\(7\\) groups of \\(2\\) lamps plus \\(1\\) leftover lamp makes \\(15\\), but the question asks for stars.",
        "misconceptionId": "G4-WRONGQ:d12-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d12-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the \\(2\\) leftover lights after the \\(7\\) full groups, but those leftovers begin star; lamp, so one more star hangs there.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d12-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Added both leftover lights as stars, but of the leftover pair star; lamp only the first is a star.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d12-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Value Reported — Counted the lamps; \\(7\\) groups of \\(2\\) lamps plus \\(1\\) leftover lamp makes \\(15\\), but the question asks for stars.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Nikhil counts in eights: \\(8\\); \\(16\\); \\(24\\); and more. He says the 57th number will be even. Is he right, and why?",
    "options": [
      {
        "text": "Yes, because every number you say counting in eights is even.",
        "correct": true,
        "feedback": "Correct. Counting in eights adds even \\(8\\) each time, and even + even is even, so every number said is even — the 57th is \\(57 × 8 = 456\\)."
      },
      {
        "text": "No, because \\(57\\) is odd, so the 57th number is odd.",
        "correct": false,
        "feedback": "Chose \"no, \\(57\\) is odd\". Took the parity from the position \\(57\\) instead of the number said; the 57th number is \\(456\\), which ends in even \\(6\\).",
        "misconceptionId": "G4-PARITY:d13-B"
      },
      {
        "text": "Yes, because the numbers go even, odd, even, odd, and the 57th lands on even.",
        "correct": false,
        "feedback": "Chose \"yes, the pattern alternates\". Assumed counting in eights gives odd and even numbers in turn; it gives \\(8\\); \\(16\\); \\(24\\); \\(32\\) — all even, with no odd numbers at all.",
        "misconceptionId": "G4-PARITY:d13-C"
      },
      {
        "text": "No, because an odd number of eights must add up to an odd total.",
        "correct": false,
        "feedback": "Chose \"no, an odd number of eights is odd\". Took the parity from the count \\(57\\) instead of from the eights being added; adding even numbers always gives an even total, and \\(57 × 8 = 456\\) ends in \\(6\\).",
        "misconceptionId": "G4-PARITY:d13-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d13-B",
        "description": "Chose No, because \\(57\\) is odd, so the 57th number is odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — \\(57\\) is odd\".",
        "remediation": "Took the parity from the position \\(57\\) instead of the number said; the 57th number is \\(456\\), which ends in even \\(6\\)."
      },
      {
        "misconceptionId": "G4-PARITY:d13-C",
        "description": "Chose Yes, because the numbers go even, odd, even, odd, and the 57th lands on even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — The pattern alternates\".",
        "remediation": "Assumed counting in eights gives odd and even numbers in turn; it gives \\(8\\); \\(16\\); \\(24\\); \\(32\\) — all even, with no odd numbers at all."
      },
      {
        "misconceptionId": "G4-PARITY:d13-D",
        "description": "Chose No, because an odd number of eights must add up to an odd total.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — An odd number of eights is odd\".",
        "remediation": "Took the parity from the count \\(57\\) instead of from the eights being added; adding even numbers always gives an even total, and \\(57 × 8 = 456\\) ends in \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(9\\) is a square number and a factor of \\(30\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(9\\). Added \\(9 + 9 + 9 = 27\\) and counted \\(30\\) as the next nine, but \\(30 ÷ 9\\) leaves remainder \\(3\\). \\(9 = 3 × 3\\) is square, but not a factor of \\(30\\); the statement about \\(25\\) is true.",
        "misconceptionId": "G4-REMAINDER:d14-A"
      },
      {
        "text": "\\(16\\) is a square number and a factor of \\(40\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(16\\). Divided \\(40\\) by \\(16\\), got \\(2\\) remainder \\(8\\), and ignored the remainder, so \\(16\\) is not a factor of \\(40\\) even though \\(16 = 4 × 4\\) is square. Only the statement about \\(25\\) has both parts true.",
        "misconceptionId": "G4-PARITY:d14-B"
      },
      {
        "text": "\\(20\\) is a square number and a factor of \\(40\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(20\\). Took \\(20\\) as a square because \\(4 × 5 = 20\\), but the two factors must be equal. \\(20\\) is a factor of \\(40\\), yet both parts must be true, and \\(25 = 5 × 5\\) with \\(25 × 2 = 50\\) works.",
        "misconceptionId": "G4-SQUARE:d14-C"
      },
      {
        "text": "\\(25\\) is a square number and a factor of \\(50\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\), so it is square, and \\(25 × 2 = 50\\), so \\(25\\) is a factor of \\(50\\). Both parts are true."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d14-A",
        "description": "Chose \\(9\\) is a square number and a factor of \\(30\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Added \\(9 + 9 + 9 = 27\\) and counted \\(30\\) as the next nine, but \\(30 ÷ 9\\) leaves remainder \\(3\\).",
        "remediation": "\\(9 = 3 × 3\\) is square, but not a factor of \\(30\\); the statement about \\(25\\) is true."
      },
      {
        "misconceptionId": "G4-PARITY:d14-B",
        "description": "Chose \\(16\\) is a square number and a factor of \\(40\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Divided \\(40\\) by \\(16\\), got \\(2\\) remainder \\(8\\), and ignored the remainder, so \\(16\\) is not a factor of \\(40\\) even though \\(16 = 4 × 4\\) is square.",
        "remediation": "Only the statement about \\(25\\) has both parts true."
      },
      {
        "misconceptionId": "G4-SQUARE:d14-C",
        "description": "Chose \\(20\\) is a square number and a factor of \\(40\\)",
        "rootCause": "Square Number Confused — Took \\(20\\) as a square because \\(4 × 5 = 20\\), but the two factors must be equal.",
        "remediation": "\\(20\\) is a factor of \\(40\\), yet both parts must be true, and \\(25 = 5 × 5\\) with \\(25 × 2 = 50\\) works."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "A number of bottles fills crates of \\(25\\) exactly. The same bottles also fill crates of \\(10\\) exactly. Which number of bottles works?",
    "options": [
      {
        "text": "\\(375\\)",
        "correct": false,
        "feedback": "Chose \\(375\\). Checked only the crates of \\(25\\) — \\(375 = 25 × 15\\) — and skipped the crates of \\(10\\); \\(375\\) does not end in \\(0\\).",
        "misconceptionId": "G4-INCOMPLETE:d15-A"
      },
      {
        "text": "\\(340\\)",
        "correct": false,
        "feedback": "Chose \\(340\\). Checked only the crates of \\(10\\) and skipped the crates of \\(25\\); counting in twenty-fives goes \\(325\\); \\(350\\), missing \\(340\\).",
        "misconceptionId": "G4-MULTIPLES:d15-B"
      },
      {
        "text": "\\(350\\)",
        "correct": true,
        "feedback": "Correct. \\(350\\) is in the twenty-fives count — \\(325\\); \\(350\\) — and ends in \\(0\\), so crates of \\(10\\) also fill exactly."
      },
      {
        "text": "\\(505\\)",
        "correct": false,
        "feedback": "Chose \\(505\\). Treated the fives and the \\(0\\) in \\(505\\) as enough, but \\(505\\) ends in \\(5\\), so crates of \\(10\\) leave \\(5\\) bottles over.",
        "misconceptionId": "G4-OTHER:d15-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d15-A",
        "description": "Chose \\(375\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the crates of \\(25\\) — \\(375 = 25 × 15\\) — and skipped the crates of \\(10\\); \\(375\\) does not end in \\(0\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d15-B",
        "description": "Chose \\(340\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the crates of \\(10\\) and skipped the crates of \\(25\\); counting in twenty-fives goes \\(325\\); \\(350\\), missing \\(340\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-OTHER:d15-D",
        "description": "Chose \\(505\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Treated the fives and the \\(0\\) in \\(505\\) as enough, but \\(505\\) ends in \\(5\\), so crates of \\(10\\) leave \\(5\\) bottles over.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence has two hidden terms: \\(5\\); \\(12\\); ?; ?; \\(33\\). Which pair fills the gaps in order?",
    "options": [
      {
        "text": "\\(18\\); \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(18\\); \\(24\\). Counted the six numbers between \\(5\\) and \\(12\\) as the step; the step is \\(12 − 5 = 7\\), so the terms are \\(12 + 7 = 19\\) and \\(19 + 7 = 26\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-A"
      },
      {
        "text": "\\(19\\); \\(26\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(12 − 5 = 7\\): \\(12 + 7 = 19\\), \\(19 + 7 = 26\\), and the check \\(26 + 7 = 33\\) works."
      },
      {
        "text": "\\(20\\); \\(28\\)",
        "correct": false,
        "feedback": "Chose \\(20\\); \\(28\\). Counted from \\(5\\) up to \\(12\\) with both ends included, getting a step of \\(8\\); the step is \\(7\\), so the terms are \\(19\\) and \\(26\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-C"
      },
      {
        "text": "\\(26\\); \\(33\\)",
        "correct": false,
        "feedback": "Chose \\(26\\); \\(33\\). Added \\(14\\), two steps at once, to \\(12\\) and then one step of \\(7\\); one step each time gives \\(12 + 7 = 19\\), then \\(19 + 7 = 26\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-D"
      }
    ],
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d16-A",
        "description": "Chose \\(18\\); \\(24\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted the six numbers between \\(5\\) and \\(12\\) as the step; the step is \\(12 − 5 = 7\\), so the terms are \\(12 + 7 = 19\\) and \\(19 + 7 = 26\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-C",
        "description": "Chose \\(20\\); \\(28\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted from \\(5\\) up to \\(12\\) with both ends included, getting a step of \\(8\\); the step is \\(7\\), so the terms are \\(19\\) and \\(26\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-D",
        "description": "Chose \\(26\\); \\(33\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(14\\), two steps at once, to \\(12\\) and then one step of \\(7\\); one step each time gives \\(12 + 7 = 19\\), then \\(19 + 7 = 26\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Asha has between \\(395\\) and \\(405\\) sweets. She can fill boxes of \\(2\\) exactly and boxes of \\(5\\) exactly. How many sweets does she have?",
    "options": [
      {
        "text": "\\(390\\)",
        "correct": false,
        "feedback": "Chose \\(390\\). Dropped the range; \\(390\\) passes both tests, but it is less than \\(395\\). Between \\(395\\) and \\(405\\) the only number ending in \\(0\\) is \\(400\\).",
        "misconceptionId": "G4-DIVTEST:d17-A"
      },
      {
        "text": "\\(395\\)",
        "correct": false,
        "feedback": "Chose \\(395\\). Applied only the test for \\(5\\); \\(395\\) ends in \\(5\\), so it is odd and boxes of \\(2\\) would not fill exactly. \\(400\\) ends in \\(0\\), passing both tests.",
        "misconceptionId": "G4-DIVTEST:d17-B"
      },
      {
        "text": "\\(400\\)",
        "correct": true,
        "feedback": "Correct. Passing the tests for \\(2\\) and \\(5\\) together means the ones digit is \\(0\\), and the only such number between \\(395\\) and \\(405\\) is \\(400\\)."
      },
      {
        "text": "\\(398\\)",
        "correct": false,
        "feedback": "Chose \\(398\\). Applied only the test for \\(2\\); \\(398\\) is even but does not end in \\(0\\) or \\(5\\), so boxes of \\(5\\) fail. \\(400\\) ends in \\(0\\), passing both tests.",
        "misconceptionId": "G4-DIVTEST:d17-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d17-A",
        "description": "Chose \\(390\\)",
        "rootCause": "Divisibility Test Misapplied — Dropped the range; \\(390\\) passes both tests, but it is less than \\(395\\).",
        "remediation": "Between \\(395\\) and \\(405\\) the only number ending in \\(0\\) is \\(400\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-B",
        "description": "Chose \\(395\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(5\\); \\(395\\) ends in \\(5\\), so it is odd and boxes of \\(2\\) would not fill exactly.",
        "remediation": "\\(400\\) ends in \\(0\\), passing both tests."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-D",
        "description": "Chose \\(398\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(2\\); \\(398\\) is even but does not end in \\(0\\) or \\(5\\), so boxes of \\(5\\) fail.",
        "remediation": "\\(400\\) ends in \\(0\\), passing both tests."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Meena says, \"Every multiple of \\(6\\) is also a multiple of \\(4\\).\" Which number shows she is wrong?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(30 = 6 × 5\\) is a multiple of \\(6\\), but \\(30 ÷ 4 = 7\\) remainder \\(2\\), so \\(30\\) is not a multiple of \\(4\\); one such number proves her wrong."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Tested \\(36 = 6 × 6\\), but \\(36 = 4 × 9\\) as well, so \\(36\\) fits her statement instead of breaking it.",
        "misconceptionId": "G4-COUNTEREX:d18-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Picked a number that is not a multiple of \\(6\\) at all; her statement says nothing about \\(25\\), so it cannot prove her wrong.",
        "misconceptionId": "G4-COUNTEREX:d18-C"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Picked a number in both tables; \\(24 = 6 × 4\\) is a multiple of \\(6\\) and of \\(4\\), so it agrees with her statement.",
        "misconceptionId": "G4-COUNTEREX:d18-D"
      }
    ],
    "backward": "Multiples, from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d18-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested \\(36 = 6 × 6\\), but \\(36 = 4 × 9\\) as well, so \\(36\\) fits her statement instead of breaking it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d18-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number that is not a multiple of \\(6\\) at all; her statement says nothing about \\(25\\), so it cannot prove her wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d18-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number in both tables; \\(24 = 6 × 4\\) is a multiple of \\(6\\) and of \\(4\\), so it agrees with her statement.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Meena adds two numbers and gets \\(744\\). One of her numbers is \\(379\\). Is her other number odd or even, and why?",
    "options": [
      {
        "text": "Even, because the even total \\(744\\) must come from two even numbers.",
        "correct": false,
        "feedback": "Chose \"even, both must be even\". Assumed an even total needs two even numbers; \\(379\\) is odd, and odd + odd also makes even — \\(379 + 365 = 744\\).",
        "misconceptionId": "G4-PARITY:d19-A"
      },
      {
        "text": "Odd, because any number added to \\(379\\) gives an odd total.",
        "correct": false,
        "feedback": "Chose \"odd, \\(379\\) forces odd totals\". Assumed \\(379\\) makes every total odd; \\(379 + 5 = 384\\) is even — the total depends on both numbers, and the even \\(744\\) needs odd + odd.",
        "misconceptionId": "G4-PARITY:d19-B"
      },
      {
        "text": "Even, because odd + even is even.",
        "correct": false,
        "feedback": "Chose \"even, odd + even is even\". Applied a wrong rule; odd + even is odd, so an even number added to \\(379\\) could never give the even total \\(744\\).",
        "misconceptionId": "G4-PARITY:d19-C"
      },
      {
        "text": "Odd, because an odd number needs another odd number to make an even total.",
        "correct": true,
        "feedback": "Correct. \\(744\\) is even and \\(379\\) is odd; only odd + odd gives an even total, so the other number is odd — in fact \\(744 − 379 = 365\\)."
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d19-A",
        "description": "Chose Even, because the even total \\(744\\) must come from two even numbers.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Both must be even\".",
        "remediation": "Assumed an even total needs two even numbers; \\(379\\) is odd, and odd + odd also makes even — \\(379 + 365 = 744\\)."
      },
      {
        "misconceptionId": "G4-PARITY:d19-B",
        "description": "Chose Odd, because any number added to \\(379\\) gives an odd total.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — \\(379\\) forces odd totals\".",
        "remediation": "Assumed \\(379\\) makes every total odd; \\(379 + 5 = 384\\) is even — the total depends on both numbers, and the even \\(744\\) needs odd + odd."
      },
      {
        "misconceptionId": "G4-PARITY:d19-C",
        "description": "Chose Even, because odd + even is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Odd + even is even\".",
        "remediation": "Applied a wrong rule; odd + even is odd, so an even number added to \\(379\\) could never give the even total \\(744\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "How many square numbers are there between \\(10\\) and \\(90\\)?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Stopped counting at \\(8 × 8 = 64\\) and missed that \\(9 × 9 = 81\\) is still below \\(90\\). The list is \\(16\\); \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\) — six numbers.",
        "misconceptionId": "G4-COUNT:d20-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The squares from \\(4 × 4 = 16\\) up to \\(9 × 9 = 81\\) all lie between \\(10\\) and \\(90\\): \\(16\\); \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\) — six of them."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted \\(9 = 3 × 3\\) as well, but \\(9\\) is less than \\(10\\), so it is outside. Between \\(10\\) and \\(90\\) there are six: \\(16\\); \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\).",
        "misconceptionId": "G4-COUNT:d20-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted \\(9 = 3 × 3\\) and \\(100 = 10 × 10\\) too, but \\(9\\) is below \\(10\\) and \\(100\\) is above \\(90\\). Six squares lie between them.",
        "misconceptionId": "G4-COUNT:d20-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d20-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Counting Off-By-One — Stopped counting at \\(8 × 8 = 64\\) and missed that \\(9 × 9 = 81\\) is still below \\(90\\).",
        "remediation": "The list is \\(16\\); \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\) — six numbers."
      },
      {
        "misconceptionId": "G4-COUNT:d20-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Counting Off-By-One — Counted \\(9 = 3 × 3\\) as well, but \\(9\\) is less than \\(10\\), so it is outside.",
        "remediation": "Between \\(10\\) and \\(90\\) there are six: \\(16\\); \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d20-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — Counted \\(9 = 3 × 3\\) and \\(100 = 10 × 10\\) too, but \\(9\\) is below \\(10\\) and \\(100\\) is above \\(90\\).",
        "remediation": "Six squares lie between them."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Asha says every multiple of \\(10\\) is a multiple of \\(5\\). Ravi says every multiple of \\(5\\) is a multiple of \\(10\\). Who is right?",
    "options": [
      {
        "text": "Neither of them",
        "correct": false,
        "feedback": "Chose Neither of them. Rejected Asha's true claim, but every multiple of \\(10\\) ends in \\(0\\), and every number ending in \\(0\\) is in the fives count.",
        "misconceptionId": "G4-COUNTEREX:d21-A"
      },
      {
        "text": "Only Ravi",
        "correct": false,
        "feedback": "Chose Only Ravi. Swapped the two claims; \\(15\\) is a multiple of \\(5\\) but not of \\(10\\), while every number ending in \\(0\\) is in the fives count.",
        "misconceptionId": "G4-COUNTEREX:d21-B"
      },
      {
        "text": "Both of them",
        "correct": false,
        "feedback": "Chose Both of them. Accepted Ravi's claim without testing it; \\(15\\) is in the fives count but the tens count skips it.",
        "misconceptionId": "G4-COUNTEREX:d21-C"
      },
      {
        "text": "Only Asha",
        "correct": true,
        "feedback": "Correct. Every multiple of \\(10\\) ends in \\(0\\), so the fives count says it too; but \\(15\\) is a multiple of \\(5\\) and not of \\(10\\), so Ravi is wrong."
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d21-A",
        "description": "Chose Neither of them",
        "rootCause": "Claim Accepted Without Checking It — Rejected Asha's true claim, but every multiple of \\(10\\) ends in \\(0\\), and every number ending in \\(0\\) is in the fives count.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d21-B",
        "description": "Chose Only Ravi",
        "rootCause": "Claim Accepted Without Checking It — Swapped the two claims; \\(15\\) is a multiple of \\(5\\) but not of \\(10\\), while every number ending in \\(0\\) is in the fives count.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d21-C",
        "description": "Chose Both of them",
        "rootCause": "Claim Accepted Without Checking It — Accepted Ravi's claim without testing it; \\(15\\) is in the fives count but the tens count skips it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence doubles each time. Its 6th term is \\(96\\). What is its 2nd term?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. From the 6th term take four halvings: \\(96\\); \\(48\\); \\(24\\); \\(12\\); \\(6\\) — the 2nd term is \\(6\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Divided \\(96\\) by \\(6\\), the position of the term; undoing the rule needs four halvings, which give \\(6\\).",
        "misconceptionId": "G4-RULE:d22-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Halved only two times, stopping at the 4th term; the 2nd term needs four halvings: \\(96 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 6\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Halved five times instead of four, landing on the 1st term; four halvings back from \\(96\\) give \\(48\\); \\(24\\); \\(12\\); \\(6\\).",
        "misconceptionId": "G4-WRONGOP:d22-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d22-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Sequence Rule Misread — Divided \\(96\\) by \\(6\\), the position of the term; undoing the rule needs four halvings, which give \\(6\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved only two times, stopping at the 4th term; the 2nd term needs four halvings: \\(96 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d22-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Halved five times instead of four, landing on the 1st term; four halvings back from \\(96\\) give \\(48\\); \\(24\\); \\(12\\); \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "How many of the numbers \\(240\\); \\(405\\); \\(530\\); \\(600\\); \\(702\\) are divisible by \\(10\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Counted only \\(600\\), keeping just the ending \\(00\\); the test for \\(10\\) needs only the ones digit \\(0\\), so \\(240\\) and \\(530\\) count too, making \\(3\\).",
        "misconceptionId": "G4-DIVTEST:d23-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted the numbers ending in \\(0\\) or \\(5\\); that is the test for \\(5\\), and \\(405\\) ends in \\(5\\), not \\(0\\), so only \\(3\\) numbers pass the test for \\(10\\).",
        "misconceptionId": "G4-DIVTEST:d23-B"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. Check the ones digits: \\(240\\); \\(530\\) and \\(600\\) end in \\(0\\), so \\(3\\) of the numbers are divisible by \\(10\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted every number with a \\(0\\) somewhere; \\(405\\) and \\(702\\) have a \\(0\\) inside but do not end in \\(0\\), so only \\(3\\) numbers pass the test for \\(10\\).",
        "misconceptionId": "G4-DIVTEST:d23-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d23-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Counted only \\(600\\), keeping just the ending \\(00\\); the test for \\(10\\) needs only the ones digit \\(0\\), so \\(240\\) and \\(530\\) count too, making \\(3\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-DIVTEST:d23-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Divisibility Test Misapplied — Counted the numbers ending in \\(0\\) or \\(5\\); that is the test for \\(5\\), and \\(405\\) ends in \\(5\\), not \\(0\\), so only \\(3\\) numbers pass the test for \\(10\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-DIVTEST:d23-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Divisibility Test Misapplied — Counted every number with a \\(0\\) somewhere; \\(405\\) and \\(702\\) have a \\(0\\) inside but do not end in \\(0\\), so only \\(3\\) numbers pass the test for \\(10\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Vijay says, \"Every square number is bigger than \\(10\\).\" Which of these numbers can be used to test the claim?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Doubled \\(3\\) to make \\(6\\) and treated it as a square, but a square multiplies a number by itself; \\(6\\) is not a square, so it cannot test a claim about squares.",
        "misconceptionId": "G4-COUNTEREX:d24-A"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(9 = 3 × 3\\) is a square number, so it can test the claim; and \\(9\\) is smaller than \\(10\\), so it even shows the claim is false."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Took \\(12 = 3 × 4\\) from the tables as a square, but a square uses the same number twice; \\(12\\) is not a square, so it cannot test the claim.",
        "misconceptionId": "G4-COUNTEREX:d24-C"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Picked a number bigger than \\(10\\) to match the claim, but the claim is about square numbers; \\(20\\) is not a square, so it cannot test it.",
        "misconceptionId": "G4-COUNTEREX:d24-D"
      }
    ],
    "backward": "Square numbers, from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d24-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Claim Accepted Without Checking It — Doubled \\(3\\) to make \\(6\\) and treated it as a square, but a square multiplies a number by itself; \\(6\\) is not a square, so it cannot test a claim about squares.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d24-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Claim Accepted Without Checking It — Took \\(12 = 3 × 4\\) from the tables as a square, but a square uses the same number twice; \\(12\\) is not a square, so it cannot test the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d24-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number bigger than \\(10\\) to match the claim, but the claim is about square numbers; \\(20\\) is not a square, so it cannot test it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Two cricket scores add up to \\(512\\). One of the scores is \\(247\\). Is the other score odd or even, and why?",
    "options": [
      {
        "text": "Cannot tell, because many different numbers can be added to \\(247\\).",
        "correct": false,
        "feedback": "Chose \"cannot tell\". Thought the other score could be anything; but the total \\(512\\) is fixed, so the other score is \\(512 − 247 = 265\\), which is odd.",
        "misconceptionId": "G4-PARITY:r1-A"
      },
      {
        "text": "Even, because \\(512 − 247\\) is even − odd, and that gives an even number.",
        "correct": false,
        "feedback": "Chose \"even − odd is even\". Applied a wrong rule to \\(512 − 247\\); even − odd is odd, because one is left unpaired — \\(512 − 247 = 265\\), which is odd.",
        "misconceptionId": "G4-PARITY:r1-B"
      },
      {
        "text": "Even, because odd + even is even.",
        "correct": false,
        "feedback": "Chose \"even, odd + even is even\". Applied a wrong rule; odd + even is odd, so an even score added to \\(247\\) could never give the even total \\(512\\).",
        "misconceptionId": "G4-PARITY:r1-C"
      },
      {
        "text": "Odd, because \\(247\\) is odd, and only odd + odd gives an even total like \\(512\\).",
        "correct": true,
        "feedback": "Correct. \\(512\\) is even and \\(247\\) is odd; only odd + odd gives an even total, so the other score is odd — in fact \\(512 − 247 = 265\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding if a missing number in an addition is odd or even.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r1-A",
        "description": "Chose Cannot tell, because many different numbers can be added to \\(247\\).",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Thought the other score could be anything; but the total \\(512\\) is fixed, so the other score is \\(512 − 247 = 265\\), which is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r1-B",
        "description": "Chose Even, because \\(512 − 247\\) is even − odd, and that gives an even number.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Applied a wrong rule to \\(512 − 247\\); even − odd is odd, because one is left unpaired — \\(512 − 247 = 265\\), which is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r1-C",
        "description": "Chose Even, because odd + even is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Odd + even is even\".",
        "remediation": "Applied a wrong rule; odd + even is odd, so an even score added to \\(247\\) could never give the even total \\(512\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Sita writes four statements about numbers. Which statement is true?",
    "options": [
      {
        "text": "\\(64\\) is a square number and a factor of \\(16\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(64\\). \\(64 = 8 × 8\\) is square, but \\(64\\) is bigger than \\(16\\), so it cannot divide \\(16\\); it is a multiple of \\(16\\), not a factor. Only the statement about \\(81\\) has both parts true.",
        "misconceptionId": "G4-SQUARE:r2-A"
      },
      {
        "text": "\\(18\\) is a square number and a factor of \\(54\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(18\\). Took \\(18\\) as a square because \\(9 + 9 = 18\\), but adding equal numbers makes a double, and squares multiply: \\(9 × 9 = 81\\). \\(18\\) is a factor of \\(54\\), yet both parts must be true.",
        "misconceptionId": "G4-SQUARE:r2-B"
      },
      {
        "text": "\\(81\\) is a square number and a factor of \\(162\\)",
        "correct": true,
        "feedback": "Correct. \\(81 = 9 × 9\\), so it is square, and \\(81 × 2 = 162\\), so \\(81\\) is a factor of \\(162\\). Both parts are true."
      },
      {
        "text": "\\(49\\) is a square number and a factor of \\(100\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(49\\). Divided \\(100\\) by \\(49\\), got \\(2\\) remainder \\(2\\), and ignored the remainder, so \\(49\\) is not a factor of \\(100\\) even though \\(49 = 7 × 7\\) is square. The statement about \\(81\\) is true.",
        "misconceptionId": "G4-PARITY:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing statements about \\(25\\) and \\(50\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:r2-A",
        "description": "Chose \\(64\\) is a square number and a factor of \\(16\\)",
        "rootCause": "Square Number Confused — \\(64 = 8 × 8\\) is square, but \\(64\\) is bigger than \\(16\\), so it cannot divide \\(16\\); it is a multiple of \\(16\\), not a factor.",
        "remediation": "Only the statement about \\(81\\) has both parts true."
      },
      {
        "misconceptionId": "G4-SQUARE:r2-B",
        "description": "Chose \\(18\\) is a square number and a factor of \\(54\\)",
        "rootCause": "Square Number Confused — Took \\(18\\) as a square because \\(9 + 9 = 18\\), but adding equal numbers makes a double, and squares multiply: \\(9 × 9 = 81\\).",
        "remediation": "\\(18\\) is a factor of \\(54\\), yet both parts must be true."
      },
      {
        "misconceptionId": "G4-PARITY:r2-D",
        "description": "Chose \\(49\\) is a square number and a factor of \\(100\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Divided \\(100\\) by \\(49\\), got \\(2\\) remainder \\(2\\), and ignored the remainder, so \\(49\\) is not a factor of \\(100\\) even though \\(49 = 7 × 7\\) is square.",
        "remediation": "The statement about \\(81\\) is true."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Anil packs mangoes in trays of \\(20\\) exactly. The same mangoes also fill baskets of \\(25\\) exactly. Which number of mangoes works?",
    "options": [
      {
        "text": "\\(600\\)",
        "correct": true,
        "feedback": "Correct. \\(600 = 20 × 30\\) and \\(600 = 25 × 24\\), so both the trays and the baskets fill exactly."
      },
      {
        "text": "\\(605\\)",
        "correct": false,
        "feedback": "Chose \\(605\\). Took \\(5\\), the number that divides both \\(20\\) and \\(25\\), and chose a multiple of \\(5\\); \\(605\\) ends in \\(5\\), so trays of \\(20\\) leave \\(5\\) mangoes over. The number must be in both counts.",
        "misconceptionId": "G4-MULTIPLES:r3-B"
      },
      {
        "text": "\\(480\\)",
        "correct": false,
        "feedback": "Chose \\(480\\). Checked only the trays of \\(20\\) — \\(480 = 20 × 24\\) — and skipped the baskets of \\(25\\); counting in twenty-fives goes \\(475\\); \\(500\\), missing \\(480\\).",
        "misconceptionId": "G4-MULTIPLES:r3-C"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Added the two sizes, \\(20 + 25 = 45\\), but a number that fills both exactly must be in both counts; \\(45\\) is in neither the twenties count nor the twenty-fives count.",
        "misconceptionId": "G4-MULTIPLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that fits two multiple conditions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r3-B",
        "description": "Chose \\(605\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(5\\), the number that divides both \\(20\\) and \\(25\\), and chose a multiple of \\(5\\); \\(605\\) ends in \\(5\\), so trays of \\(20\\) leave \\(5\\) mangoes over.",
        "remediation": "The number must be in both counts."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r3-C",
        "description": "Chose \\(480\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the trays of \\(20\\) — \\(480 = 20 × 24\\) — and skipped the baskets of \\(25\\); counting in twenty-fives goes \\(475\\); \\(500\\), missing \\(480\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r3-D",
        "description": "Chose \\(45\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the two sizes, \\(20 + 25 = 45\\), but a number that fills both exactly must be in both counts; \\(45\\) is in neither the twenties count nor the twenty-fives count.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence doubles each time. Its 7th term is \\(192\\). What is its 3rd term?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Divided \\(192\\) by \\(4\\), the number of steps from the 3rd term to the 7th; going back undoes a doubling four times, so \\(192 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 12\\).",
        "misconceptionId": "G4-INVERSE:r4-A"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. From the 7th term to the 3rd is four steps back, each a halving: \\(192\\); \\(96\\); \\(48\\); \\(24\\); \\(12\\) — the 3rd term is \\(12\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Halved five times instead of four, landing on the 2nd term; four halvings back from \\(192\\) give \\(96\\); \\(48\\); \\(24\\); \\(12\\).",
        "misconceptionId": "G4-WRONGOP:r4-C"
      },
      {
        "text": "\\(188\\)",
        "correct": false,
        "feedback": "Chose \\(188\\). Took away \\(4\\), the number of steps, from \\(192\\); the rule is doubling, so going back means halving four times, which gives \\(12\\).",
        "misconceptionId": "G4-RULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards along a doubling sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r4-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Inverse Operation Not Used to Check — Divided \\(192\\) by \\(4\\), the number of steps from the 3rd term to the 7th; going back undoes a doubling four times, so \\(192 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 12\\).",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      },
      {
        "misconceptionId": "G4-WRONGOP:r4-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Halved five times instead of four, landing on the 2nd term; four halvings back from \\(192\\) give \\(96\\); \\(48\\); \\(24\\); \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-RULE:r4-D",
        "description": "Chose \\(188\\)",
        "rootCause": "Sequence Rule Misread — Took away \\(4\\), the number of steps, from \\(192\\); the rule is doubling, so going back means halving four times, which gives \\(12\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Rekha has between \\(746\\) and \\(756\\) stickers. She can stick them in rows of \\(2\\) exactly and in rows of \\(5\\) exactly. How many stickers does she have?",
    "options": [
      {
        "text": "\\(751\\)",
        "correct": false,
        "feedback": "Chose \\(751\\). Took the middle number of the range; \\(751\\) ends in \\(1\\), so it fails both tests. Only the ending \\(0\\) passes both, and \\(750\\) is the one in the range.",
        "misconceptionId": "G4-DIVTEST:r5-A"
      },
      {
        "text": "\\(747\\)",
        "correct": false,
        "feedback": "Chose \\(747\\). Added the divisors \\(2\\) and \\(5\\) to get the ones digit \\(7\\); \\(747\\) ends in \\(7\\), which is odd and not \\(0\\) or \\(5\\), so both tests fail. \\(750\\) ends in \\(0\\).",
        "misconceptionId": "G4-PARITY:r5-B"
      },
      {
        "text": "\\(755\\)",
        "correct": false,
        "feedback": "Chose \\(755\\). Applied only the test for \\(5\\); \\(755\\) ends in \\(5\\), so it is odd and rows of \\(2\\) would not be equal. \\(750\\) ends in \\(0\\), passing both tests.",
        "misconceptionId": "G4-DIVTEST:r5-C"
      },
      {
        "text": "\\(750\\)",
        "correct": true,
        "feedback": "Correct. Passing the tests for \\(2\\) and \\(5\\) together needs the ones digit \\(0\\), and the only number between \\(746\\) and \\(756\\) that ends in \\(0\\) is \\(750\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number in a range that passes the tests for \\(2\\) and \\(5\\) together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r5-A",
        "description": "Chose \\(751\\)",
        "rootCause": "Divisibility Test Misapplied — Took the middle number of the range; \\(751\\) ends in \\(1\\), so it fails both tests.",
        "remediation": "Only the ending \\(0\\) passes both, and \\(750\\) is the one in the range."
      },
      {
        "misconceptionId": "G4-PARITY:r5-B",
        "description": "Chose \\(747\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the divisors \\(2\\) and \\(5\\) to get the ones digit \\(7\\); \\(747\\) ends in \\(7\\), which is odd and not \\(0\\) or \\(5\\), so both tests fail.",
        "remediation": "\\(750\\) ends in \\(0\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:r5-C",
        "description": "Chose \\(755\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(5\\); \\(755\\) ends in \\(5\\), so it is odd and rows of \\(2\\) would not be equal.",
        "remediation": "\\(750\\) ends in \\(0\\), passing both tests."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Vijay says, \"Every square number is a multiple of \\(4\\).\" Which of these numbers can be used to test the claim?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Multiplied \\(2 × 2 × 2 = 8\\) and took it as a square, but a square uses the same number twice, not three times; \\(8\\) is not a square, so it cannot test a claim about squares.",
        "misconceptionId": "G4-COUNTEREX:r6-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\) is a square number, so it can test the claim; and \\(25\\) is not a multiple of \\(4\\), so it even shows the claim is false."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Picked a multiple of \\(4\\) to match the claim, but the claim is about square numbers; \\(20\\) is not a square, so it cannot test it.",
        "misconceptionId": "G4-COUNTEREX:r6-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Took \\(35\\) as a square because it sits next to \\(36 = 6 × 6\\), but a number beside a square is not itself a square; \\(35\\) cannot test the claim.",
        "misconceptionId": "G4-COUNTEREX:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a number that can test a claim about square numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r6-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Claim Accepted Without Checking It — Multiplied \\(2 × 2 × 2 = 8\\) and took it as a square, but a square uses the same number twice, not three times; \\(8\\) is not a square, so it cannot test a claim about squares.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r6-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a multiple of \\(4\\) to match the claim, but the claim is about square numbers; \\(20\\) is not a square, so it cannot test it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r6-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Claim Accepted Without Checking It — Took \\(35\\) as a square because it sits next to \\(36 = 6 × 6\\), but a number beside a square is not itself a square; \\(35\\) cannot test the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Anita counts in fours: \\(4\\); \\(8\\); \\(12\\); and more. She says the 35th number will be even. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because every number you say counting in fours is even.",
        "correct": true,
        "feedback": "Correct. Counting in fours adds even \\(4\\) each time, and even + even is even, so every number said is even — the 35th is \\(35 × 4 = 140\\)."
      },
      {
        "text": "Cannot tell, because only the first three numbers are shown.",
        "correct": false,
        "feedback": "Chose \"cannot tell\". Thought the pattern might change after three numbers; the rule is fixed, add \\(4\\) each time, and every number it makes is even, including the 35th, which is \\(140\\).",
        "misconceptionId": "G4-PARITY:r7-B"
      },
      {
        "text": "No, because the last digits keep changing, so an odd digit must come sooner or later.",
        "correct": false,
        "feedback": "Chose \"no, an odd digit must come\". Saw the last digits change, \\(4\\); \\(8\\); \\(2\\); \\(6\\); \\(0\\), and thought they would reach an odd digit; they only repeat these five even digits, so every number is even and the 35th is \\(140\\).",
        "misconceptionId": "G4-PARITY:r7-C"
      },
      {
        "text": "No, because \\(35\\) is odd, so the 35th number is odd.",
        "correct": false,
        "feedback": "Chose \"no, \\(35\\) is odd\". Took the parity from the position \\(35\\) instead of the number said; the 35th number is \\(140\\), which ends in even \\(0\\).",
        "misconceptionId": "G4-PARITY:r7-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r7-B",
        "description": "Chose Cannot tell, because only the first three numbers are shown.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Thought the pattern might change after three numbers; the rule is fixed, add \\(4\\) each time, and every number it makes is even, including the 35th, which is \\(140\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r7-C",
        "description": "Chose No, because the last digits keep changing, so an odd digit must come sooner or later.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — An odd digit must come\".",
        "remediation": "Saw the last digits change, \\(4\\); \\(8\\); \\(2\\); \\(6\\); \\(0\\), and thought they would reach an odd digit; they only repeat these five even digits, so every number is even and the 35th is \\(140\\)."
      },
      {
        "misconceptionId": "G4-PARITY:r7-D",
        "description": "Chose No, because \\(35\\) is odd, so the 35th number is odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — \\(35\\) is odd\".",
        "remediation": "Took the parity from the position \\(35\\) instead of the number said; the 35th number is \\(140\\), which ends in even \\(0\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "How many square numbers are there between \\(20\\) and \\(150\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Subtracted the square roots \\(12 − 5 = 7\\), but both ends count: \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\); \\(10\\); \\(11\\); \\(12\\) is eight numbers, so there are eight squares from \\(25\\) to \\(144\\).",
        "misconceptionId": "G4-SQUARE:r8-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted from \\(1 × 1\\) and ignored the lower limit; \\(1\\); \\(4\\); \\(9\\); \\(16\\) are all below \\(20\\). Only \\(25\\) up to \\(144\\) are between \\(20\\) and \\(150\\) — eight numbers.",
        "misconceptionId": "G4-COUNT:r8-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. The squares from \\(5 × 5 = 25\\) up to \\(12 × 12 = 144\\) all lie between \\(20\\) and \\(150\\): \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\); \\(100\\); \\(121\\); \\(144\\) — eight of them."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted \\(16 = 4 × 4\\) as well, but \\(16\\) is less than \\(20\\), so it is outside. Between \\(20\\) and \\(150\\) there are eight: \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\); \\(100\\); \\(121\\); \\(144\\).",
        "misconceptionId": "G4-COUNT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the square numbers between two limits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:r8-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Square Number Confused — Subtracted the square roots \\(12 − 5 = 7\\), but both ends count: \\(5\\); \\(6\\); \\(7\\); \\(8\\); \\(9\\); \\(10\\); \\(11\\); \\(12\\) is eight numbers, so there are eight squares from \\(25\\) to \\(144\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G4-COUNT:r8-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Counting Off-By-One — Counted from \\(1 × 1\\) and ignored the lower limit; \\(1\\); \\(4\\); \\(9\\); \\(16\\) are all below \\(20\\).",
        "remediation": "Only \\(25\\) up to \\(144\\) are between \\(20\\) and \\(150\\) — eight numbers."
      },
      {
        "misconceptionId": "G4-COUNT:r8-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Off-By-One — Counted \\(16 = 4 × 4\\) as well, but \\(16\\) is less than \\(20\\), so it is outside.",
        "remediation": "Between \\(20\\) and \\(150\\) there are eight: \\(25\\); \\(36\\); \\(49\\); \\(64\\); \\(81\\); \\(100\\); \\(121\\); \\(144\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Kavya says every multiple of \\(12\\) is a multiple of \\(6\\). Joy says every multiple of \\(12\\) is a multiple of \\(8\\). Who is right, and why?",
    "options": [
      {
        "text": "Only Kavya, because \\(12 = 6 × 2\\), but \\(12\\) itself is not a multiple of \\(8\\).",
        "correct": true,
        "feedback": "Correct. \\(12 = 6 × 2\\), so every multiple of \\(12\\) is in the sixes count; but \\(12\\) is a multiple of \\(12\\) and the eights count \\(8\\); \\(16\\); \\(24\\) skips it, so Joy is wrong."
      },
      {
        "text": "Only Joy, because \\(8\\) is bigger than \\(6\\), so its count must be the stronger one.",
        "correct": false,
        "feedback": "Chose \"only Joy\". Judged by the size of \\(8\\) instead of testing the claim; the eights count \\(8\\); \\(16\\); \\(24\\) skips \\(12\\), so Joy is wrong, while every multiple of \\(12\\) is in the sixes count.",
        "misconceptionId": "G4-COUNTEREX:r9-B"
      },
      {
        "text": "Both of them, because \\(6\\), \\(8\\) and \\(12\\) are all even numbers.",
        "correct": false,
        "feedback": "Chose \"both of them\". Used the fact that all the numbers are even; being even does not make one count sit inside another, and \\(12\\) is not in the eights count.",
        "misconceptionId": "G4-PARITY:r9-C"
      },
      {
        "text": "Neither of them, because \\(12\\) breaks Joy's claim, so both claims fail.",
        "correct": false,
        "feedback": "Chose \"neither\". Found that \\(12\\) breaks Joy's claim and decided that one failure breaks both; \\(12 = 6 × 2\\), so Kavya's claim still holds for every multiple of \\(12\\).",
        "misconceptionId": "G4-COUNTEREX:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which of two claims about multiples is true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r9-B",
        "description": "Chose Only Joy, because \\(8\\) is bigger than \\(6\\), so its count must be the stronger one.",
        "rootCause": "Claim Accepted Without Checking It — Judged by the size of \\(8\\) instead of testing the claim; the eights count \\(8\\); \\(16\\); \\(24\\) skips \\(12\\), so Joy is wrong, while every multiple of \\(12\\) is in the sixes count.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-PARITY:r9-C",
        "description": "Chose Both of them, because \\(6\\), \\(8\\) and \\(12\\) are all even numbers.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Used the fact that all the numbers are even; being even does not make one count sit inside another, and \\(12\\) is not in the eights count.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r9-D",
        "description": "Chose Neither of them, because \\(12\\) breaks Joy's claim, so both claims fail.",
        "rootCause": "Claim Accepted Without Checking It — Found that \\(12\\) breaks Joy's claim and decided that one failure breaks both; \\(12 = 6 × 2\\), so Kavya's claim still holds for every multiple of \\(12\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence has two hidden terms: \\(5\\); \\(13\\); ?; ?; \\(37\\). Which pair fills the gaps in order?",
    "options": [
      {
        "text": "\\(25\\); \\(37\\)",
        "correct": false,
        "feedback": "Chose \\(25\\); \\(37\\). Split the jump from \\(13\\) to \\(37\\) into two equal steps of \\(12\\), but three steps are needed to get from the 2nd term to the 5th; the step is \\(13 − 5 = 8\\), so the terms are \\(21\\) and \\(29\\).",
        "misconceptionId": "G4-RULE:r10-A"
      },
      {
        "text": "\\(21\\); \\(29\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(13 − 5 = 8\\): \\(13 + 8 = 21\\), \\(21 + 8 = 29\\), and the check \\(29 + 8 = 37\\) works."
      },
      {
        "text": "\\(29\\); \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(29\\); \\(21\\). Counted back from \\(37\\) in steps of \\(8\\) and wrote the terms in that order; the sequence goes up, so in order the gaps hold \\(21\\) and then \\(29\\).",
        "misconceptionId": "G4-RULE:r10-C"
      },
      {
        "text": "\\(22\\); \\(31\\)",
        "correct": false,
        "feedback": "Chose \\(22\\); \\(31\\). Counted from \\(5\\) up to \\(13\\) with both ends included, getting a step of \\(9\\); the step is \\(8\\), so the terms are \\(21\\) and \\(29\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for filling hidden terms by counting on in equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:r10-A",
        "description": "Chose \\(25\\); \\(37\\)",
        "rootCause": "Sequence Rule Misread — Split the jump from \\(13\\) to \\(37\\) into two equal steps of \\(12\\), but three steps are needed to get from the 2nd term to the 5th; the step is \\(13 − 5 = 8\\), so the terms are \\(21\\) and \\(29\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r10-C",
        "description": "Chose \\(29\\); \\(21\\)",
        "rootCause": "Sequence Rule Misread — Counted back from \\(37\\) in steps of \\(8\\) and wrote the terms in that order; the sequence goes up, so in order the gaps hold \\(21\\) and then \\(29\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r10-D",
        "description": "Chose \\(22\\); \\(31\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted from \\(5\\) up to \\(13\\) with both ends included, getting a step of \\(9\\); the step is \\(8\\), so the terms are \\(21\\) and \\(29\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "How many of the numbers \\(250\\); \\(416\\); \\(630\\); \\(905\\); \\(718\\) are divisible by \\(10\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted the even numbers; \\(416\\) and \\(718\\) are even but do not end in \\(0\\), so they are not divisible by \\(10\\). Only \\(250\\) and \\(630\\) are.",
        "misconceptionId": "G4-DIVTEST:r11-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Looked at the tens digit instead of the ones digit; \\(905\\) has \\(0\\) in the tens place, but the test for \\(10\\) looks at the ones digit, and \\(250\\) and \\(630\\) end in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:r11-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted the numbers ending in \\(0\\) or \\(5\\); that is the test for \\(5\\), and \\(905\\) ends in \\(5\\), not \\(0\\), so only \\(2\\) numbers pass the test for \\(10\\).",
        "misconceptionId": "G4-DIVTEST:r11-C"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Check the ones digits: \\(250\\) and \\(630\\) end in \\(0\\), so \\(2\\) of the numbers are divisible by \\(10\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the numbers in a list that pass the test for \\(10\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r11-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Divisibility Test Misapplied — Counted the even numbers; \\(416\\) and \\(718\\) are even but do not end in \\(0\\), so they are not divisible by \\(10\\).",
        "remediation": "Only \\(250\\) and \\(630\\) are."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Looked at the tens digit instead of the ones digit; \\(905\\) has \\(0\\) in the tens place, but the test for \\(10\\) looks at the ones digit, and \\(250\\) and \\(630\\) end in \\(0\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Divisibility Test Misapplied — Counted the numbers ending in \\(0\\) or \\(5\\); that is the test for \\(5\\), and \\(905\\) ends in \\(5\\), not \\(0\\), so only \\(2\\) numbers pass the test for \\(10\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Rohan says, \"Every multiple of \\(8\\) is also a multiple of \\(12\\).\" Which number shows he is wrong?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the two numbers, \\(8 + 12 = 20\\), and used the sum; \\(20\\) is not a multiple of \\(8\\), so it cannot show his statement wrong.",
        "misconceptionId": "G4-COUNTEREX:r12-A"
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Multiplied the two numbers, \\(8 × 12 = 96\\), and used the product; \\(96\\) is a multiple of \\(8\\) and of \\(12\\), so it fits his statement instead of breaking it.",
        "misconceptionId": "G4-COUNTEREX:r12-B"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(40 = 8 × 5\\) is a multiple of \\(8\\), but \\(40 ÷ 12 = 3\\) remainder \\(4\\), so \\(40\\) is not a multiple of \\(12\\); one such number proves him wrong."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Picked a multiple of \\(12\\), the second number, instead of a multiple of \\(8\\); \\(36\\) is not in the eights count, so his statement says nothing about it. \\(40\\) is a multiple of \\(8\\) and not of \\(12\\).",
        "misconceptionId": "G4-COUNTEREX:r12-D"
      }
    ],
    "backward": "Multiples, from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r12-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Claim Accepted Without Checking It — Added the two numbers, \\(8 + 12 = 20\\), and used the sum; \\(20\\) is not a multiple of \\(8\\), so it cannot show his statement wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r12-B",
        "description": "Chose \\(96\\)",
        "rootCause": "Claim Accepted Without Checking It — Multiplied the two numbers, \\(8 × 12 = 96\\), and used the product; \\(96\\) is a multiple of \\(8\\) and of \\(12\\), so it fits his statement instead of breaking it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r12-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a multiple of \\(12\\), the second number, instead of a multiple of \\(8\\); \\(36\\) is not in the eights count, so his statement says nothing about it.",
        "remediation": "\\(40\\) is a multiple of \\(8\\) and not of \\(12\\)."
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
  title: "Factors, Multiples and Patterns — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Odd and even numbers, multiples, divisibility rules, factors and square numbers, number sequences, and repeating patterns and testing statements — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from clues, testing whether a statement is true, and using division to find places in a repeating pattern. Many questions join two ideas, so write your working before you choose. It is untimed. A box like □ stands for a missing digit.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
