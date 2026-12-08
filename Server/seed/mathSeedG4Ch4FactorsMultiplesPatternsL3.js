// Factors, Multiples and Patterns — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-factors-multiples-patterns-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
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
    "question": "At assembly, \\(17\\) children of Class \\(3\\) join \\(13\\) of Class \\(4\\), then \\(10\\) more come. Is the total odd or even, and why?",
    "options": [
      {
        "text": "Odd, because \\(17\\) and \\(13\\) are odd, and odd numbers give odd totals.",
        "correct": false,
        "feedback": "Chose \"odd numbers give odd totals\". Assumed the two odd numbers keep the total odd; odd + odd is even — \\(17 + 13 = 30\\) — and \\(30 + 10 = 40\\) is even.",
        "misconceptionId": "G4-PARITY:r1-A"
      },
      {
        "text": "Odd, because the biggest number \\(17\\) is odd, and the biggest number decides.",
        "correct": false,
        "feedback": "Chose \"the biggest number decides\". Took the parity from \\(17\\) alone; every number counts — \\(17 + 13 = 30\\), then \\(30 + 10 = 40\\), both even.",
        "misconceptionId": "G4-PARITY:r1-B"
      },
      {
        "text": "Odd, because a total of three groups is always odd.",
        "correct": false,
        "feedback": "Chose \"three groups make odd\". Counted the three groups and took the parity from that count; parity comes from the numbers — \\(17 + 13 + 10 = 40\\), which is even.",
        "misconceptionId": "G4-PARITY:r1-C"
      },
      {
        "text": "Even, because \\(17 + 13\\) is odd + odd, which is even, and even + \\(10\\) stays even.",
        "correct": true,
        "feedback": "Correct. \\(17\\) and \\(13\\) are odd, so \\(17 + 13 = 30\\) is even; \\(30 + 10\\) is even + even, so the total \\(40\\) is even."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding if a total added in steps is odd or even.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r1-A",
        "description": "Chose Odd, because \\(17\\) and \\(13\\) are odd, and odd numbers give odd totals.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed the two odd numbers keep the total odd; odd + odd is even — \\(17 + 13 = 30\\) — and \\(30 + 10 = 40\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r1-B",
        "description": "Chose Odd, because the biggest number \\(17\\) is odd, and the biggest number decides.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the parity from \\(17\\) alone; every number counts — \\(17 + 13 = 30\\), then \\(30 + 10 = 40\\), both even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r1-C",
        "description": "Chose Odd, because a total of three groups is always odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted the three groups and took the parity from that count; parity comes from the numbers — \\(17 + 13 + 10 = 40\\), which is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Lakshmi says every multiple of \\(4\\) is a square number. Which number shows that she is wrong?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Picked a multiple of \\(4\\) that IS a square, since \\(16 = 4 × 4\\), so it agrees with Lakshmi instead of showing her wrong. \\(12\\) is a multiple of \\(4\\) but not a square.",
        "misconceptionId": "G4-SQUARE:r2-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Reversed the claim and found a square, \\(25 = 5 × 5\\), that is not a multiple of \\(4\\), but her claim starts from multiples of \\(4\\), so the example must be one. \\(12\\) is.",
        "misconceptionId": "G4-COUNTEREX:r2-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 4 × 3\\) is a multiple of \\(4\\), and no number times itself gives \\(12\\), so \\(12\\) is not square and Lakshmi is wrong."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Picked an even number, but counting \\(4\\); \\(8\\); \\(12\\); \\(16\\) skips \\(14\\), so \\(14\\) is not a multiple of \\(4\\) and cannot test the claim. \\(12\\) is a multiple of \\(4\\) and not square.",
        "misconceptionId": "G4-COUNTEREX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that shows Kiran's claim about squares is wrong.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:r2-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Square Number Confused — Picked a multiple of \\(4\\) that IS a square, since \\(16 = 4 × 4\\), so it agrees with Lakshmi instead of showing her wrong.",
        "remediation": "\\(12\\) is a multiple of \\(4\\) but not a square."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r2-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Claim Accepted Without Checking It — Reversed the claim and found a square, \\(25 = 5 × 5\\), that is not a multiple of \\(4\\), but her claim starts from multiples of \\(4\\), so the example must be one.",
        "remediation": "\\(12\\) is."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r2-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked an even number, but counting \\(4\\); \\(8\\); \\(12\\); \\(16\\) skips \\(14\\), so \\(14\\) is not a multiple of \\(4\\) and cannot test the claim.",
        "remediation": "\\(12\\) is a multiple of \\(4\\) and not square."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Lakshmi pays a price exactly with only ₹ \\(50\\) notes. The price is more than ₹ \\(560\\) and less than ₹ \\(640\\). What is the price?",
    "options": [
      {
        "text": "₹ \\(600\\)",
        "correct": true,
        "feedback": "Correct. Count in fifties: \\(550\\); \\(600\\); \\(650\\). Only \\(600\\) is more than \\(560\\) and less than \\(640\\)."
      },
      {
        "text": "₹ \\(550\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(550\\). Stopped below the range; \\(550\\) is less than \\(560\\), so it cannot be the price.",
        "misconceptionId": "G4-ORDER:r3-B"
      },
      {
        "text": "₹ \\(650\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(650\\). Went past the range; \\(650\\) is more than \\(640\\), so it cannot be the price.",
        "misconceptionId": "G4-OTHER:r3-C"
      },
      {
        "text": "₹ \\(575\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(575\\). Counted in twenty-fives instead of fifties; ₹ \\(50\\) notes cannot make \\(575\\), because \\(575\\) ends in \\(75\\).",
        "misconceptionId": "G4-COUNT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a multiple of \\(50\\) between two bounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r3-B",
        "description": "Chose ₹ \\(550\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Stopped below the range; \\(550\\) is less than \\(560\\), so it cannot be the price.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-OTHER:r3-C",
        "description": "Chose ₹ \\(650\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Went past the range; \\(650\\) is more than \\(640\\), so it cannot be the price.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-COUNT:r3-D",
        "description": "Chose ₹ \\(575\\)",
        "rootCause": "Counting Off-By-One — Counted in twenty-fives instead of fifties; ₹ \\(50\\) notes cannot make \\(575\\), because \\(575\\) ends in \\(75\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The temperature fell by the same amount each hour: \\(17\\); \\(11\\); \\(5\\); \\(−1\\). What will the next reading be?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Subtracted \\(1\\) from \\(6\\) instead of \\(6\\) from \\(−1\\), swapping to stay above zero; \\(−1 − 6 = −7\\).",
        "misconceptionId": "G4-NEGATIVE:r4-A"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. The fall is \\(17 − 11 = 6\\) each hour, so the next reading is \\(−1 − 6 = −7\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Stopped at zero, treating it as the lowest reading; the scale continues below zero, so \\(−1 − 6 = −7\\).",
        "misconceptionId": "G4-NEGATIVE:r4-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). Counted back \\(6\\) from \\(−1\\) with \\(−1\\) itself as the first count; six whole steps below \\(−1\\) is \\(−7\\).",
        "misconceptionId": "G4-MULTIPLES:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a pattern across zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r4-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Negative Number Error (Temperature) — Subtracted \\(1\\) from \\(6\\) instead of \\(6\\) from \\(−1\\), swapping to stay above zero; \\(−1 − 6 = −7\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r4-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Negative Number Error (Temperature) — Stopped at zero, treating it as the lowest reading; the scale continues below zero, so \\(−1 − 6 = −7\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r4-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted back \\(6\\) from \\(−1\\) with \\(−1\\) itself as the first count; six whole steps below \\(−1\\) is \\(−7\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "□ stands for the missing digit. Arjun's number \\(83\\)□ must pass both the test for \\(2\\) and the test for \\(5\\). What is □?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the divisors \\(2\\) and \\(5\\) to get a digit; \\(837\\) ends in \\(7\\), which is odd and not \\(0\\) or \\(5\\), so both tests fail. Only the ending \\(0\\) works.",
        "misconceptionId": "G4-PARITY:r5-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Applied only the test for \\(2\\); \\(832\\) is even but does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails. Only the ending \\(0\\) passes both.",
        "misconceptionId": "G4-DIVTEST:r5-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Applied only the test for \\(5\\); \\(835\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\). Only the ending \\(0\\) passes both.",
        "misconceptionId": "G4-DIVTEST:r5-C"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. The test for \\(5\\) needs the ending \\(0\\) or \\(5\\), and the test for \\(2\\) needs an even ending; only \\(0\\) does both, giving \\(830\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a ones digit that satisfies two divisibility tests at once.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r5-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the divisors \\(2\\) and \\(5\\) to get a digit; \\(837\\) ends in \\(7\\), which is odd and not \\(0\\) or \\(5\\), so both tests fail.",
        "remediation": "Only the ending \\(0\\) works."
      },
      {
        "misconceptionId": "G4-DIVTEST:r5-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(2\\); \\(832\\) is even but does not end in \\(0\\) or \\(5\\), so the test for \\(5\\) fails.",
        "remediation": "Only the ending \\(0\\) passes both."
      },
      {
        "misconceptionId": "G4-DIVTEST:r5-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(5\\); \\(835\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\).",
        "remediation": "Only the ending \\(0\\) passes both."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Padma strings \\(26\\) beads in the repeating group gold; silver; silver; silver. How many gold beads does she use?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Dropped the \\(2\\) leftover beads after the \\(6\\) full groups, but they begin with a gold bead, so one more gold is strung.",
        "misconceptionId": "G4-REPEAT:r6-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(26 ÷ 4 = 6\\) remainder \\(2\\), so \\(6\\) full groups hold one gold each; the leftover pair gold; silver adds one more. \\(6 + 1 = 7\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Divided \\(26\\) by \\(3\\), missing one silver bead in the group of four; \\(26 ÷ 4 = 6\\) remainder \\(2\\) is the right division.",
        "misconceptionId": "G4-REPEAT:r6-C"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Counted the silver beads; \\(6\\) groups of \\(3\\) silvers plus \\(1\\) leftover silver makes \\(19\\), but the question asks for gold.",
        "misconceptionId": "G4-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting stars in the first \\(23\\) festival lights.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:r6-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Dropped the \\(2\\) leftover beads after the \\(6\\) full groups, but they begin with a gold bead, so one more gold is strung.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r6-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(26\\) by \\(3\\), missing one silver bead in the group of four; \\(26 ÷ 4 = 6\\) remainder \\(2\\) is the right division.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r6-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Value Reported — Counted the silver beads; \\(6\\) groups of \\(3\\) silvers plus \\(1\\) leftover silver makes \\(19\\), but the question asks for gold.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Two train coaches have numbers that add up to \\(431\\). One coach is numbered \\(258\\). Is the other coach number odd or even, and why?",
    "options": [
      {
        "text": "Odd, because an even number needs an odd number to make an odd total.",
        "correct": true,
        "feedback": "Correct. \\(431\\) is odd and \\(258\\) is even; even + odd is odd, so the other number must be odd — in fact \\(431 − 258 = 173\\)."
      },
      {
        "text": "Even, because the other number must match even \\(258\\).",
        "correct": false,
        "feedback": "Chose \"even, to match \\(258\\)\". Assumed the two numbers must share their parity; even + even gives an even total, not \\(431\\) — the other number is \\(173\\), which is odd.",
        "misconceptionId": "G4-PARITY:r7-B"
      },
      {
        "text": "Odd, because an odd total comes from two odd numbers.",
        "correct": false,
        "feedback": "Chose \"odd, two odds needed\". Assumed an odd total comes from odd + odd; odd + odd is even, so two odd numbers could never make \\(431\\) — it is even + odd that is odd.",
        "misconceptionId": "G4-PARITY:r7-C"
      },
      {
        "text": "Even, because the other number is \\(431 − 258\\), and odd − even is even.",
        "correct": false,
        "feedback": "Chose \"even, odd − even is even\". Applied a wrong rule to \\(431 − 258\\); odd − even is odd, because one is left unpaired — \\(431 − 258 = 173\\), which is odd.",
        "misconceptionId": "G4-PARITY:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding if a missing number in an addition is odd or even.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r7-B",
        "description": "Chose Even, because the other number must match even \\(258\\).",
        "rootCause": "Odd or Even Judged by the Wrong Digit — To match \\(258\\)\".",
        "remediation": "Assumed the two numbers must share their parity; even + even gives an even total, not \\(431\\) — the other number is \\(173\\), which is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r7-C",
        "description": "Chose Odd, because an odd total comes from two odd numbers.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Two odds needed\".",
        "remediation": "Assumed an odd total comes from odd + odd; odd + odd is even, so two odd numbers could never make \\(431\\) — it is even + odd that is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r7-D",
        "description": "Chose Even, because the other number is \\(431 − 258\\), and odd − even is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Odd − even is even\".",
        "remediation": "Applied a wrong rule to \\(431 − 258\\); odd − even is odd, because one is left unpaired — \\(431 − 258 = 173\\), which is odd."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Nikhil writes four statements about numbers. Which statement is true?",
    "options": [
      {
        "text": "\\(30\\) is a square number and a factor of \\(60\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(30\\). Took \\(30\\) as a square because \\(5 × 6 = 30\\), but the two factors must be equal. \\(30\\) is a factor of \\(60\\), yet both parts must be true; the statement about \\(36\\) is.",
        "misconceptionId": "G4-SQUARE:r8-A"
      },
      {
        "text": "\\(25\\) is a square number and a factor of \\(60\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(25\\). Divided \\(60\\) by \\(25\\), got \\(2\\) remainder \\(10\\), and ignored the remainder, so \\(25\\) is not a factor of \\(60\\) even though \\(25 = 5 × 5\\) is square. The statement about \\(36\\) is true.",
        "misconceptionId": "G4-PARITY:r8-B"
      },
      {
        "text": "\\(36\\) is a square number and a factor of \\(72\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 6 × 6\\), so it is square, and \\(36 × 2 = 72\\), so \\(36\\) is a factor of \\(72\\). Both parts are true."
      },
      {
        "text": "\\(18\\) is a square number and a factor of \\(36\\)",
        "correct": false,
        "feedback": "Chose the statement about \\(18\\). Took \\(18\\) as a square because \\(9 + 9 = 18\\), but adding equal numbers makes a double, and squares multiply: \\(9 × 9 = 81\\). \\(18\\) is a factor of \\(36\\), yet both parts must be true.",
        "misconceptionId": "G4-SQUARE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing statements about \\(25\\) and \\(50\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:r8-A",
        "description": "Chose \\(30\\) is a square number and a factor of \\(60\\)",
        "rootCause": "Square Number Confused — Took \\(30\\) as a square because \\(5 × 6 = 30\\), but the two factors must be equal.",
        "remediation": "\\(30\\) is a factor of \\(60\\), yet both parts must be true; the statement about \\(36\\) is."
      },
      {
        "misconceptionId": "G4-PARITY:r8-B",
        "description": "Chose \\(25\\) is a square number and a factor of \\(60\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Divided \\(60\\) by \\(25\\), got \\(2\\) remainder \\(10\\), and ignored the remainder, so \\(25\\) is not a factor of \\(60\\) even though \\(25 = 5 × 5\\) is square.",
        "remediation": "The statement about \\(36\\) is true."
      },
      {
        "misconceptionId": "G4-SQUARE:r8-D",
        "description": "Chose \\(18\\) is a square number and a factor of \\(36\\)",
        "rootCause": "Square Number Confused — Took \\(18\\) as a square because \\(9 + 9 = 18\\), but adding equal numbers makes a double, and squares multiply: \\(9 × 9 = 81\\).",
        "remediation": "\\(18\\) is a factor of \\(36\\), yet both parts must be true."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Sita can pay an amount exactly with only ₹ \\(50\\) notes, and also exactly with only ₹ \\(100\\) notes. Which could be the amount?",
    "options": [
      {
        "text": "₹ \\(800\\)",
        "correct": true,
        "feedback": "Correct. \\(800\\) is eight ₹ \\(100\\) notes, and it ends in \\(00\\), so sixteen ₹ \\(50\\) notes also make it."
      },
      {
        "text": "₹ \\(810\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(810\\). Treated ending in \\(0\\) as enough for both notes, but \\(810\\) is not in the fifties count: \\(800\\); \\(850\\).",
        "misconceptionId": "G4-DIVTEST:r9-B"
      },
      {
        "text": "₹ \\(750\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(750\\). Counted in steps of \\(150\\), one note of each kind — \\(150\\); \\(300\\); \\(450\\); \\(600\\); \\(750\\) — but ₹ \\(100\\) notes alone cannot make \\(750\\).",
        "misconceptionId": "G4-STEPCOUNT:r9-C"
      },
      {
        "text": "₹ \\(850\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(850\\). Checked only the ₹ \\(50\\) notes; \\(850\\) ends in \\(50\\), so ₹ \\(100\\) notes would leave ₹ \\(50\\) unpaid.",
        "misconceptionId": "G4-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that fits two multiple conditions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r9-B",
        "description": "Chose ₹ \\(810\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(0\\) as enough for both notes, but \\(810\\) is not in the fifties count: \\(800\\); \\(850\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r9-C",
        "description": "Chose ₹ \\(750\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted in steps of \\(150\\), one note of each kind — \\(150\\); \\(300\\); \\(450\\); \\(600\\); \\(750\\) — but ₹ \\(100\\) notes alone cannot make \\(750\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r9-D",
        "description": "Chose ₹ \\(850\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the ₹ \\(50\\) notes; \\(850\\) ends in \\(50\\), so ₹ \\(100\\) notes would leave ₹ \\(50\\) unpaid.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Asha writes a doubling pattern. Her 5th term is \\(128\\). What was her 1st term?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Halved five times instead of four, going past the 1st term; four halvings back give \\(64\\); \\(32\\); \\(16\\); \\(8\\).",
        "misconceptionId": "G4-WRONGOP:r10-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. From the 5th term take four halvings: \\(128\\); \\(64\\); \\(32\\); \\(16\\); \\(8\\) — the 1st term is \\(8\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Halved only two times, stopping at the 3rd term; four halvings are needed: \\(128 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 8\\).",
        "misconceptionId": "G4-INCOMPLETE:r10-C"
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Subtracted \\(2\\) four times instead of halving four times: \\(128 − 8 = 120\\); halving undoes doubling, giving \\(8\\).",
        "misconceptionId": "G4-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards along a doubling sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r10-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Halved five times instead of four, going past the 1st term; four halvings back give \\(64\\); \\(32\\); \\(16\\); \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r10-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved only two times, stopping at the 3rd term; four halvings are needed: \\(128 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r10-D",
        "description": "Chose \\(120\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) four times instead of halving four times: \\(128 − 8 = 120\\); halving undoes doubling, giving \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "A hall's chairs make rows of \\(2\\) exactly and rows of \\(5\\) exactly. There are between \\(591\\) and \\(602\\) chairs. How many are there?",
    "options": [
      {
        "text": "\\(595\\)",
        "correct": false,
        "feedback": "Chose \\(595\\). Applied only the test for \\(5\\); \\(595\\) ends in \\(5\\), so it is odd and rows of \\(2\\) cannot be equal. \\(600\\) ends in \\(0\\), passing both tests.",
        "misconceptionId": "G4-DIVTEST:r11-A"
      },
      {
        "text": "\\(598\\)",
        "correct": false,
        "feedback": "Chose \\(598\\). Applied only the test for \\(2\\); \\(598\\) is even but ends in \\(8\\), not \\(0\\) or \\(5\\), so rows of \\(5\\) fail. \\(600\\) ends in \\(0\\), passing both tests.",
        "misconceptionId": "G4-DIVTEST:r11-B"
      },
      {
        "text": "\\(601\\)",
        "correct": false,
        "feedback": "Chose \\(601\\). Took the largest number in the range; \\(601\\) ends in \\(1\\), so it fails both tests. \\(600\\) is the number ending in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:r11-C"
      },
      {
        "text": "\\(600\\)",
        "correct": true,
        "feedback": "Correct. Both tests together need the ones digit \\(0\\); between \\(591\\) and \\(602\\) only \\(600\\) ends in \\(0\\), and \\(600 = 300 × 2 = 120 × 5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number in a range that passes the tests for \\(2\\) and \\(5\\) together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r11-A",
        "description": "Chose \\(595\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(5\\); \\(595\\) ends in \\(5\\), so it is odd and rows of \\(2\\) cannot be equal.",
        "remediation": "\\(600\\) ends in \\(0\\), passing both tests."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-B",
        "description": "Chose \\(598\\)",
        "rootCause": "Divisibility Test Misapplied — Applied only the test for \\(2\\); \\(598\\) is even but ends in \\(8\\), not \\(0\\) or \\(5\\), so rows of \\(5\\) fail.",
        "remediation": "\\(600\\) ends in \\(0\\), passing both tests."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-C",
        "description": "Chose \\(601\\)",
        "rootCause": "Divisibility Test Misapplied — Took the largest number in the range; \\(601\\) ends in \\(1\\), so it fails both tests.",
        "remediation": "\\(600\\) is the number ending in \\(0\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Nikhil says, \"Every multiple of \\(7\\) is an odd number.\" To check his claim, which number is useful to try?",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Picked a number with the digit \\(7\\) in it, but \\(17\\) is not in the \\(7\\) times table, so it cannot test a claim about multiples of \\(7\\).",
        "misconceptionId": "G4-COUNTEREX:r12-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Took a number from a different table; \\(24 = 6 × 4\\) is not a multiple of \\(7\\), so it says nothing about the claim.",
        "misconceptionId": "G4-COUNTEREX:r12-B"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(14 = 7 × 2\\) is a multiple of \\(7\\), so it can test the claim; \\(14\\) is even, so the claim is false."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Matched the word odd and picked an odd number, but \\(27\\) is not a multiple of \\(7\\), since \\(7 × 4 = 28\\); it cannot test the claim.",
        "misconceptionId": "G4-COUNTEREX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about square numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r12-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number with the digit \\(7\\) in it, but \\(17\\) is not in the \\(7\\) times table, so it cannot test a claim about multiples of \\(7\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r12-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Claim Accepted Without Checking It — Took a number from a different table; \\(24 = 6 × 4\\) is not a multiple of \\(7\\), so it says nothing about the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r12-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Claim Accepted Without Checking It — Matched the word odd and picked an odd number, but \\(27\\) is not a multiple of \\(7\\), since \\(7 × 4 = 28\\); it cannot test the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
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
