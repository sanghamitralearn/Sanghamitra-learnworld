// Integers, Powers and Roots — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-integers-powers-roots-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch1IntegersPowersRootsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-1-integers-powers-roots";
const CHAPTER_NAME = "Integers, Powers and Roots";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Integer operations, estimation and context",
  "C2": "Factors, multiples, primes and HCF/LCM",
  "C3": "Squares, cubes and roots",
  "C4": "Indices and index laws",
  "C5": "Order of operations and number types",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find \\(15 − 27\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Found the gap \\(27 − 15 = 12\\) but wrote it without a minus sign, although the larger number is the one being taken away.",
        "misconceptionId": "G7-SIGNRULE:w1-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Added \\(15 + 27 = 42\\), treating the subtraction as an addition, so the answer stayed above \\(0\\) although the number taken away is the bigger one.",
        "misconceptionId": "G7-COMPARE:w1-B"
      },
      {
        "text": "\\(−12\\)",
        "correct": true,
        "feedback": "Correct. \\(27 − 15 = 12\\), and the larger number is the one taken away, so \\(15 − 27 = −12\\)."
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). Counted the starting \\(15\\) as one of the steps down, so moved only \\(26\\) steps: \\(15 − 26 = −11\\), one step short of \\(27\\).",
        "misconceptionId": "G7-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Count down from \\(15\\) to \\(0\\) first, then keep counting to see how far past \\(0\\) you go.",
    "backward": "Adding and subtracting integers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:w1-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found the gap \\(27 − 15 = 12\\) but wrote it without a minus sign, although the larger number is the one being taken away.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-COMPARE:w1-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Values Not Actually Compared — Added \\(15 + 27 = 42\\), treating the subtraction as an addition, so the answer stayed above \\(0\\) although the number taken away is the bigger one.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-STEPCOUNT:w1-D",
        "description": "Chose \\(−11\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted the starting \\(15\\) as one of the steps down, so moved only \\(26\\) steps: \\(15 − 26 = −11\\), one step short of \\(27\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Count the 8s: \\(8 × 8 × 8 × 8\\).",
    "options": [
      {
        "text": "three 8s",
        "correct": false,
        "feedback": "Chose three 8s. Counted the × signs, of which there are \\(3\\), instead of the 8s; there are \\(4\\) eights, one more than the signs.",
        "misconceptionId": "G7-SIGN:w2-A"
      },
      {
        "text": "four 8s",
        "correct": true,
        "feedback": "Correct. Count each written \\(8\\): \\(8\\), \\(8\\), \\(8\\), \\(8\\) makes four 8s."
      },
      {
        "text": "two 8s",
        "correct": false,
        "feedback": "Chose two 8s. Counted pairs, \\(8 × 8\\) and \\(8 × 8\\), as \\(2\\) eights; each pair holds two 8s, so the \\(2\\) pairs hold \\(4\\).",
        "misconceptionId": "G7-PAIRS:w2-C"
      },
      {
        "text": "eight 8s",
        "correct": false,
        "feedback": "Chose eight 8s. Read the digit \\(8\\) as the number of 8s to count; only \\(4\\) eights are written.",
        "misconceptionId": "G7-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Touch each \\(8\\) as you count it and skip the signs between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w2-A",
        "description": "Chose three 8s",
        "rootCause": "Sign Error (Negative Numbers) — Counted the × signs, of which there are \\(3\\), instead of the 8s; there are \\(4\\) eights, one more than the signs.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-PAIRS:w2-C",
        "description": "Chose two 8s",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Counted pairs, \\(8 × 8\\) and \\(8 × 8\\), as \\(2\\) eights; each pair holds two 8s, so the \\(2\\) pairs hold \\(4\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-D",
        "description": "Chose eight 8s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the digit \\(8\\) as the number of 8s to count; only \\(4\\) eights are written.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which pair of numbers has a product of \\(24\\)?",
    "options": [
      {
        "text": "\\(3\\) and \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 8 = 24\\), so \\(3\\) and \\(8\\) multiply to make \\(24\\)."
      },
      {
        "text": "\\(10\\) and \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) and \\(14\\). Added the two numbers: \\(10 + 14 = 24\\), but a product needs them multiplied, and \\(10 × 14 = 140\\).",
        "misconceptionId": "G7-OTHER:w3-B"
      },
      {
        "text": "\\(30\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) and \\(6\\). Subtracted the two numbers: \\(30 − 6 = 24\\), but a product needs them multiplied, and \\(30 × 6 = 180\\).",
        "misconceptionId": "G7-OTHER:w3-C"
      },
      {
        "text": "\\(48\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(48\\) and \\(2\\). Divided the two numbers: \\(48 ÷ 2 = 24\\), but a product needs them multiplied, and \\(48 × 2 = 96\\).",
        "misconceptionId": "G7-OTHER:w3-D"
      }
    ],
    "retryHint": "Multiply the two numbers in each pair and see which product is \\(24\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w3-B",
        "description": "Chose \\(10\\) and \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the two numbers: \\(10 + 14 = 24\\), but a product needs them multiplied, and \\(10 × 14 = 140\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w3-C",
        "description": "Chose \\(30\\) and \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the two numbers: \\(30 − 6 = 24\\), but a product needs them multiplied, and \\(30 × 6 = 180\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w3-D",
        "description": "Chose \\(48\\) and \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided the two numbers: \\(48 ÷ 2 = 24\\), but a product needs them multiplied, and \\(48 × 2 = 96\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Work out \\(7 × 16\\).",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Added \\(7 + 16 = 23\\) instead of multiplying the two numbers. The product is \\(7 × 16 = 112\\).",
        "misconceptionId": "G7-OPSWAP:w4-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Multiplied \\(7 × 7 = 49\\), using the \\(7\\) twice and never using the \\(16\\). The product is \\(7 × 16 = 112\\).",
        "misconceptionId": "G7-DOUBLE:w4-B"
      },
      {
        "text": "\\(256\\)",
        "correct": false,
        "feedback": "Chose \\(256\\). Multiplied \\(16 × 16 = 256\\), using the \\(16\\) twice and never using the \\(7\\). The product is \\(7 × 16 = 112\\).",
        "misconceptionId": "G7-DOUBLE:w4-C"
      },
      {
        "text": "\\(112\\)",
        "correct": true,
        "feedback": "Correct. Split the \\(16\\): \\(7 × 16 = 7 × 10 + 7 × 6 = 70 + 42 = 112\\)."
      }
    ],
    "retryHint": "Split \\(16\\) into \\(10\\) and \\(6\\), multiply each part by \\(7\\), then put the two results together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w4-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7 + 16 = 23\\) instead of multiplying the two numbers.",
        "remediation": "The product is \\(7 × 16 = 112\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w4-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(7 × 7 = 49\\), using the \\(7\\) twice and never using the \\(16\\).",
        "remediation": "The product is \\(7 × 16 = 112\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w4-C",
        "description": "Chose \\(256\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(16 × 16 = 256\\), using the \\(16\\) twice and never using the \\(7\\).",
        "remediation": "The product is \\(7 × 16 = 112\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(6 × 6 × 6\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied \\(6 × 3 = 18\\), using the number of sixes as a multiplier instead of repeating \\(6\\). Three sixes multiplied give \\(6 × 6 = 36\\), then \\(36 × 6 = 216\\).",
        "misconceptionId": "G7-WRONGOP:w5-A"
      },
      {
        "text": "\\(216\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 6 = 36\\) and \\(36 × 6 = 216\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied only two sixes, \\(6 × 6 = 36\\), and stopped before the third six. Multiplying \\(36 × 6\\) gives \\(216\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(729\\)",
        "correct": false,
        "feedback": "Chose \\(729\\). Multiplied \\(3\\) by itself six times, \\(3 × 3 × 3 × 3 × 3 × 3 = 729\\), mixing up the number of sixes with the number being multiplied. Here \\(6\\) is the number multiplied, three times.",
        "misconceptionId": "G7-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Multiply the first two sixes together, then multiply that answer by the third six.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w5-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(6 × 3 = 18\\), using the number of sixes as a multiplier instead of repeating \\(6\\).",
        "remediation": "Three sixes multiplied give \\(6 × 6 = 36\\), then \\(36 × 6 = 216\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w5-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only two sixes, \\(6 × 6 = 36\\), and stopped before the third six.",
        "remediation": "Multiplying \\(36 × 6\\) gives \\(216\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w5-D",
        "description": "Chose \\(729\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(3\\) by itself six times, \\(3 × 3 × 3 × 3 × 3 × 3 = 729\\), mixing up the number of sixes with the number being multiplied.",
        "remediation": "Here \\(6\\) is the number multiplied, three times."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which list has only numbers with exactly two factors?",
    "options": [
      {
        "text": "\\(2\\), \\(3\\), \\(9\\), \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(9\\), \\(11\\). Called \\(9\\) prime because it is odd, but \\(9\\) has the three factors \\(1\\), \\(3\\) and \\(9\\).",
        "misconceptionId": "G7-PRIME:w6-A"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\). Counted \\(1\\) as having two factors, but \\(1\\) has only one factor, itself.",
        "misconceptionId": "G7-FACTORS:w6-B"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\), \\(3\\), \\(5\\) and \\(7\\) each have only the factors \\(1\\) and themselves, so each has exactly two."
      },
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(51\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(5\\), \\(51\\). Tested \\(51\\) only against \\(2\\) and \\(5\\) and kept it, but \\(51 = 3 × 17\\) has four factors.",
        "misconceptionId": "G7-FACTORS:w6-D"
      }
    ],
    "retryHint": "Count the factors of each number in a list, starting with \\(1\\) and the number itself.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:w6-A",
        "description": "Chose \\(2\\), \\(3\\), \\(9\\), \\(11\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Called \\(9\\) prime because it is odd, but \\(9\\) has the three factors \\(1\\), \\(3\\) and \\(9\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-FACTORS:w6-B",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted \\(1\\) as having two factors, but \\(1\\) has only one factor, itself.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-FACTORS:w6-D",
        "description": "Chose \\(2\\), \\(3\\), \\(5\\), \\(51\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Tested \\(51\\) only against \\(2\\) and \\(5\\) and kept it, but \\(51 = 3 × 17\\) has four factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find \\((−6) × 7\\).",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Multiplied \\(6 × 7 = 42\\) and left the answer positive, although a minus number times a plus number gives a minus.",
        "misconceptionId": "G7-NEGATIVE:w7-A"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). Subtracted \\(−6 − 7 = −13\\) instead of multiplying the two numbers.",
        "misconceptionId": "G7-OPSWAP:w7-B"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Added \\(−6 + 7 = 1\\) instead of multiplying the two numbers.",
        "misconceptionId": "G7-OPSWAP:w7-C"
      },
      {
        "text": "\\(−42\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\), and one minus factor makes the product a minus, so \\((−6) × 7 = −42\\)."
      }
    ],
    "retryHint": "Multiply \\(6 × 7\\) first, then think about whether the answer is more or less than \\(0\\).",
    "backward": "Multiplying and dividing integers where one is negative, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGATIVE:w7-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Negative Number Error (Temperature) — Multiplied \\(6 × 7 = 42\\) and left the answer positive, although a minus number times a plus number gives a minus.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-B",
        "description": "Chose \\(−13\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(−6 − 7 = −13\\) instead of multiplying the two numbers.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(−6 + 7 = 1\\) instead of multiplying the two numbers.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(3 × 3 × 3\\).",
    "options": [
      {
        "text": "\\(3 × 3 × 3 = 27\\)",
        "correct": true,
        "feedback": "Correct. First \\(3 × 3 = 9\\), then \\(9 × 3 = 27\\)."
      },
      {
        "text": "\\(3 × 3 × 3 = 12\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 12\\). Added the last \\(3\\) to the first product, \\(3 × 3 + 3 = 12\\), instead of multiplying by it.",
        "misconceptionId": "G7-OPSWAP:w8-B"
      },
      {
        "text": "\\(3 × 3 × 3 = 9\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 9\\). Stopped after multiplying the first two 3s, so \\(3 × 3 = 9\\) was left as the answer; the last \\(3\\) still has to be multiplied in.",
        "misconceptionId": "G7-OTHER:w8-C"
      },
      {
        "text": "\\(3 × 3 × 3 = 81\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 81\\). Multiplied by \\(3\\) once too often, \\(27 × 3 = 81\\), bringing in a fourth \\(3\\) that is not in the product.",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "Multiply the first two 3s, then multiply that answer by the last \\(3\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w8-B",
        "description": "Chose \\(3 × 3 × 3 = 12\\)",
        "rootCause": "Wrong Operation Substituted — Added the last \\(3\\) to the first product, \\(3 × 3 + 3 = 12\\), instead of multiplying by it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:w8-C",
        "description": "Chose \\(3 × 3 × 3 = 9\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Stopped after multiplying the first two 3s, so \\(3 × 3 = 9\\) was left as the answer; the last \\(3\\) still has to be multiplied in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose \\(3 × 3 × 3 = 81\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied by \\(3\\) once too often, \\(27 × 3 = 81\\), bringing in a fourth \\(3\\) that is not in the product.",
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
    "clusterName": "Integer operations, estimation and context",
    "question": "Find \\(−46 + 18\\).",
    "options": [
      {
        "text": "\\(−64\\)",
        "correct": false,
        "feedback": "Chose \\(−64\\). Subtracted instead of adding, \\(−46 − 18 = −64\\), so the answer moved further left instead of \\(18\\) steps right towards \\(0\\).",
        "misconceptionId": "G7-OPSWAP:d1-A"
      },
      {
        "text": "\\(−28\\)",
        "correct": true,
        "feedback": "Correct. \\(46 − 18 = 28\\), and the larger size carries the minus, so \\(−46 + 18 = −28\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Found the gap \\(46 − 18 = 28\\) but wrote it without the minus sign, although the larger size, \\(46\\), belongs to the minus number.",
        "misconceptionId": "G7-SIGNRULE:d1-C"
      },
      {
        "text": "\\(−29\\)",
        "correct": false,
        "feedback": "Chose \\(−29\\). Counted \\(−46\\) itself as the first of the \\(18\\) steps, so moved only \\(17\\) steps right: \\(−46 + 17 = −29\\).",
        "misconceptionId": "G7-ORIGIN:d1-D"
      }
    ],
    "backward": "Adding and subtracting integers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d1-A",
        "description": "Chose \\(−64\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\(−46 − 18 = −64\\), so the answer moved further left instead of \\(18\\) steps right towards \\(0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d1-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found the gap \\(46 − 18 = 28\\) but wrote it without the minus sign, although the larger size, \\(46\\), belongs to the minus number.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-ORIGIN:d1-D",
        "description": "Chose \\(−29\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted \\(−46\\) itself as the first of the \\(18\\) steps, so moved only \\(17\\) steps right: \\(−46 + 17 = −29\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Write \\(7 × 7 × 7 × 7\\) as a power.",
    "options": [
      {
        "text": "\\(7^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{3}\\). Counted the × signs, of which there are \\(3\\), as the index; the \\(7\\) is written \\(4\\) times, so the index is \\(4\\).",
        "misconceptionId": "G7-INDEX:d2-A"
      },
      {
        "text": "\\(4^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{7}\\). Swapped the base and the index, writing the count \\(4\\) as the base; the repeated number \\(7\\) must be the base.",
        "misconceptionId": "G7-INDEX:d2-B"
      },
      {
        "text": "\\(7^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{5}\\). Counted the base \\(7\\) once more on top of its \\(4\\) copies, giving \\(5\\) sevens; there are only \\(4\\) factors, so the index is \\(4\\).",
        "misconceptionId": "G7-INDEX:d2-C"
      },
      {
        "text": "\\(7^{4}\\)",
        "correct": true,
        "feedback": "Correct. The \\(7\\) is multiplied \\(4\\) times, so the base is \\(7\\) and the index is \\(4\\): \\(7 × 7 × 7 × 7 = 7^{4}\\)."
      }
    ],
    "backward": "Positive indices, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d2-A",
        "description": "Chose \\(7^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Counted the × signs, of which there are \\(3\\), as the index; the \\(7\\) is written \\(4\\) times, so the index is \\(4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-B",
        "description": "Chose \\(4^{7}\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index, writing the count \\(4\\) as the base; the repeated number \\(7\\) must be the base.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-C",
        "description": "Chose \\(7^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Counted the base \\(7\\) once more on top of its \\(4\\) copies, giving \\(5\\) sevens; there are only \\(4\\) factors, so the index is \\(4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which of these numbers is divisible by \\(9\\)?",
    "options": [
      {
        "text": "\\(525\\)",
        "correct": false,
        "feedback": "Chose \\(525\\). Added the digits: \\(5 + 2 + 5 = 12\\), a multiple of \\(3\\) but not of \\(9\\) (the multiples of \\(9\\) go \\(9\\), \\(18\\), \\(27\\)), so \\(525\\) passes the test for \\(3\\) only.",
        "misconceptionId": "G7-DIVRULE:d3-A"
      },
      {
        "text": "\\(548\\)",
        "correct": false,
        "feedback": "Chose \\(548\\). Added only the first two digits: \\(5 + 4 = 9\\), but all three digits count, and \\(5 + 4 + 8 = 17\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-MULTIPLES:d3-B"
      },
      {
        "text": "\\(540\\)",
        "correct": true,
        "feedback": "Correct. The digits add to \\(5 + 4 + 0 = 9\\), a multiple of \\(9\\), so \\(540\\) is divisible by \\(9\\)."
      },
      {
        "text": "\\(784\\)",
        "correct": false,
        "feedback": "Chose \\(784\\). Added the digits: \\(7 + 8 + 4 = 19\\), and took the \\(9\\) at the end as a sign of a multiple of \\(9\\), but \\(19\\) is not in the \\(9\\) times table (\\(18\\), \\(27\\)).",
        "misconceptionId": "G7-DIVRULE:d3-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVRULE:d3-A",
        "description": "Chose \\(525\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits: \\(5 + 2 + 5 = 12\\), a multiple of \\(3\\) but not of \\(9\\) (the multiples of \\(9\\) go \\(9\\), \\(18\\), \\(27\\)), so \\(525\\) passes the test for \\(3\\) only.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d3-B",
        "description": "Chose \\(548\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added only the first two digits: \\(5 + 4 = 9\\), but all three digits count, and \\(5 + 4 + 8 = 17\\) is not a multiple of \\(9\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-DIVRULE:d3-D",
        "description": "Chose \\(784\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits: \\(7 + 8 + 4 = 19\\), and took the \\(9\\) at the end as a sign of a multiple of \\(9\\), but \\(19\\) is not in the \\(9\\) times table (\\(18\\), \\(27\\)).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which describes \\(−9\\)?",
    "options": [
      {
        "text": "\\(−9\\) is an integer but not a natural number",
        "correct": true,
        "feedback": "Correct. The natural numbers are \\(1\\), \\(2\\), \\(3\\) … and the integers also include \\(0\\) and the negatives, so \\(−9\\) is an integer but not natural."
      },
      {
        "text": "\\(−9\\) is a natural number and an integer",
        "correct": false,
        "feedback": "Chose \\(−9\\) is a natural number and an integer. Counted \\(−9\\) as natural because it is a whole number, but the natural numbers \\(1\\), \\(2\\), \\(3\\) … never go below \\(1\\). So \\(−9\\) is an integer only.",
        "misconceptionId": "G7-COUNT:d4-B"
      },
      {
        "text": "\\(−9\\) is a natural number but not an integer",
        "correct": false,
        "feedback": "Chose \\(−9\\) is a natural number but not an integer. Reversed the two sets, treating the integers as a small set outside the natural numbers. Every natural number is an integer, and \\(−9\\) is an integer too.",
        "misconceptionId": "G7-OTHER:d4-C"
      },
      {
        "text": "\\(−9\\) is neither a natural number nor an integer",
        "correct": false,
        "feedback": "Chose \\(−9\\) is neither a natural number nor an integer. Treated the minus sign as meaning \"not a number of either kind\". Negative whole numbers are integers, so \\(−9\\) is an integer but not natural.",
        "misconceptionId": "G7-SIGNRULE:d4-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers natural numbers and integers as sets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d4-B",
        "description": "Chose \\(−9\\) is a natural number and an integer",
        "rootCause": "Counting Off-By-One — Counted \\(−9\\) as natural because it is a whole number, but the natural numbers \\(1\\), \\(2\\), \\(3\\) … never go below \\(1\\).",
        "remediation": "So \\(−9\\) is an integer only."
      },
      {
        "misconceptionId": "G7-OTHER:d4-C",
        "description": "Chose \\(−9\\) is a natural number but not an integer",
        "rootCause": "Not Yet Grouped (Grade 7) — Reversed the two sets, treating the integers as a small set outside the natural numbers.",
        "remediation": "Every natural number is an integer, and \\(−9\\) is an integer too."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d4-D",
        "description": "Chose \\(−9\\) is neither a natural number nor an integer",
        "rootCause": "Sign Rule for Products and Quotients Confused — Treated the minus sign as meaning \"not a number of either kind\".",
        "remediation": "Negative whole numbers are integers, so \\(−9\\) is an integer but not natural."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these is a square number?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Took \\(3 × 3 × 3 = 27\\), a number multiplied three times, for a square number. A square number is a whole number multiplied by itself once, and \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\).",
        "misconceptionId": "G7-ROOT:d5-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Multiplied neighbouring numbers \\(6 × 7 = 42\\), which is not a number times itself. The squares on either side are \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\).",
        "misconceptionId": "G7-ROOT:d5-B"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Judged \\(45\\) a square because it ends in \\(5\\), like \\(25 = 5 × 5\\). But \\(45\\) lies between \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\), so it is not a square.",
        "misconceptionId": "G7-ROOT:d5-C"
      },
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\), a whole number multiplied by itself, while \\(27\\), \\(42\\) and \\(45\\) lie between squares."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d5-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(3 × 3 × 3 = 27\\), a number multiplied three times, for a square number.",
        "remediation": "A square number is a whole number multiplied by itself once, and \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d5-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied neighbouring numbers \\(6 × 7 = 42\\), which is not a number times itself.",
        "remediation": "The squares on either side are \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d5-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Square and Cube Roots Confused — Judged \\(45\\) a square because it ends in \\(5\\), like \\(25 = 5 × 5\\).",
        "remediation": "But \\(45\\) lies between \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\), so it is not a square."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Work out \\(5 − (−4)^{2}\\).",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Took \\((−4)^{2}\\) as \\(−16\\), so \\(5 − (−16) = 21\\). Two negatives multiply to a positive: \\((−4) × (−4) = 16\\), and \\(5 − 16 = −11\\).",
        "misconceptionId": "G7-SIGNRULE:d6-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\((−4)^{2} = (−4) × (−4) = 16\\), then \\(5 − 16 = −11\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Subtracted the other way round, \\(16 − 5 = 11\\). The \\(5\\) comes first, so \\(5 − 16 = −11\\).",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). Doubled \\(4\\) to get \\(8\\) instead of multiplying \\(4\\) by itself, so \\(5 − 8 = −3\\). The square is \\((−4) × (−4) = 16\\), and \\(5 − 16 = −11\\).",
        "misconceptionId": "G7-OPSWAP:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d6-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\((−4)^{2}\\) as \\(−16\\), so \\(5 − (−16) = 21\\).",
        "remediation": "Two negatives multiply to a positive: \\((−4) × (−4) = 16\\), and \\(5 − 16 = −11\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the other way round, \\(16 − 5 = 11\\).",
        "remediation": "The \\(5\\) comes first, so \\(5 − 16 = −11\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d6-D",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(4\\) to get \\(8\\) instead of multiplying \\(4\\) by itself, so \\(5 − 8 = −3\\).",
        "remediation": "The square is \\((−4) × (−4) = 16\\), and \\(5 − 16 = −11\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "What is \\(−738 ÷ (−18)\\)?",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. \\(738 ÷ 18 = 41\\), and a minus divided by a minus gives a plus, so \\(−738 ÷ (−18) = 41\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Counted \\(40\\) groups of \\(18\\), which is \\(18 × 40 = 720\\), and did not count the last group of \\(18\\) still left in \\(738 − 720 = 18\\).",
        "misconceptionId": "G7-REPEAT:d7-B"
      },
      {
        "text": "\\(756\\)",
        "correct": false,
        "feedback": "Chose \\(756\\). Added the sizes \\(738 + 18 = 756\\) instead of dividing, then gave the answer a plus sign for the two minus signs.",
        "misconceptionId": "G7-SIGNRULE:d7-C"
      },
      {
        "text": "\\(−41\\)",
        "correct": false,
        "feedback": "Chose \\(−41\\). Divided \\(738 ÷ 18 = 41\\) and gave the quotient a minus sign, although a minus divided by a minus gives a plus.",
        "misconceptionId": "G7-SIGNRULE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers a quotient of two minus numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEAT:d7-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted \\(40\\) groups of \\(18\\), which is \\(18 × 40 = 720\\), and did not count the last group of \\(18\\) still left in \\(738 − 720 = 18\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d7-C",
        "description": "Chose \\(756\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added the sizes \\(738 + 18 = 756\\) instead of dividing, then gave the answer a plus sign for the two minus signs.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d7-D",
        "description": "Chose \\(−41\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Divided \\(738 ÷ 18 = 41\\) and gave the quotient a minus sign, although a minus divided by a minus gives a plus.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find the value of \\(4^{3}\\).",
    "options": [
      {
        "text": "\\(4^{3} = 16\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} = 16\\). Multiplied only two 4s, \\(4 × 4 = 16\\), one factor short of the three the index asks for.",
        "misconceptionId": "G7-INDEX:d8-A"
      },
      {
        "text": "\\(4^{3} = 12\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} = 12\\). Multiplied the base by the index, \\(4 × 3 = 12\\), instead of multiplying three 4s together.",
        "misconceptionId": "G7-INDEX:d8-B"
      },
      {
        "text": "\\(4^{3} = 64\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{3} = 4 × 4 × 4\\): \\(4 × 4 = 16\\), then \\(16 × 4 = 64\\)."
      },
      {
        "text": "\\(4^{3} = 81\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} = 81\\). Swapped the base and the index, working out \\(3^{4} = 81\\), instead of \\(4^{3}\\).",
        "misconceptionId": "G7-INDEX:d8-D"
      }
    ],
    "backward": "Positive indices, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d8-A",
        "description": "Chose \\(4^{3} = 16\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied only two 4s, \\(4 × 4 = 16\\), one factor short of the three the index asks for.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d8-B",
        "description": "Chose \\(4^{3} = 12\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(4 × 3 = 12\\), instead of multiplying three 4s together.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d8-D",
        "description": "Chose \\(4^{3} = 81\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index, working out \\(3^{4} = 81\\), instead of \\(4^{3}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Find the highest common factor (HCF) of \\(18\\) and \\(30\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Handed back the smaller number: \\(18\\) divides itself, but \\(30 ÷ 18\\) is not a whole number (\\(18 × 1 = 18\\), \\(18 × 2 = 36\\)).",
        "misconceptionId": "G7-COMPARE:d9-A"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Found the lowest common multiple (LCM) instead: \\(18 × 5 = 90\\) and \\(30 × 3 = 90\\), but the HCF is the greatest factor that both numbers share.",
        "misconceptionId": "G7-HCFLCM:d9-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Factors of \\(18\\): \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(9\\), \\(18\\). Factors of \\(30\\): \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\). The largest number in both lists is \\(6\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the largest common prime factor, \\(3\\), but \\(6\\) also divides both numbers (\\(18 = 6 × 3\\) and \\(30 = 6 × 5\\)) and is larger.",
        "misconceptionId": "G7-PRIME:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d9-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number: \\(18\\) divides itself, but \\(30 ÷ 18\\) is not a whole number (\\(18 × 1 = 18\\), \\(18 × 2 = 36\\)).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-HCFLCM:d9-B",
        "description": "Chose \\(90\\)",
        "rootCause": "HCF and LCM Confused — Found the lowest common multiple (LCM) instead: \\(18 × 5 = 90\\) and \\(30 × 3 = 90\\), but the HCF is the greatest factor that both numbers share.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-PRIME:d9-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took the largest common prime factor, \\(3\\), but \\(6\\) also divides both numbers (\\(18 = 6 × 3\\) and \\(30 = 6 × 5\\)) and is larger.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which operation is done first in \\(9 + 2 × 3^{2} − 4\\)?",
    "options": [
      {
        "text": "the addition of \\(9\\)",
        "correct": false,
        "feedback": "Chose the addition of \\(9\\). Started at the left with the first operation written, \\(9 + 2 = 11\\). A power is done before a multiplication, and a multiplication before an addition.",
        "misconceptionId": "G7-INDEX:d10-A"
      },
      {
        "text": "the multiplication by \\(2\\)",
        "correct": false,
        "feedback": "Chose the multiplication by \\(2\\). Took \\(2 × 3 = 6\\) before the power, so the \\(3\\) lost its index. The power \\(3^{2} = 9\\) is done first, and then \\(2 × 9 = 18\\).",
        "misconceptionId": "G7-INDEX:d10-B"
      },
      {
        "text": "the subtraction of \\(4\\)",
        "correct": false,
        "feedback": "Chose the subtraction of \\(4\\). Started from the right-hand end with the last operation written. The subtraction \\(27 − 4 = 23\\) is done last, after the power, the multiplication and the addition.",
        "misconceptionId": "G7-INDEX:d10-C"
      },
      {
        "text": "the power \\(3^{2}\\)",
        "correct": true,
        "feedback": "Correct. The power \\(3^{2} = 9\\) is done first; then \\(2 × 9 = 18\\), \\(9 + 18 = 27\\) and \\(27 − 4 = 23\\)."
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d10-A",
        "description": "Chose the addition of \\(9\\)",
        "rootCause": "Power Worked as Base Times Index — Started at the left with the first operation written, \\(9 + 2 = 11\\).",
        "remediation": "A power is done before a multiplication, and a multiplication before an addition."
      },
      {
        "misconceptionId": "G7-INDEX:d10-B",
        "description": "Chose the multiplication by \\(2\\)",
        "rootCause": "Power Worked as Base Times Index — Took \\(2 × 3 = 6\\) before the power, so the \\(3\\) lost its index.",
        "remediation": "The power \\(3^{2} = 9\\) is done first, and then \\(2 × 9 = 18\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d10-C",
        "description": "Chose the subtraction of \\(4\\)",
        "rootCause": "Power Worked as Base Times Index — Started from the right-hand end with the last operation written.",
        "remediation": "The subtraction \\(27 − 4 = 23\\) is done last, after the power, the multiplication and the addition."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\((−11)^{2}\\).",
    "options": [
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). Handed back the base, \\(−11\\), and did not square it. The square means \\((−11) × (−11) = 121\\).",
        "misconceptionId": "G7-INDEX:d11-A"
      },
      {
        "text": "\\(121\\)",
        "correct": true,
        "feedback": "Correct. \\((−11) × (−11) = 121\\), because two minus signs multiply to a plus."
      },
      {
        "text": "\\(−121\\)",
        "correct": false,
        "feedback": "Chose \\(−121\\). Multiplied \\(11 × 11 = 121\\) and kept the minus sign from the base. Two minus signs multiply to a plus, so \\((−11) × (−11) = 121\\).",
        "misconceptionId": "G7-SIGNRULE:d11-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Added \\(11 + 11 = 22\\), doubling the base instead of multiplying it by itself. The square is \\((−11) × (−11) = 121\\).",
        "misconceptionId": "G7-INDEX:d11-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d11-A",
        "description": "Chose \\(−11\\)",
        "rootCause": "Power Worked as Base Times Index — Handed back the base, \\(−11\\), and did not square it.",
        "remediation": "The square means \\((−11) × (−11) = 121\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d11-C",
        "description": "Chose \\(−121\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(11 × 11 = 121\\) and kept the minus sign from the base.",
        "remediation": "Two minus signs multiply to a plus, so \\((−11) × (−11) = 121\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d11-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Power Worked as Base Times Index — Added \\(11 + 11 = 22\\), doubling the base instead of multiplying it by itself.",
        "remediation": "The square is \\((−11) × (−11) = 121\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: \\(3^{2} − 2^{2} = 1\\). True, or false with the correct value?",
    "options": [
      {
        "text": "False; it equals \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{2} = 9\\) and \\(2^{2} = 4\\), so \\(3^{2} − 2^{2} = 9 − 4 = 5\\), and the claim of \\(1\\) is false."
      },
      {
        "text": "True",
        "correct": false,
        "feedback": "Chose True. Subtracted the bases first, \\(3 − 2 = 1\\), then squared, but \\(3^{2} − 2^{2} = 9 − 4 = 5\\), not \\(1\\).",
        "misconceptionId": "G7-ROOT:d12-B"
      },
      {
        "text": "False; it equals \\(2\\)",
        "correct": false,
        "feedback": "Chose False; it equals \\(2\\). Doubled each base, \\(3 × 2 = 6\\) and \\(2 × 2 = 4\\), then \\(6 − 4 = 2\\), but squaring means \\(3 × 3 = 9\\) and \\(2 × 2 = 4\\).",
        "misconceptionId": "G7-INDEX:d12-C"
      },
      {
        "text": "False; it equals \\(13\\)",
        "correct": false,
        "feedback": "Chose False; it equals \\(13\\). Added the two squares, \\(9 + 4 = 13\\), but the sign between them is a minus, so \\(9 − 4 = 5\\).",
        "misconceptionId": "G7-ROOT:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d12-B",
        "description": "Chose True",
        "rootCause": "Square and Cube Roots Confused — Subtracted the bases first, \\(3 − 2 = 1\\), then squared, but \\(3^{2} − 2^{2} = 9 − 4 = 5\\), not \\(1\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-INDEX:d12-C",
        "description": "Chose False; it equals \\(2\\)",
        "rootCause": "Power Worked as Base Times Index — Doubled each base, \\(3 × 2 = 6\\) and \\(2 × 2 = 4\\), then \\(6 − 4 = 2\\), but squaring means \\(3 × 3 = 9\\) and \\(2 × 2 = 4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-ROOT:d12-D",
        "description": "Chose False; it equals \\(13\\)",
        "rootCause": "Square and Cube Roots Confused — Added the two squares, \\(9 + 4 = 13\\), but the sign between them is a minus, so \\(9 − 4 = 5\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Which product is greater than \\(0\\)?",
    "options": [
      {
        "text": "\\((−1) × (−2) × (−3) × (−2) × (−5)\\)",
        "correct": false,
        "feedback": "Chose \\((−1) × (−2) × (−3) × (−2) × (−5)\\). Paired \\((−1) × (−2) = 2\\) and \\((−3) × (−2) = 6\\) and called the product positive, leaving the fifth minus sign unpaired; five minus signs give \\(−60\\).",
        "misconceptionId": "G7-SIGNRULE:d13-A"
      },
      {
        "text": "\\((−3) × 2 × 4 × 1 × 5\\)",
        "correct": false,
        "feedback": "Chose \\((−3) × 2 × 4 × 1 × 5\\). Multiplied the sizes \\(3 × 2 × 4 × 1 × 5 = 120\\) and left out the single minus sign, but one minus factor makes the product \\(−120\\), which is less than \\(0\\).",
        "misconceptionId": "G7-SIGNRULE:d13-B"
      },
      {
        "text": "\\((−3) × (−2) × 4 × (−1) × 5\\)",
        "correct": false,
        "feedback": "Chose \\((−3) × (−2) × 4 × (−1) × 5\\). Paired \\((−3) × (−2) = 6\\) and treated that plus as the sign of the whole product, leaving the third minus sign unpaired; three minus signs give \\(−120\\).",
        "misconceptionId": "G7-SIGNRULE:d13-C"
      },
      {
        "text": "\\((−2) × (−3) × 4 × (−1) × (−5)\\)",
        "correct": true,
        "feedback": "Correct. Four of the five factors are minus, an even number, so the minus signs pair off and the product is greater than \\(0\\): it is \\(120\\)."
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers the sign of a product of several factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d13-A",
        "description": "Chose \\((−1) × (−2) × (−3) × (−2) × (−5)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Paired \\((−1) × (−2) = 2\\) and \\((−3) × (−2) = 6\\) and called the product positive, leaving the fifth minus sign unpaired; five minus signs give \\(−60\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d13-B",
        "description": "Chose \\((−3) × 2 × 4 × 1 × 5\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the sizes \\(3 × 2 × 4 × 1 × 5 = 120\\) and left out the single minus sign, but one minus factor makes the product \\(−120\\), which is less than \\(0\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d13-C",
        "description": "Chose \\((−3) × (−2) × 4 × (−1) × 5\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Paired \\((−3) × (−2) = 6\\) and treated that plus as the sign of the whole product, leaving the third minus sign unpaired; three minus signs give \\(−120\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which shows \\(3^{4}\\) as a repeated product?",
    "options": [
      {
        "text": "\\(3 × 3 × 3 × 3 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 × 3 × 3\\). Used the index \\(4\\) as the number of × signs, which writes five 3s; the index \\(4\\) is the number of 3s.",
        "misconceptionId": "G7-INDEX:d14-A"
      },
      {
        "text": "\\(3 × 3 × 3 × 3\\)",
        "correct": true,
        "feedback": "Correct. The base \\(3\\) is written as a factor \\(4\\) times: \\(3 × 3 × 3 × 3\\)."
      },
      {
        "text": "\\(4 × 4 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 4 × 4\\). Swapped the roles of base and index, repeating \\(4\\) three times; the base \\(3\\) is the number repeated.",
        "misconceptionId": "G7-INDEX:d14-C"
      },
      {
        "text": "\\(3 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 4\\). Multiplied the base by the index, \\(3 × 4 = 12\\), instead of writing the base as a factor \\(4\\) times.",
        "misconceptionId": "G7-INDEX:d14-D"
      }
    ],
    "backward": "Positive indices, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d14-A",
        "description": "Chose \\(3 × 3 × 3 × 3 × 3\\)",
        "rootCause": "Power Worked as Base Times Index — Used the index \\(4\\) as the number of × signs, which writes five 3s; the index \\(4\\) is the number of 3s.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-C",
        "description": "Chose \\(4 × 4 × 4\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the roles of base and index, repeating \\(4\\) three times; the base \\(3\\) is the number repeated.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-D",
        "description": "Chose \\(3 × 4\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(3 × 4 = 12\\), instead of writing the base as a factor \\(4\\) times.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which list shows every prime number up to \\(20\\)?",
    "options": [
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": true,
        "feedback": "Correct. A prime has exactly two factors, \\(1\\) and itself. Checking the numbers from \\(2\\) to \\(20\\) leaves \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\) and \\(19\\)."
      },
      {
        "text": "\\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\). Left out \\(2\\) because it is even, but \\(2\\) has exactly two factors, \\(1\\) and \\(2\\), so it is prime (the only even prime).",
        "misconceptionId": "G7-PRIME:d15-B"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), \\(17\\), \\(19\\). Wrote down every odd number after \\(2\\), but \\(9 = 3 × 3\\) and \\(15 = 3 × 5\\) have factors besides \\(1\\) and themselves.",
        "misconceptionId": "G7-SIGNRULE:d15-C"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\). Counted \\(1\\) as a prime, but a prime has exactly two factors and \\(1\\) has only one.",
        "misconceptionId": "G7-PRIME:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:d15-B",
        "description": "Chose \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Left out \\(2\\) because it is even, but \\(2\\) has exactly two factors, \\(1\\) and \\(2\\), so it is prime (the only even prime).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d15-C",
        "description": "Chose \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), \\(17\\), \\(19\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Wrote down every odd number after \\(2\\), but \\(9 = 3 × 3\\) and \\(15 = 3 × 5\\) have factors besides \\(1\\) and themselves.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-PRIME:d15-D",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as a prime, but a prime has exactly two factors and \\(1\\) has only one.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Work out \\(6 + 4 × 9\\).",
    "options": [
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added \\(6 + 4 = 10\\) first and then multiplied \\(10 × 9 = 90\\), working left to right. The multiplication \\(4 × 9 = 36\\) comes first, then \\(6 + 36 = 42\\).",
        "misconceptionId": "G7-OPORDER:d16-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied \\(4 × 9 = 36\\) and stopped, leaving out the \\(6\\). Adding it gives \\(6 + 36 = 42\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 9 = 36\\) is done first, then \\(6 + 36 = 42\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added all three numbers, \\(6 + 4 + 9 = 19\\), ignoring the ×. The multiplication gives \\(4 × 9 = 36\\), and \\(6 + 36 = 42\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d16-A",
        "description": "Chose \\(90\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added \\(6 + 4 = 10\\) first and then multiplied \\(10 × 9 = 90\\), working left to right.",
        "remediation": "The multiplication \\(4 × 9 = 36\\) comes first, then \\(6 + 36 = 42\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4 × 9 = 36\\) and stopped, leaving out the \\(6\\).",
        "remediation": "Adding it gives \\(6 + 36 = 42\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three numbers, \\(6 + 4 + 9 = 19\\), ignoring the ×.",
        "remediation": "The multiplication gives \\(4 × 9 = 36\\), and \\(6 + 36 = 42\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(5^{3}\\).",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied \\(5 × 3 = 15\\), using the index as a multiplier. The cube is \\(5 × 5 × 5\\).",
        "misconceptionId": "G7-INDEX:d17-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Multiplied \\(5 × 5 = 25\\) and stopped after two fives. The third five gives \\(25 × 5 = 125\\).",
        "misconceptionId": "G7-MULTISTEP:d17-B"
      },
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). Multiplied \\(3\\) by itself five times, \\(3 × 3 × 3 × 3 × 3 = 243\\), swapping the base and the index. Here \\(5\\) is the number multiplied, three times.",
        "misconceptionId": "G7-INDEX:d17-C"
      },
      {
        "text": "\\(125\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 = 25\\) and \\(25 × 5 = 125\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d17-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(5 × 3 = 15\\), using the index as a multiplier.",
        "remediation": "The cube is \\(5 × 5 × 5\\)."
      },
      {
        "misconceptionId": "G7-MULTISTEP:d17-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(5 × 5 = 25\\) and stopped after two fives.",
        "remediation": "The third five gives \\(25 × 5 = 125\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d17-C",
        "description": "Chose \\(243\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(3\\) by itself five times, \\(3 × 3 × 3 × 3 × 3 = 243\\), swapping the base and the index.",
        "remediation": "Here \\(5\\) is the number multiplied, three times."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is a multiple of \\(9\\) and one less than a square?",
    "options": [
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Checked only “one less than a square”: \\(80 + 1 = 81 = 9^{2}\\), but \\(80\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-ROOT:d18-A"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Checked only “multiple of \\(9\\)”: \\(9 × 10 = 90\\), but \\(90 + 1 = 91\\) is not a square.",
        "misconceptionId": "G7-ROOT:d18-B"
      },
      {
        "text": "\\(99\\)",
        "correct": true,
        "feedback": "Correct. \\(99 = 9 × 11\\) is a multiple of \\(9\\), and \\(99 + 1 = 100 = 10^{2}\\) is a square."
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Took the square itself: \\(81 = 9 × 9\\) is a multiple of \\(9\\), but \\(81 + 1 = 82\\) is not a square.",
        "misconceptionId": "G7-ROOT:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d18-A",
        "description": "Chose \\(80\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only “one less than a square”: \\(80 + 1 = 81 = 9^{2}\\), but \\(80\\) is not a multiple of \\(9\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:d18-B",
        "description": "Chose \\(90\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only “multiple of \\(9\\)”: \\(9 × 10 = 90\\), but \\(90 + 1 = 91\\) is not a square.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:d18-D",
        "description": "Chose \\(81\\)",
        "rootCause": "Square and Cube Roots Confused — Took the square itself: \\(81 = 9 × 9\\) is a multiple of \\(9\\), but \\(81 + 1 = 82\\) is not a square.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find \\((−16) × (−21)\\).",
    "options": [
      {
        "text": "\\(−336\\)",
        "correct": false,
        "feedback": "Chose \\(−336\\). Multiplied \\(16 × 21 = 336\\) and gave the answer a minus sign, although two minus signs multiplied make a plus.",
        "misconceptionId": "G7-SIGNRULE:d19-A"
      },
      {
        "text": "\\(336\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 21 = 336\\), and a minus times a minus gives a plus, so \\((−16) × (−21) = 336\\)."
      },
      {
        "text": "\\(326\\)",
        "correct": false,
        "feedback": "Chose \\(326\\). Multiplied \\(16 × 20 = 320\\) and \\(16 × 1 = 16\\), then added only the \\(6\\) of the \\(16\\) and left out its \\(10\\), so \\(320 + 6 = 326\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Subtracted \\(−16 − (−21) = 5\\) instead of multiplying the two numbers.",
        "misconceptionId": "G7-OPSWAP:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers a product of two minus numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d19-A",
        "description": "Chose \\(−336\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(16 × 21 = 336\\) and gave the answer a minus sign, although two minus signs multiplied make a plus.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(326\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(16 × 20 = 320\\) and \\(16 × 1 = 16\\), then added only the \\(6\\) of the \\(16\\) and left out its \\(10\\), so \\(320 + 6 = 326\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(−16 − (−21) = 5\\) instead of multiplying the two numbers.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find the value of \\(6^{3}\\).",
    "options": [
      {
        "text": "\\(6^{3} = 216\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{3} = 6 × 6 × 6\\): \\(6 × 6 = 36\\), then \\(36 × 6 = 216\\)."
      },
      {
        "text": "\\(6^{3} = 18\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 18\\). Multiplied the base by the index, \\(6 × 3 = 18\\), instead of multiplying three 6s together.",
        "misconceptionId": "G7-INDEX:d20-B"
      },
      {
        "text": "\\(6^{3} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 36\\). Multiplied only two 6s, \\(6 × 6 = 36\\), and stopped one factor short of three 6s.",
        "misconceptionId": "G7-FACTORS:d20-C"
      },
      {
        "text": "\\(6^{3} = 729\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 729\\). Swapped the base and the index, working out \\(3^{6} = 729\\), so the \\(3\\) was the number multiplied six times.",
        "misconceptionId": "G7-INDEX:d20-D"
      }
    ],
    "backward": "Positive indices, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d20-B",
        "description": "Chose \\(6^{3} = 18\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(6 × 3 = 18\\), instead of multiplying three 6s together.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-FACTORS:d20-C",
        "description": "Chose \\(6^{3} = 36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied only two 6s, \\(6 × 6 = 36\\), and stopped one factor short of three 6s.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-INDEX:d20-D",
        "description": "Chose \\(6^{3} = 729\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index, working out \\(3^{6} = 729\\), so the \\(3\\) was the number multiplied six times.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which list shows every factor of \\(36\\)?",
    "options": [
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\). Paired up the factors \\((4 × 9 = 36)\\) and left out \\(6\\), which pairs with itself because \\(6 × 6 = 36\\).",
        "misconceptionId": "G7-FACTORS:d21-A"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\). Started the list at \\(2\\) and left out \\(1\\), but \\(1 × 36 = 36\\), so \\(1\\) is a factor of \\(36\\).",
        "misconceptionId": "G7-FACTORS:d21-B"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": true,
        "feedback": "Correct. The pairs that multiply to \\(36\\) are \\(1 × 36\\), \\(2 × 18\\), \\(3 × 12\\), \\(4 × 9\\) and \\(6 × 6\\), so the factors are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)."
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\), \\(18\\), \\(36\\). Skipped the pair \\(4\\) and \\(9\\) while working through the pairs, but \\(4 × 9 = 36\\).",
        "misconceptionId": "G7-PAIRS:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:d21-A",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Paired up the factors \\((4 × 9 = 36)\\) and left out \\(6\\), which pairs with itself because \\(6 × 6 = 36\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-FACTORS:d21-B",
        "description": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Started the list at \\(2\\) and left out \\(1\\), but \\(1 × 36 = 36\\), so \\(1\\) is a factor of \\(36\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-PAIRS:d21-D",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\), \\(18\\), \\(36\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Skipped the pair \\(4\\) and \\(9\\) while working through the pairs, but \\(4 × 9 = 36\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Work out \\(98 − 3 × 7\\).",
    "options": [
      {
        "text": "\\(665\\)",
        "correct": false,
        "feedback": "Chose \\(665\\). Subtracted \\(98 − 3 = 95\\) first and then multiplied \\(95 × 7 = 665\\), working left to right. The multiplication \\(3 × 7 = 21\\) comes first, then \\(98 − 21 = 77\\).",
        "misconceptionId": "G7-OPORDER:d22-A"
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). Read the × as a minus sign, so \\(98 − 3 − 7 = 88\\). The multiplication \\(3 × 7 = 21\\) comes first, then \\(98 − 21 = 77\\).",
        "misconceptionId": "G7-SIGNRULE:d22-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Multiplied \\(3 × 7 = 21\\) and stopped, forgetting to take it away from \\(98\\). The subtraction gives \\(98 − 21 = 77\\).",
        "misconceptionId": "G7-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 7 = 21\\) is done first, then \\(98 − 21 = 77\\)."
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d22-A",
        "description": "Chose \\(665\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted \\(98 − 3 = 95\\) first and then multiplied \\(95 × 7 = 665\\), working left to right.",
        "remediation": "The multiplication \\(3 × 7 = 21\\) comes first, then \\(98 − 21 = 77\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d22-B",
        "description": "Chose \\(88\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the × as a minus sign, so \\(98 − 3 − 7 = 88\\).",
        "remediation": "The multiplication \\(3 × 7 = 21\\) comes first, then \\(98 − 21 = 77\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d22-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 7 = 21\\) and stopped, forgetting to take it away from \\(98\\).",
        "remediation": "The subtraction gives \\(98 − 21 = 77\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(\\sqrt{324}\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(18 × 18 = 324\\), so the number that multiplies by itself to make \\(324\\) is \\(18\\)."
      },
      {
        "text": "\\(162\\)",
        "correct": false,
        "feedback": "Chose \\(162\\). Divided \\(324 ÷ 2 = 162\\), halving the number instead of finding what multiplies by itself to make \\(324\\). The root is \\(18\\), since \\(18 × 18 = 324\\).",
        "misconceptionId": "G7-WRONGOP:d23-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Squared \\(17\\) as \\(17 × 17 = 289\\), a little short of \\(324\\), and stopped one place early. The next number gives \\(18 × 18 = 324\\).",
        "misconceptionId": "G7-ROOT:d23-C"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Cut the last digit off \\(324\\) and kept \\(32\\), as if a root removes a digit. But \\(30 × 30 = 900\\) is already far above \\(324\\), so \\(32\\) is too big.",
        "misconceptionId": "G7-DIVRULE:d23-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d23-B",
        "description": "Chose \\(162\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(324 ÷ 2 = 162\\), halving the number instead of finding what multiplies by itself to make \\(324\\).",
        "remediation": "The root is \\(18\\), since \\(18 × 18 = 324\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d23-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(17\\) as \\(17 × 17 = 289\\), a little short of \\(324\\), and stopped one place early.",
        "remediation": "The next number gives \\(18 × 18 = 324\\)."
      },
      {
        "misconceptionId": "G7-DIVRULE:d23-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Cut the last digit off \\(324\\) and kept \\(32\\), as if a root removes a digit.",
        "remediation": "But \\(30 × 30 = 900\\) is already far above \\(324\\), so \\(32\\) is too big."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Squaring always makes a number bigger: which disproves it?",
    "options": [
      {
        "text": "the number \\(5\\)",
        "correct": false,
        "feedback": "Chose the number \\(5\\). Squared it to get \\(5 × 5 = 25\\), which is bigger than \\(5\\), so \\(5\\) agrees with the claim and cannot disprove it.",
        "misconceptionId": "G7-ROOT:d24-A"
      },
      {
        "text": "the number \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(1 × 1 = 1\\), so squaring \\(1\\) does not make it bigger, and one counterexample disproves the claim."
      },
      {
        "text": "the number \\(−4\\)",
        "correct": false,
        "feedback": "Chose the number \\(−4\\). Squared it as \\(−(4 × 4) = −16\\), which is less than \\(−4\\), but \\((−4) × (−4) = 16\\) is bigger than \\(−4\\).",
        "misconceptionId": "G7-ROOT:d24-C"
      },
      {
        "text": "the number \\(−1\\)",
        "correct": false,
        "feedback": "Chose the number \\(−1\\). Doubled it to get \\(−2\\), which is less than \\(−1\\), but \\((−1) × (−1) = 1\\) is bigger than \\(−1\\).",
        "misconceptionId": "G7-COMPARE:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d24-A",
        "description": "Chose the number \\(5\\)",
        "rootCause": "Square and Cube Roots Confused — Squared it to get \\(5 × 5 = 25\\), which is bigger than \\(5\\), so \\(5\\) agrees with the claim and cannot disprove it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:d24-C",
        "description": "Chose the number \\(−4\\)",
        "rootCause": "Square and Cube Roots Confused — Squared it as \\(−(4 × 4) = −16\\), which is less than \\(−4\\), but \\((−4) × (−4) = 16\\) is bigger than \\(−4\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-COMPARE:d24-D",
        "description": "Chose the number \\(−1\\)",
        "rootCause": "Values Not Actually Compared — Doubled it to get \\(−2\\), which is less than \\(−1\\), but \\((−1) × (−1) = 1\\) is bigger than \\(−1\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "\\((−23) × (−12)\\) = ☐",
    "options": [
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). Multiplied \\(12 × 20 = 240\\) using only the tens digit of \\(23\\), so the \\(12 × 3 = 36\\) for its ones digit was never added.",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(246\\)",
        "correct": false,
        "feedback": "Chose \\(246\\). Worked \\(12 × 20 = 240\\) and \\(12 × 3 = 36\\), then added only the \\(6\\) of the \\(36\\) and left out its \\(30\\), so \\(240 + 6 = 246\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added the sizes \\(12 + 23 = 35\\) instead of multiplying, and gave it a plus sign because both factors are minus numbers.",
        "misconceptionId": "G7-OPSWAP:r1-C"
      },
      {
        "text": "\\(276\\)",
        "correct": true,
        "feedback": "Correct. \\(12 × 23 = 276\\), and a minus times a minus gives a plus, so \\((−23) × (−12) = 276\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two minus numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose \\(240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(12 × 20 = 240\\) using only the tens digit of \\(23\\), so the \\(12 × 3 = 36\\) for its ones digit was never added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-B",
        "description": "Chose \\(246\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\(12 × 20 = 240\\) and \\(12 × 3 = 36\\), then added only the \\(6\\) of the \\(36\\) and left out its \\(30\\), so \\(240 + 6 = 246\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:r1-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — Added the sizes \\(12 + 23 = 35\\) instead of multiplying, and gave it a plus sign because both factors are minus numbers.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Complete: \\(3^{5}\\) = ☐",
    "options": [
      {
        "text": "\\(3^{5} = 8\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5} = 8\\). Added the base and the index, \\(3 + 5 = 8\\), instead of multiplying five 3s.",
        "misconceptionId": "G7-INDEX:r2-A"
      },
      {
        "text": "\\(3^{5} = 243\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{5} = 3 × 3 × 3 × 3 × 3\\): \\(3 × 3 = 9\\), \\(9 × 3 = 27\\), \\(27 × 3 = 81\\), \\(81 × 3 = 243\\)."
      },
      {
        "text": "\\(3^{5} = 729\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5} = 729\\). Multiplied six 3s, one \\(3\\) too many, so \\(243 × 3 = 729\\) where the working should have stopped at five.",
        "misconceptionId": "G7-MULTISTEP:r2-C"
      },
      {
        "text": "\\(3^{5} = 15\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5} = 15\\). Multiplied the base by the index, \\(3 × 5 = 15\\), instead of multiplying five 3s together.",
        "misconceptionId": "G7-INDEX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating a power.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r2-A",
        "description": "Chose \\(3^{5} = 8\\)",
        "rootCause": "Power Worked as Base Times Index — Added the base and the index, \\(3 + 5 = 8\\), instead of multiplying five 3s.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-MULTISTEP:r2-C",
        "description": "Chose \\(3^{5} = 729\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied six 3s, one \\(3\\) too many, so \\(243 × 3 = 729\\) where the working should have stopped at five.",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G7-INDEX:r2-D",
        "description": "Chose \\(3^{5} = 15\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(3 × 5 = 15\\), instead of multiplying five 3s together.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "What are all the factors of \\(48\\)?",
    "options": [
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\), \\(24\\), \\(48\\)",
        "correct": true,
        "feedback": "Correct. The pairs that multiply to \\(48\\) are \\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\) and \\(6 × 8\\), which give \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\), \\(24\\), \\(48\\)."
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(48\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(48\\). Listed \\(1\\), the primes \\(2\\) and \\(3\\), and \\(48\\), but \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\) and \\(24\\) divide \\(48\\) as well (for example \\(6 × 8 = 48\\)).",
        "misconceptionId": "G7-PRIME:r3-B"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\), \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\), \\(24\\). Stopped before the number itself, but \\(48 × 1 = 48\\), so \\(48\\) is a factor of \\(48\\).",
        "misconceptionId": "G7-FACTORS:r3-C"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(12\\), \\(16\\), \\(24\\), \\(48\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(12\\), \\(16\\), \\(24\\), \\(48\\). Skipped the pair \\(6\\) and \\(8\\) while working through the pairs, but \\(6 × 8 = 48\\).",
        "misconceptionId": "G7-PAIRS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing every factor of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:r3-B",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(48\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Listed \\(1\\), the primes \\(2\\) and \\(3\\), and \\(48\\), but \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\) and \\(24\\) divide \\(48\\) as well (for example \\(6 × 8 = 48\\)).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-FACTORS:r3-C",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(16\\), \\(24\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Stopped before the number itself, but \\(48 × 1 = 48\\), so \\(48\\) is a factor of \\(48\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-PAIRS:r3-D",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(12\\), \\(16\\), \\(24\\), \\(48\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Skipped the pair \\(6\\) and \\(8\\) while working through the pairs, but \\(6 × 8 = 48\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which number equals \\(99 − 6 × 7\\)?",
    "options": [
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\). Read the × as a minus sign, so \\(99 − 6 − 7 = 86\\). The multiplication \\(6 × 7 = 42\\) comes first, then \\(99 − 42 = 57\\).",
        "misconceptionId": "G7-SIGNRULE:r4-A"
      },
      {
        "text": "\\(141\\)",
        "correct": false,
        "feedback": "Chose \\(141\\). Added the product, \\(99 + 42 = 141\\), instead of taking it away. The subtraction is \\(99 − 42 = 57\\).",
        "misconceptionId": "G7-OPSWAP:r4-B"
      },
      {
        "text": "\\(57\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\) is done first, then \\(99 − 42 = 57\\)."
      },
      {
        "text": "\\(−57\\)",
        "correct": false,
        "feedback": "Chose \\(−57\\). Took the numbers the wrong way round, \\(42 − 99 = −57\\), instead of \\(99 − 42\\). The product is taken away from \\(99\\), so the result is \\(57\\).",
        "misconceptionId": "G7-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a number minus a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:r4-A",
        "description": "Chose \\(86\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the × as a minus sign, so \\(99 − 6 − 7 = 86\\).",
        "remediation": "The multiplication \\(6 × 7 = 42\\) comes first, then \\(99 − 42 = 57\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r4-B",
        "description": "Chose \\(141\\)",
        "rootCause": "Wrong Operation Substituted — Added the product, \\(99 + 42 = 141\\), instead of taking it away.",
        "remediation": "The subtraction is \\(99 − 42 = 57\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r4-D",
        "description": "Chose \\(−57\\)",
        "rootCause": "Rounding or Significant Figures Error — Took the numbers the wrong way round, \\(42 − 99 = −57\\), instead of \\(99 − 42\\).",
        "remediation": "The product is taken away from \\(99\\), so the result is \\(57\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which positive number multiplied by itself gives \\(196\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Split \\(196 = 4 × 49\\) and took only \\(\\sqrt{49} = 7\\), ignoring the factor \\(4\\). The root of the whole number is \\(14\\), since \\(14 × 14 = 196\\).",
        "misconceptionId": "G7-FACTORS:r5-A"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × 14 = 196\\), and \\(14\\) is positive."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Matched the last digit \\(6\\) of \\(196\\) and took \\(16\\), but \\(16 × 16 = 256\\), not \\(196\\). The number that works is \\(14\\), since \\(14 × 14 = 196\\).",
        "misconceptionId": "G7-DIVRULE:r5-C"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Split \\(196 = 4 × 49\\), took \\(\\sqrt{49} = 7\\) and multiplied by \\(4\\) instead of by \\(\\sqrt{4} = 2\\), so \\(4 × 7 = 28\\). But \\(28 × 28 = 784\\), while \\(14 × 14 = 196\\).",
        "misconceptionId": "G7-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a square root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:r5-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Split \\(196 = 4 × 49\\) and took only \\(\\sqrt{49} = 7\\), ignoring the factor \\(4\\).",
        "remediation": "The root of the whole number is \\(14\\), since \\(14 × 14 = 196\\)."
      },
      {
        "misconceptionId": "G7-DIVRULE:r5-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Matched the last digit \\(6\\) of \\(196\\) and took \\(16\\), but \\(16 × 16 = 256\\), not \\(196\\).",
        "remediation": "The number that works is \\(14\\), since \\(14 × 14 = 196\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Split \\(196 = 4 × 49\\), took \\(\\sqrt{49} = 7\\) and multiplied by \\(4\\) instead of by \\(\\sqrt{4} = 2\\), so \\(4 × 7 = 28\\).",
        "remediation": "But \\(28 × 28 = 784\\), while \\(14 × 14 = 196\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: every cube is a square. Which number disproves it?",
    "options": [
      {
        "text": "the number \\(64\\)",
        "correct": false,
        "feedback": "Chose the number \\(64\\). Saw that \\(64 = 4 × 4 × 4\\) is a cube and stopped, but \\(64 = 8 × 8\\) is also a square, so it agrees with the claim.",
        "misconceptionId": "G7-ROOT:r6-A"
      },
      {
        "text": "the number \\(36\\)",
        "correct": false,
        "feedback": "Chose the number \\(36\\). Reversed the claim and picked a square that is not a cube, but \\(36\\) is not a cube, so it says nothing about cubes.",
        "misconceptionId": "G7-ROOT:r6-B"
      },
      {
        "text": "the number \\(1\\)",
        "correct": false,
        "feedback": "Chose the number \\(1\\). Decided \\(1\\) is not a square, but \\(1 × 1 = 1\\) makes it a square, so \\(1\\) agrees with the claim.",
        "misconceptionId": "G7-ROOT:r6-C"
      },
      {
        "text": "the number \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 = 8\\) is a cube, but \\(2 × 2 = 4\\) and \\(3 × 3 = 9\\) skip it, so \\(8\\) is not a square."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r6-A",
        "description": "Chose the number \\(64\\)",
        "rootCause": "Square and Cube Roots Confused — Saw that \\(64 = 4 × 4 × 4\\) is a cube and stopped, but \\(64 = 8 × 8\\) is also a square, so it agrees with the claim.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:r6-B",
        "description": "Chose the number \\(36\\)",
        "rootCause": "Square and Cube Roots Confused — Reversed the claim and picked a square that is not a cube, but \\(36\\) is not a cube, so it says nothing about cubes.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:r6-C",
        "description": "Chose the number \\(1\\)",
        "rootCause": "Square and Cube Roots Confused — Decided \\(1\\) is not a square, but \\(1 × 1 = 1\\) makes it a square, so \\(1\\) agrees with the claim.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Which point on a number line is \\(−63 + 27\\)?",
    "options": [
      {
        "text": "\\(−90\\)",
        "correct": false,
        "feedback": "Chose \\(−90\\). Subtracted \\(27\\) as \\(−63 − 27 = −90\\), so the point moved \\(27\\) steps left of \\(−63\\) instead of \\(27\\) steps right.",
        "misconceptionId": "G7-STEPCOUNT:r7-A"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added the sizes \\(63 + 27 = 90\\) and gave it a plus sign, as though the minus on \\(63\\) did not matter.",
        "misconceptionId": "G7-SIGN:r7-B"
      },
      {
        "text": "\\(−36\\)",
        "correct": true,
        "feedback": "Correct. Moving \\(27\\) right from \\(−63\\) uses \\(27\\) of the \\(63\\) steps back to \\(0\\), so \\(63 − 27 = 36\\) and the point is \\(−36\\)."
      },
      {
        "text": "\\(−44\\)",
        "correct": false,
        "feedback": "Chose \\(−44\\). Subtracted column by column, taking the smaller digit from the larger: \\(6 − 2 = 4\\) and \\(7 − 3 = 4\\), instead of borrowing, so wrote \\(−44\\).",
        "misconceptionId": "G7-BORROW:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding integers of unlike signs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEPCOUNT:r7-A",
        "description": "Chose \\(−90\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(27\\) as \\(−63 − 27 = −90\\), so the point moved \\(27\\) steps left of \\(−63\\) instead of \\(27\\) steps right.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G7-SIGN:r7-B",
        "description": "Chose \\(90\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the sizes \\(63 + 27 = 90\\) and gave it a plus sign, as though the minus on \\(63\\) did not matter.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-BORROW:r7-D",
        "description": "Chose \\(−44\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted column by column, taking the smaller digit from the larger: \\(6 − 2 = 4\\) and \\(7 − 3 = 4\\), instead of borrowing, so wrote \\(−44\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find ☐: \\(9 × 9 × 9 × 9 = 9^{\\square}\\)",
    "options": [
      {
        "text": "☐ = \\(4\\)",
        "correct": true,
        "feedback": "Correct. Four 9s are multiplied together, so the index is \\(4\\): \\(9 × 9 × 9 × 9 = 9^{4}\\)."
      },
      {
        "text": "☐ = \\(5\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(5\\). Added one for the base itself, \\(4 + 1 = 5\\), although all four 9s were already counted in the product.",
        "misconceptionId": "G7-INDEX:r8-B"
      },
      {
        "text": "☐ = \\(9\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\). Handed the base back as the index; \\(9^{9}\\) would need nine 9s multiplied, but only four are written.",
        "misconceptionId": "G7-INDEX:r8-C"
      },
      {
        "text": "☐ = \\(36\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(36\\). Multiplied the base by the number of 9s, \\(9 × 4 = 36\\), which is repeated adding; the count of 9s alone is the index.",
        "misconceptionId": "G7-INDEX:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a repeated product as a power.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r8-B",
        "description": "Chose ☐ = \\(5\\)",
        "rootCause": "Power Worked as Base Times Index — Added one for the base itself, \\(4 + 1 = 5\\), although all four 9s were already counted in the product.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r8-C",
        "description": "Chose ☐ = \\(9\\)",
        "rootCause": "Power Worked as Base Times Index — Handed the base back as the index; \\(9^{9}\\) would need nine 9s multiplied, but only four are written.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r8-D",
        "description": "Chose ☐ = \\(36\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the number of 9s, \\(9 × 4 = 36\\), which is repeated adding; the count of 9s alone is the index.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which statement about \\(837\\) is true?",
    "options": [
      {
        "text": "\\(837\\) is divisible by \\(2\\).",
        "correct": false,
        "feedback": "Chose \\(837\\) is divisible by \\(2\\). Read the digit sum \\(18\\), an even number, as a sign that \\(837\\) is even, but \\(837\\) ends in \\(7\\), an odd digit, so \\(2\\) does not divide it.",
        "misconceptionId": "G7-SIGNRULE:r9-A"
      },
      {
        "text": "\\(837\\) is divisible by \\(3\\) but not by \\(9\\).",
        "correct": false,
        "feedback": "Chose \\(837\\) is divisible by \\(3\\) but not by \\(9\\). Added the digits to \\(8 + 3 + 7 = 18\\) and stopped, treating \\(18\\) as a multiple of \\(3\\) only, but \\(18 = 9 × 2\\), so the test for \\(9\\) passes.",
        "misconceptionId": "G7-DIVRULE:r9-B"
      },
      {
        "text": "\\(837\\) is divisible by \\(9\\).",
        "correct": true,
        "feedback": "Correct. The digits add to \\(8 + 3 + 7 = 18\\), and \\(18 = 9 × 2\\) is a multiple of \\(9\\), so \\(837\\) is divisible by \\(9\\) \\((837 = 9 × 93)\\)."
      },
      {
        "text": "\\(837\\) is divisible by \\(18\\).",
        "correct": false,
        "feedback": "Chose \\(837\\) is divisible by \\(18\\). Took the digit sum \\(18\\) as the divisor, but the digit sum is only a tool for the test, and \\(837\\) is odd, so \\(18\\) does not divide it.",
        "misconceptionId": "G7-DIVRULE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for applying the test for \\(9\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:r9-A",
        "description": "Chose \\(837\\) is divisible by \\(2\\).",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the digit sum \\(18\\), an even number, as a sign that \\(837\\) is even, but \\(837\\) ends in \\(7\\), an odd digit, so \\(2\\) does not divide it.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-DIVRULE:r9-B",
        "description": "Chose \\(837\\) is divisible by \\(3\\) but not by \\(9\\).",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(8 + 3 + 7 = 18\\) and stopped, treating \\(18\\) as a multiple of \\(3\\) only, but \\(18 = 9 × 2\\), so the test for \\(9\\) passes.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:r9-D",
        "description": "Chose \\(837\\) is divisible by \\(18\\).",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the digit sum \\(18\\) as the divisor, but the digit sum is only a tool for the test, and \\(837\\) is odd, so \\(18\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(−8\\) is a natural number",
        "correct": false,
        "feedback": "Chose \\(−8\\) is a natural number. Counted \\(−8\\) as natural, taking every whole number with a sign as natural. The natural numbers begin at \\(1\\), so \\(−8\\) is an integer only.",
        "misconceptionId": "G7-SIGN:r10-A"
      },
      {
        "text": "\\(8\\) is a natural number and an integer",
        "correct": true,
        "feedback": "Correct. \\(8\\) is one of \\(1\\), \\(2\\), \\(3\\) … so it is natural, and every natural number is an integer."
      },
      {
        "text": "\\(8\\) is an integer but not a natural number",
        "correct": false,
        "feedback": "Chose \\(8\\) is an integer but not a natural number. Treated the two sets as separate, so no number can be in both. The natural numbers lie inside the integers, so \\(8\\) is in both.",
        "misconceptionId": "G7-OTHER:r10-C"
      },
      {
        "text": "\\(8\\) is not an integer",
        "correct": false,
        "feedback": "Chose \\(8\\) is not an integer. Treated \"integer\" as meaning only the negative whole numbers. The integers include the natural numbers, so \\(8\\) is an integer.",
        "misconceptionId": "G7-NEGATIVE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a number is natural and whether it is an integer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r10-A",
        "description": "Chose \\(−8\\) is a natural number",
        "rootCause": "Sign Error (Negative Numbers) — Counted \\(−8\\) as natural, taking every whole number with a sign as natural.",
        "remediation": "The natural numbers begin at \\(1\\), so \\(−8\\) is an integer only."
      },
      {
        "misconceptionId": "G7-OTHER:r10-C",
        "description": "Chose \\(8\\) is an integer but not a natural number",
        "rootCause": "Not Yet Grouped (Grade 7) — Treated the two sets as separate, so no number can be in both.",
        "remediation": "The natural numbers lie inside the integers, so \\(8\\) is in both."
      },
      {
        "misconceptionId": "G7-NEGATIVE:r10-D",
        "description": "Chose \\(8\\) is not an integer",
        "rootCause": "Negative Number Error (Temperature) — Treated \"integer\" as meaning only the negative whole numbers.",
        "remediation": "The integers include the natural numbers, so \\(8\\) is an integer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these is the square of a whole number?",
    "options": [
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Multiplied \\(5 × 5 × 5 = 125\\), using the number three times, but a square uses it only twice: \\(5 × 5 = 25\\).",
        "misconceptionId": "G7-ROOT:r11-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Doubled \\(6 × 6 = 36\\) to get \\(72\\), as if twice a square were still a square. The squares near it are \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\).",
        "misconceptionId": "G7-ROOT:r11-B"
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Added \\(1\\) to \\(8 × 8 = 64\\) to get \\(65\\) and judged it close enough to a square. But \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\), so \\(65\\) is not a number times itself.",
        "misconceptionId": "G7-ROOT:r11-C"
      },
      {
        "text": "\\(81\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 9 = 81\\), so \\(81\\) is a whole number multiplied by itself."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising a square number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r11-A",
        "description": "Chose \\(125\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(5 × 5 × 5 = 125\\), using the number three times, but a square uses it only twice: \\(5 × 5 = 25\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:r11-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Square and Cube Roots Confused — Doubled \\(6 × 6 = 36\\) to get \\(72\\), as if twice a square were still a square.",
        "remediation": "The squares near it are \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r11-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(1\\) to \\(8 × 8 = 64\\) to get \\(65\\) and judged it close enough to a square.",
        "remediation": "But \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\), so \\(65\\) is not a number times itself."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the value of \\(−6 − (−5)^{2}\\).",
    "options": [
      {
        "text": "\\(−31\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\((−5)^{2} = (−5) × (−5) = 25\\), then \\(−6 − 25 = −31\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added the square instead of subtracting it, \\(−6 + 25 = 19\\). The sign between the terms is a minus, so \\(−6 − 25 = −31\\).",
        "misconceptionId": "G7-ROOT:r12-B"
      },
      {
        "text": "\\(−16\\)",
        "correct": false,
        "feedback": "Chose \\(−16\\). Doubled \\(5\\) to get \\(10\\) instead of multiplying \\(5\\) by itself, so \\(−6 − 10 = −16\\). The square is \\((−5) × (−5) = 25\\), and \\(−6 − 25 = −31\\).",
        "misconceptionId": "G7-OPSWAP:r12-C"
      },
      {
        "text": "\\(−25\\)",
        "correct": false,
        "feedback": "Chose \\(−25\\). Dropped the \\(−6\\) and kept only the square with its minus, −(\\(5\\)×\\(5\\)) = \\(−25\\). Both terms count: \\(−6 − 25 = −31\\).",
        "misconceptionId": "G7-ROOT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for squaring a negative number and then subtracting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r12-B",
        "description": "Chose \\(19\\)",
        "rootCause": "Square and Cube Roots Confused — Added the square instead of subtracting it, \\(−6 + 25 = 19\\).",
        "remediation": "The sign between the terms is a minus, so \\(−6 − 25 = −31\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r12-C",
        "description": "Chose \\(−16\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(5\\) to get \\(10\\) instead of multiplying \\(5\\) by itself, so \\(−6 − 10 = −16\\).",
        "remediation": "The square is \\((−5) × (−5) = 25\\), and \\(−6 − 25 = −31\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r12-D",
        "description": "Chose \\(−25\\)",
        "rootCause": "Square and Cube Roots Confused — Dropped the \\(−6\\) and kept only the square with its minus, −(\\(5\\)×\\(5\\)) = \\(−25\\).",
        "remediation": "Both terms count: \\(−6 − 25 = −31\\)."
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
  title: "Integers, Powers and Roots — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Integer operations, estimation and context, factors, multiples, primes, HCF and LCM, squares, cubes and roots, indices and the index laws, order of operations and number types, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: integers, factors and multiples, the highest common factor and the lowest common multiple, squares, cubes and their roots, indices and the index laws, the order of operations, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is an integer; a minus sign shows a negative one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
