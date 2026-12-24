// Integers, Powers and Roots — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-integers-powers-roots-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch1IntegersPowersRootsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-1-integers-powers-roots";
const CHAPTER_NAME = "Integers, Powers and Roots";
const LEVEL = 4;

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
    "tier": "H",
    "question": "A shop loses ₹\\(15\\) a day for \\(6\\) days, then gains ₹\\(40\\). Overall?",
    "options": [
      {
        "text": "a loss of ₹\\(50\\)",
        "correct": true,
        "feedback": "Correct. The losses are \\(15 × 6 = 90\\) rupees, and \\(−90 + 40 = −50\\), a loss of ₹\\(50\\)."
      },
      {
        "text": "a profit of ₹\\(50\\)",
        "correct": false,
        "feedback": "Chose a profit of ₹\\(50\\). Found \\(90 − 40 = 50\\) but called it a profit, although the loss of \\(90\\) is bigger than the gain of \\(40\\).",
        "misconceptionId": "G7-COMPARE:w1-B"
      },
      {
        "text": "a loss of ₹\\(35\\)",
        "correct": false,
        "feedback": "Chose a loss of ₹\\(35\\). Counted \\(5\\) days of loss, \\(15 × 5 = 75\\), and \\(40 − 75 = −35\\), one day short of the \\(6\\) days stated.",
        "misconceptionId": "G7-COUNT:w1-C"
      },
      {
        "text": "a loss of ₹\\(90\\)",
        "correct": false,
        "feedback": "Chose a loss of ₹\\(90\\). Multiplied \\(15 × 6 = 90\\) for the losses and stopped there, leaving the gain of ₹\\(40\\) out of the total.",
        "misconceptionId": "G7-MULTISTEP:w1-D"
      }
    ],
    "retryHint": "Treat each day's loss as a minus number, multiply by the days, then bring in the gain.",
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers a repeated loss and a gain in rupees.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w1-B",
        "description": "Chose a profit of ₹\\(50\\)",
        "rootCause": "Values Not Actually Compared — Found \\(90 − 40 = 50\\) but called it a profit, although the loss of \\(90\\) is bigger than the gain of \\(40\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COUNT:w1-C",
        "description": "Chose a loss of ₹\\(35\\)",
        "rootCause": "Counting Off-By-One — Counted \\(5\\) days of loss, \\(15 × 5 = 75\\), and \\(40 − 75 = −35\\), one day short of the \\(6\\) days stated.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-MULTISTEP:w1-D",
        "description": "Chose a loss of ₹\\(90\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(15 × 6 = 90\\) for the losses and stopped there, leaving the gain of ₹\\(40\\) out of the total.",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "tier": "C",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(7^{5} ÷ 7^{3} = 7^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{5} ÷ 7^{3} = 7^{8}\\). Added the indices, \\(5 + 3 = 8\\), as for a product; a division subtracts them, \\(5 − 3 = 2\\).",
        "misconceptionId": "G7-INDEX:w2-A"
      },
      {
        "text": "\\(7^{5} ÷ 7^{3} = 7^{2}\\)",
        "correct": true,
        "feedback": "Correct. Same base \\(7\\), so subtract the indices: \\(5 − 3 = 2\\), giving \\(7^{5} ÷ 7^{3} = 7^{2}\\)."
      },
      {
        "text": "\\(7^{5} ÷ 7^{3} = 7^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{5} ÷ 7^{3} = 7^{3}\\). Handed back the divisor \\(7^{3}\\) as the answer instead of subtracting the indices, \\(5 − 3 = 2\\).",
        "misconceptionId": "G7-INDEX:w2-C"
      },
      {
        "text": "\\(7^{5} ÷ 7^{3} = 1^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{5} ÷ 7^{3} = 1^{2}\\). Divided the bases, \\(7 ÷ 7 = 1\\), and subtracted the indices; the base stays \\(7\\) and only the indices are subtracted.",
        "misconceptionId": "G7-INDEX:w2-D"
      }
    ],
    "retryHint": "Write each power out as a repeated product of 7s and cancel the matching 7s.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:w2-A",
        "description": "Chose \\(7^{5} ÷ 7^{3} = 7^{8}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the indices, \\(5 + 3 = 8\\), as for a product; a division subtracts them, \\(5 − 3 = 2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:w2-C",
        "description": "Chose \\(7^{5} ÷ 7^{3} = 7^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Handed back the divisor \\(7^{3}\\) as the answer instead of subtracting the indices, \\(5 − 3 = 2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:w2-D",
        "description": "Chose \\(7^{5} ÷ 7^{3} = 1^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Divided the bases, \\(7 ÷ 7 = 1\\), and subtracted the indices; the base stays \\(7\\) and only the indices are subtracted.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "C",
    "question": "Which digit makes \\(7\\)☐\\(4\\) divisible by \\(9\\)?",
    "options": [
      {
        "text": "the missing digit is \\(1\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(1\\). Made the digits add to a multiple of \\(3\\): \\(7 + 1 + 4 = 12\\), but \\(12\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-MULTIPLES:w3-A"
      },
      {
        "text": "the missing digit is \\(2\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(2\\). Subtracted only the \\(7\\) from \\(9\\): \\(9 − 7 = 2\\), and ignored the \\(4\\), but \\(7 + 2 + 4 = 13\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-MULTIPLES:w3-B"
      },
      {
        "text": "the missing digit is \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 4 = 11\\), and \\(11 + 7 = 18\\), a multiple of \\(9\\), so the hidden digit is \\(7\\) \\((774 = 9 × 86)\\)."
      },
      {
        "text": "the missing digit is \\(8\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(8\\). Made the digits add to \\(7 + 8 + 4 = 19\\) and took the \\(9\\) at the end as a sign of a multiple of \\(9\\), but \\(19\\) is not in the \\(9\\) times table.",
        "misconceptionId": "G7-MULTIPLES:w3-D"
      }
    ],
    "retryHint": "Add the two digits you can see, then find what must be added to reach the next multiple of \\(9\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:w3-A",
        "description": "Chose the missing digit is \\(1\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Made the digits add to a multiple of \\(3\\): \\(7 + 1 + 4 = 12\\), but \\(12\\) is not a multiple of \\(9\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:w3-B",
        "description": "Chose the missing digit is \\(2\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Subtracted only the \\(7\\) from \\(9\\): \\(9 − 7 = 2\\), and ignored the \\(4\\), but \\(7 + 2 + 4 = 13\\) is not a multiple of \\(9\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:w3-D",
        "description": "Chose the missing digit is \\(8\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Made the digits add to \\(7 + 8 + 4 = 19\\) and took the \\(9\\) at the end as a sign of a multiple of \\(9\\), but \\(19\\) is not in the \\(9\\) times table.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "H",
    "question": "Which placement of brackets gives \\(3 + 2 × 4^{2} − 6\\) its greatest value?",
    "options": [
      {
        "text": "\\((3 + 2) × 4^{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\((3 + 2) × 4^{2} − 6\\). Bracketed \\(3 + 2 = 5\\), giving \\(5 × 16 − 6 = 74\\). That is large, but bracketing \\(3 + 2 × 4 = 11\\) and squaring it gives \\(121 − 6 = 115\\).",
        "misconceptionId": "G7-OPORDER:w4-A"
      },
      {
        "text": "\\(3 + (2 × 4)^{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(3 + (2 × 4)^{2} − 6\\). Squared \\(2 × 4 = 8\\) to get \\(64\\), so the total is \\(3 + 64 − 6 = 61\\). Squaring \\(11\\) instead gives \\(121 − 6 = 115\\).",
        "misconceptionId": "G7-ROOT:w4-B"
      },
      {
        "text": "\\(3 + 2 × (4^{2} − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 2 × (4^{2} − 6)\\). Bracketed the power with the subtraction, \\(4^{2} − 6 = 10\\), so the total is \\(3 + 2 × 10 = 23\\). That is the smallest of the four values.",
        "misconceptionId": "G7-INDEX:w4-C"
      },
      {
        "text": "\\((3 + 2 × 4)^{2} − 6\\)",
        "correct": true,
        "feedback": "Correct. \\((3 + 2 × 4)^{2} − 6 = 11^{2} − 6 = 121 − 6 = 115\\), larger than \\(74\\), \\(61\\) and \\(23\\)."
      }
    ],
    "retryHint": "Work out the value of each placement, then compare the four values.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:w4-A",
        "description": "Chose \\((3 + 2) × 4^{2} − 6\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed \\(3 + 2 = 5\\), giving \\(5 × 16 − 6 = 74\\).",
        "remediation": "That is large, but bracketing \\(3 + 2 × 4 = 11\\) and squaring it gives \\(121 − 6 = 115\\)."
      },
      {
        "misconceptionId": "G7-ROOT:w4-B",
        "description": "Chose \\(3 + (2 × 4)^{2} − 6\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(2 × 4 = 8\\) to get \\(64\\), so the total is \\(3 + 64 − 6 = 61\\).",
        "remediation": "Squaring \\(11\\) instead gives \\(121 − 6 = 115\\)."
      },
      {
        "misconceptionId": "G7-INDEX:w4-C",
        "description": "Chose \\(3 + 2 × (4^{2} − 6)\\)",
        "rootCause": "Power Worked as Base Times Index — Bracketed the power with the subtraction, \\(4^{2} − 6 = 10\\), so the total is \\(3 + 2 × 10 = 23\\).",
        "remediation": "That is the smallest of the four values."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "tier": "H",
    "question": "Work out \\(5^{2} − \\sqrt[3]{−8}\\).",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Left the cube root out and subtracted \\(25 − (−8) = 33\\). The cube root comes first, \\(\\sqrt[3]{−8} = −2\\).",
        "misconceptionId": "G7-ROOT:w5-A"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Read \\(\\sqrt[3]{−8}\\) as \\(2\\), dropping the minus sign, and subtracted \\(25 − 2 = 23\\). But \\(\\sqrt[3]{−8} = −2\\), and subtracting \\(−2\\) adds \\(2\\).",
        "misconceptionId": "G7-SIGNRULE:w5-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Doubled \\(5\\) to get \\(10\\) instead of squaring it, then subtracted \\(10 − (−2) = 12\\). The square is \\(5 × 5 = 25\\).",
        "misconceptionId": "G7-OPSWAP:w5-C"
      },
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{2} = 25\\) and \\(\\sqrt[3]{−8} = −2\\), so \\(25 − (−2) = 27\\)."
      }
    ],
    "retryHint": "Work out \\(5^{2}\\) and \\(\\sqrt[3]{−8}\\) separately, then combine them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:w5-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Square and Cube Roots Confused — Left the cube root out and subtracted \\(25 − (−8) = 33\\).",
        "remediation": "The cube root comes first, \\(\\sqrt[3]{−8} = −2\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:w5-B",
        "description": "Chose \\(23\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\(\\sqrt[3]{−8}\\) as \\(2\\), dropping the minus sign, and subtracted \\(25 − 2 = 23\\).",
        "remediation": "But \\(\\sqrt[3]{−8} = −2\\), and subtracting \\(−2\\) adds \\(2\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(5\\) to get \\(10\\) instead of squaring it, then subtracted \\(10 − (−2) = 12\\).",
        "remediation": "The square is \\(5 × 5 = 25\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A power with an odd index is always negative: which disproves it?",
    "options": [
      {
        "text": "\\((−5)^{3}\\)",
        "correct": false,
        "feedback": "Chose \\((−5)^{3}\\). Multiplied the first two factors to get \\((−5) × (−5) = 25\\) and stopped, but the third factor gives \\(25 × (−5) = −125\\), which is negative.",
        "misconceptionId": "G7-FACTORS:w6-A"
      },
      {
        "text": "\\(3^{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{5} = 3 × 3 × 3 × 3 × 3 = 243\\), which is positive, so an odd index with a positive base gives a positive result."
      },
      {
        "text": "\\((−2)^{5}\\)",
        "correct": false,
        "feedback": "Chose \\((−2)^{5}\\). Cancelled the negatives in pairs and ignored the one left over, but \\((−2)^{5} = 16 × (−2) = −32\\), which is negative.",
        "misconceptionId": "G7-SUBNEG:w6-C"
      },
      {
        "text": "\\((−3)^{3}\\)",
        "correct": false,
        "feedback": "Chose \\((−3)^{3}\\). Dropped the sign of the base and worked \\(3^{3} = 27\\), but \\((−3)^{3} = 9 × (−3) = −27\\), which is negative.",
        "misconceptionId": "G7-ACROSS:w6-D"
      }
    ],
    "retryHint": "Count how many negative factors each power has, then decide its sign.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:w6-A",
        "description": "Chose \\((−5)^{3}\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the first two factors to get \\((−5) × (−5) = 25\\) and stopped, but the third factor gives \\(25 × (−5) = −125\\), which is negative.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-SUBNEG:w6-C",
        "description": "Chose \\((−2)^{5}\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Cancelled the negatives in pairs and ignored the one left over, but \\((−2)^{5} = 16 × (−2) = −32\\), which is negative.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-ACROSS:w6-D",
        "description": "Chose \\((−3)^{3}\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the sign of the base and worked \\(3^{3} = 27\\), but \\((−3)^{3} = 9 × (−3) = −27\\), which is negative.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "C",
    "question": "Does dividing one integer by another always give an integer? True or false, and why?",
    "options": [
      {
        "text": "False: \\(3 ÷ 9\\) is not an integer",
        "correct": true,
        "feedback": "Correct. \\(3 ÷ 9\\) is not a whole number, so this one pair is enough to show the claim is false."
      },
      {
        "text": "True: \\(0 ÷ 9 = 0\\) and \\(9 ÷ 9 = 1\\)",
        "correct": false,
        "feedback": "Chose True: \\(0 ÷ 9 = 0\\) and \\(9 ÷ 9 = 1\\). Divided \\(0 ÷ 9\\) and \\(9 ÷ 9\\) and found integers, then concluded True; these pairs are special, and one other pair can still fail.",
        "misconceptionId": "G7-PAIRS:w7-B"
      },
      {
        "text": "False: \\(9 − 3 = 6\\) but \\(3 − 9 = −6\\)",
        "correct": false,
        "feedback": "Chose False: \\(9 − 3 = 6\\) but \\(3 − 9 = −6\\). Subtracted \\(9 − 3\\) and \\(3 − 9\\) to show the two orders differ, which is about swapping a subtraction, not about whether a quotient is an integer.",
        "misconceptionId": "G7-REMAINDER:w7-C"
      },
      {
        "text": "True: \\(24 ÷ 6 = 4\\) and \\(24 ÷ (−6) = −4\\)",
        "correct": false,
        "feedback": "Chose True: \\(24 ÷ 6 = 4\\) and \\(24 ÷ (−6) = −4\\). Divided two pairs that both give integers and took two successes as proof, but a single pair with no integer answer breaks the claim.",
        "misconceptionId": "G7-COUNTEREX:w7-D"
      }
    ],
    "retryHint": "Look for one pair of integers whose quotient is not an integer; try a small number divided by a larger one.",
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers testing a property of division with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRS:w7-B",
        "description": "Chose True: \\(0 ÷ 9 = 0\\) and \\(9 ÷ 9 = 1\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Divided \\(0 ÷ 9\\) and \\(9 ÷ 9\\) and found integers, then concluded True; these pairs are special, and one other pair can still fail.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-REMAINDER:w7-C",
        "description": "Chose False: \\(9 − 3 = 6\\) but \\(3 − 9 = −6\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Subtracted \\(9 − 3\\) and \\(3 − 9\\) to show the two orders differ, which is about swapping a subtraction, not about whether a quotient is an integer.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G7-COUNTEREX:w7-D",
        "description": "Chose True: \\(24 ÷ 6 = 4\\) and \\(24 ÷ (−6) = −4\\)",
        "rootCause": "Claim Accepted Without Checking It — Divided two pairs that both give integers and took two successes as proof, but a single pair with no integer answer breaks the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "H",
    "question": "Which number is divisible by \\(6\\) and by \\(9\\) but not by \\(54\\)?",
    "options": [
      {
        "text": "the number \\(108\\)",
        "correct": false,
        "feedback": "Chose the number \\(108\\). Found \\(108 = 54 × 2\\), so it is divisible by \\(54\\), which fails the “not by \\(54\\)” condition.",
        "misconceptionId": "G7-DIVTEST:w8-A"
      },
      {
        "text": "the number \\(135\\)",
        "correct": false,
        "feedback": "Chose the number \\(135\\). Tested only \\(9\\), since \\(1 + 3 + 5 = 9\\), but \\(135\\) is odd, so it is not divisible by \\(6\\).",
        "misconceptionId": "G7-DIVTEST:w8-B"
      },
      {
        "text": "the number \\(126\\)",
        "correct": true,
        "feedback": "Correct. \\(126 = 6 × 21\\) and \\(126 = 9 × 14\\), but \\(54 × 2 = 108\\) and \\(54 × 3 = 162\\) skip it."
      },
      {
        "text": "the number \\(114\\)",
        "correct": false,
        "feedback": "Chose the number \\(114\\). Tested only \\(6\\), since \\(114\\) is even and \\(1 + 1 + 4 = 6\\), but \\(6\\) is not a multiple of \\(9\\), so \\(114\\) is not divisible by \\(9\\).",
        "misconceptionId": "G7-DIVTEST:w8-D"
      }
    ],
    "retryHint": "Test each option for \\(6\\) first, then for \\(9\\), and only then for \\(54\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVTEST:w8-A",
        "description": "Chose the number \\(108\\)",
        "rootCause": "Divisibility Test Misapplied — Found \\(108 = 54 × 2\\), so it is divisible by \\(54\\), which fails the “not by \\(54\\)” condition.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-DIVTEST:w8-B",
        "description": "Chose the number \\(135\\)",
        "rootCause": "Divisibility Test Misapplied — Tested only \\(9\\), since \\(1 + 3 + 5 = 9\\), but \\(135\\) is odd, so it is not divisible by \\(6\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-DIVTEST:w8-D",
        "description": "Chose the number \\(114\\)",
        "rootCause": "Divisibility Test Misapplied — Tested only \\(6\\), since \\(114\\) is even and \\(1 + 1 + 4 = 6\\), but \\(6\\) is not a multiple of \\(9\\), so \\(114\\) is not divisible by \\(9\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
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
    "tier": "S",
    "question": "Which expression is less than \\(0\\)?",
    "options": [
      {
        "text": "\\((−24) ÷ (−6) × (−5) × 0\\)",
        "correct": false,
        "feedback": "Chose \\((−24) ÷ (−6) × (−5) × 0\\). Counted three minus signs and so called the value less than \\(0\\), without noticing the factor \\(0\\): \\(−20 × 0 = 0\\), which is not less than \\(0\\).",
        "misconceptionId": "G7-SIGNRULE:d1-A"
      },
      {
        "text": "\\((−24) ÷ 6 × (−5) × 2\\)",
        "correct": false,
        "feedback": "Chose \\((−24) ÷ 6 × (−5) × 2\\). Counted the two minus signs as two reasons for a minus answer instead of pairing them into a plus: \\((−24) ÷ 6 = −4\\), \\(−4 × (−5) = 20\\), and \\(20 × 2 = 40\\).",
        "misconceptionId": "G7-SIGNRULE:d1-B"
      },
      {
        "text": "\\((−24) ÷ (−6) × (−5) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−24) ÷ (−6) × (−5) × (−2)\\). Counted four minus signs, a lot of minus, and called the value less than \\(0\\) instead of pairing them into two pluses: \\(4 × (−5) = −20\\), then \\(−20 × (−2) = 40\\).",
        "misconceptionId": "G7-SIGNRULE:d1-C"
      },
      {
        "text": "\\((−24) ÷ (−6) × (−5) × 2\\)",
        "correct": true,
        "feedback": "Correct. Three of the four numbers are minus, an odd number, so one minus is left after pairing: \\((−24) ÷ (−6) = 4\\), \\(4 × (−5) = −20\\), and \\(−20 × 2 = −40\\)."
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers the sign of a product and quotient of several factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d1-A",
        "description": "Chose \\((−24) ÷ (−6) × (−5) × 0\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted three minus signs and so called the value less than \\(0\\), without noticing the factor \\(0\\): \\(−20 × 0 = 0\\), which is not less than \\(0\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d1-B",
        "description": "Chose \\((−24) ÷ 6 × (−5) × 2\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted the two minus signs as two reasons for a minus answer instead of pairing them into a plus: \\((−24) ÷ 6 = −4\\), \\(−4 × (−5) = 20\\), and \\(20 × 2 = 40\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d1-C",
        "description": "Chose \\((−24) ÷ (−6) × (−5) × (−2)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted four minus signs, a lot of minus, and called the value less than \\(0\\) instead of pairing them into two pluses: \\(4 × (−5) = −20\\), then \\(−20 × (−2) = 40\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "tier": "S",
    "question": "Write \\(10^{5} ÷ 5^{5} ÷ 2^{3}\\) as a single power.",
    "options": [
      {
        "text": "\\(2^{2}\\)",
        "correct": true,
        "feedback": "Correct. The first two indices match, so \\(10^{5} ÷ 5^{5} = 2^{5}\\) because \\(10 ÷ 5 = 2\\); then \\(2^{5} ÷ 2^{3} = 2^{2}\\) because \\(5 − 3 = 2\\)."
      },
      {
        "text": "\\(2^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{8}\\). Added the last index to the first, \\(5 + 3 = 8\\), instead of subtracting it for the ÷.",
        "misconceptionId": "G7-INDEX:d2-B"
      },
      {
        "text": "\\(1^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(1^{2}\\). Divided every base, \\(10 ÷ 5 ÷ 2 = 1\\), and then subtracted the indices, \\(5 − 3 = 2\\); the ÷ \\(2^{3}\\) only changes the index of \\(2^{5}\\), so the base stays \\(2\\).",
        "misconceptionId": "G7-INDEX:d2-C"
      },
      {
        "text": "\\(2^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{5}\\). Stopped after the first division, \\(10 ÷ 5 = 2\\) with index \\(5\\), and never divided by \\(2^{3}\\).",
        "misconceptionId": "G7-INDEX:d2-D"
      }
    ],
    "backward": "Same-index division, extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d2-B",
        "description": "Chose \\(2^{8}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the last index to the first, \\(5 + 3 = 8\\), instead of subtracting it for the ÷.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-C",
        "description": "Chose \\(1^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Divided every base, \\(10 ÷ 5 ÷ 2 = 1\\), and then subtracted the indices, \\(5 − 3 = 2\\); the ÷ \\(2^{3}\\) only changes the index of \\(2^{5}\\), so the base stays \\(2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-D",
        "description": "Chose \\(2^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Stopped after the first division, \\(10 ÷ 5 = 2\\) with index \\(5\\), and never divided by \\(2^{3}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "T",
    "question": "Find the HCF of \\(80\\) and \\(112\\).",
    "options": [
      {
        "text": "HCF = \\(560\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(560\\). Found the LCM instead: \\(80 × 7 = 560\\) and \\(112 × 5 = 560\\), but the HCF is the largest number that divides both and cannot be bigger than \\(80\\).",
        "misconceptionId": "G7-HCFLCM:d3-A"
      },
      {
        "text": "HCF = \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(80 = 2^{4} × 5\\) and \\(112 = 2^{4} × 7\\). The only shared prime is \\(2\\), at its lowest power \\(2^{4} = 16\\)."
      },
      {
        "text": "HCF = \\(8\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(8\\). Read the common power \\(2^{4}\\) as \\(2 × 4 = 8\\), but \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G7-INDEX:d3-C"
      },
      {
        "text": "HCF = \\(80\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(80\\). Handed back the smaller number, but \\(112 ÷ 80\\) is not a whole number (\\(80 × 1 = 80\\), \\(80 × 2 = 160\\)).",
        "misconceptionId": "G7-COMPARE:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers finding the HCF of two numbers from their prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d3-A",
        "description": "Chose HCF = \\(560\\)",
        "rootCause": "HCF and LCM Confused — Found the LCM instead: \\(80 × 7 = 560\\) and \\(112 × 5 = 560\\), but the HCF is the largest number that divides both and cannot be bigger than \\(80\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-INDEX:d3-C",
        "description": "Chose HCF = \\(8\\)",
        "rootCause": "Power Worked as Base Times Index — Read the common power \\(2^{4}\\) as \\(2 × 4 = 8\\), but \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-D",
        "description": "Chose HCF = \\(80\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number, but \\(112 ÷ 80\\) is not a whole number (\\(80 × 1 = 80\\), \\(80 × 2 = 160\\)).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "H",
    "question": "Work out \\(10 − 3 × (\\sqrt{100} + 7)\\).",
    "options": [
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). Subtracted first, \\(10 − 3 = 7\\), and then multiplied \\(7 × 17 = 119\\), working left to right. The multiplication comes first: \\(3 × 17 = 51\\), then \\(10 − 51 = −41\\).",
        "misconceptionId": "G7-OPORDER:d4-A"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). Ignored the bracket, so \\(3 × 10 = 30\\) and \\(10 − 30 + 7 = −13\\). The bracket is worked out first: \\(10 + 7 = 17\\).",
        "misconceptionId": "G7-OPORDER:d4-B"
      },
      {
        "text": "\\(−41\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{100} = 10\\), then \\(10 + 7 = 17\\), then \\(3 × 17 = 51\\), and last \\(10 − 51 = −41\\)."
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). Left the \\(7\\) out of the bracket, so \\(3 × 10 = 30\\) and \\(10 − 30 = −20\\). The bracket is \\(10 + 7 = 17\\), since \\(\\sqrt{100} = 10\\).",
        "misconceptionId": "G7-OPORDER:d4-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers roots, brackets or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d4-A",
        "description": "Chose \\(119\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted first, \\(10 − 3 = 7\\), and then multiplied \\(7 × 17 = 119\\), working left to right.",
        "remediation": "The multiplication comes first: \\(3 × 17 = 51\\), then \\(10 − 51 = −41\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d4-B",
        "description": "Chose \\(−13\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Ignored the bracket, so \\(3 × 10 = 30\\) and \\(10 − 30 + 7 = −13\\).",
        "remediation": "The bracket is worked out first: \\(10 + 7 = 17\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d4-D",
        "description": "Chose \\(−20\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Left the \\(7\\) out of the bracket, so \\(3 × 10 = 30\\) and \\(10 − 30 = −20\\).",
        "remediation": "The bracket is \\(10 + 7 = 17\\), since \\(\\sqrt{100} = 10\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "tier": "C",
    "question": "Which of these is strictly between \\(10\\) and \\(14\\)?",
    "options": [
      {
        "text": "\\(\\sqrt{196}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{196}\\). Took \\(\\sqrt{196} = 14\\) as between \\(10\\) and \\(14\\), but between leaves out the ends, and \\(14\\) is the upper end. Here \\(14 × 14 = 196\\).",
        "misconceptionId": "G7-ORDER:d5-A"
      },
      {
        "text": "\\(\\sqrt{144}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{144} = 12\\) because \\(12 × 12 = 144\\), and \\(12\\) is above \\(10\\) and below \\(14\\); the others are \\(14\\), \\(36\\) and \\(−12\\)."
      },
      {
        "text": "\\(6^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(6^{2}\\). Multiplied \\(6 × 2 = 12\\), using the index as a multiplier, so it seemed to be between \\(10\\) and \\(14\\). But \\(6^{2} = 6 × 6 = 36\\).",
        "misconceptionId": "G7-INDEX:d5-C"
      },
      {
        "text": "−\\(\\sqrt{144}\\)",
        "correct": false,
        "feedback": "Chose −\\(\\sqrt{144}\\). Dropped the minus sign and read −\\(\\sqrt{144}\\) as \\(12\\), which is between \\(10\\) and \\(14\\). But the value is \\(−12\\), which is below \\(10\\).",
        "misconceptionId": "G7-SIGNRULE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDER:d5-A",
        "description": "Chose \\(\\sqrt{196}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took \\(\\sqrt{196} = 14\\) as between \\(10\\) and \\(14\\), but between leaves out the ends, and \\(14\\) is the upper end.",
        "remediation": "Here \\(14 × 14 = 196\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d5-C",
        "description": "Chose \\(6^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(6 × 2 = 12\\), using the index as a multiplier, so it seemed to be between \\(10\\) and \\(14\\).",
        "remediation": "But \\(6^{2} = 6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d5-D",
        "description": "Chose −\\(\\sqrt{144}\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign and read −\\(\\sqrt{144}\\) as \\(12\\), which is between \\(10\\) and \\(14\\).",
        "remediation": "But the value is \\(−12\\), which is below \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "Finding the LCM of \\(24\\) and \\(36\\). Which step is first wrong? Step 1: \\(24 = 2^{3} × 3\\) and \\(36 = 2^{2} × 3^{2}\\). Step 2: take the higher index of each prime, \\(2^{3}\\) and \\(3^{2}\\). Step 3: \\(2^{3} × 3^{2} = 6 × 6 = 36\\). Step 4: the LCM is \\(36\\).",
    "options": [
      {
        "text": "Step 1: the factorisations",
        "correct": false,
        "feedback": "Chose Step 1: the factorisations. Read \\(2^{3}\\) as \\(2 × 3 = 6\\), so \\(2^{3} × 3\\) gave \\(6 × 3 = 18\\), but \\(2^{3} × 3 = 8 × 3 = 24\\) and \\(2^{2} × 3^{2} = 4 × 9 = 36\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d6-A"
      },
      {
        "text": "Step 2: choosing the indices",
        "correct": false,
        "feedback": "Chose Step 2: choosing the indices. Took the LCM to use the lower index, but the LCM uses the higher index of each prime, \\(2^{3}\\) and \\(3^{2}\\); the lower indices belong to the HCF.",
        "misconceptionId": "G7-HCFLCM:d6-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted \\(6 × 6 = 36\\) because it multiplies correctly, but \\(2^{3} = 8\\) and \\(3^{2} = 9\\), so Step 3 should give \\(8 × 9 = 72\\).",
        "misconceptionId": "G7-STEP:d6-C"
      },
      {
        "text": "Step 3: working out the product",
        "correct": true,
        "feedback": "Correct. \\(2^{3} = 2 × 2 × 2 = 8\\) and \\(3^{2} = 3 × 3 = 9\\), so Step 3 should read \\(2^{3} × 3^{2} = 8 × 9 = 72\\), which is a multiple of both \\(24\\) and \\(36\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d6-A",
        "description": "Chose Step 1: the factorisations",
        "rootCause": "Error Location Misidentified — Read \\(2^{3}\\) as \\(2 × 3 = 6\\), so \\(2^{3} × 3\\) gave \\(6 × 3 = 18\\), but \\(2^{3} × 3 = 8 × 3 = 24\\) and \\(2^{2} × 3^{2} = 4 × 9 = 36\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-HCFLCM:d6-B",
        "description": "Chose Step 2: choosing the indices",
        "rootCause": "HCF and LCM Confused — Took the LCM to use the lower index, but the LCM uses the higher index of each prime, \\(2^{3}\\) and \\(3^{2}\\); the lower indices belong to the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-STEP:d6-C",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Accepted \\(6 × 6 = 36\\) because it multiplies correctly, but \\(2^{3} = 8\\) and \\(3^{2} = 9\\), so Step 3 should give \\(8 × 9 = 72\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "tier": "S",
    "question": "Find \\((−96) ÷ (−4) × (−7) ÷ 2\\).",
    "options": [
      {
        "text": "\\(−84\\)",
        "correct": true,
        "feedback": "Correct. \\((−96) ÷ (−4) = 24\\), \\(24 × (−7) = −168\\), and \\(−168 ÷ 2 = −84\\); three minus signs leave a minus."
      },
      {
        "text": "\\(−168\\)",
        "correct": false,
        "feedback": "Chose \\(−168\\). Worked \\((−96) ÷ (−4) = 24\\), then \\(24 × (−7) = −168\\), and stopped there, so the final ÷ \\(2\\) was never done.",
        "misconceptionId": "G7-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Worked out the sizes \\(96 ÷ 4 × 7 ÷ 2 = 84\\) and counted the three minus signs as an even number, so left the answer positive.",
        "misconceptionId": "G7-SIGNRULE:d7-C"
      },
      {
        "text": "\\(−336\\)",
        "correct": false,
        "feedback": "Chose \\(−336\\). Got \\(−168\\) correctly, then multiplied by \\(2\\) instead of dividing, \\(−168 × 2 = −336\\).",
        "misconceptionId": "G7-OPSWAP:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers a quotient chain with three minus signs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d7-B",
        "description": "Chose \\(−168\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\((−96) ÷ (−4) = 24\\), then \\(24 × (−7) = −168\\), and stopped there, so the final ÷ \\(2\\) was never done.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d7-C",
        "description": "Chose \\(84\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Worked out the sizes \\(96 ÷ 4 × 7 ÷ 2 = 84\\) and counted the three minus signs as an even number, so left the answer positive.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-OPSWAP:d7-D",
        "description": "Chose \\(−336\\)",
        "rootCause": "Wrong Operation Substituted — Got \\(−168\\) correctly, then multiplied by \\(2\\) instead of dividing, \\(−168 × 2 = −336\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "tier": "C",
    "question": "Write \\(6^{3} × 15\\) as a product of prime powers.",
    "options": [
      {
        "text": "\\(2^{3} × 3^{3} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{3} × 5\\). Cubed the \\(6\\) correctly as \\(2^{3} × 3^{3}\\) but then took only the \\(5\\) from \\(15\\) and dropped its \\(3\\); \\(15 = 3 × 5\\) adds one more \\(3\\).",
        "misconceptionId": "G7-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(2 × 3^{3} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{3} × 5\\). Multiplied the base by the index, \\(6 × 3 = 18 = 2 × 3^{2}\\), and then by \\(15 = 3 × 5\\); cubing \\(6\\) means \\(6 × 6 × 6\\), which is not \\(18\\).",
        "misconceptionId": "G7-INDEX:d8-B"
      },
      {
        "text": "\\(2^{3} × 3^{4} × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(6 = 2 × 3\\), so \\(6^{3} = 2^{3} × 3^{3}\\); \\(15 = 3 × 5\\) adds one \\(3\\), so \\(3^{3} × 3 = 3^{4}\\), giving \\(2^{3} × 3^{4} × 5\\)."
      },
      {
        "text": "\\(2 × 3^{4} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{4} × 5\\). Cubed only the \\(3\\) in \\(6 = 2 × 3\\), leaving the \\(2\\) uncubed, and then \\(15\\) added a \\(3\\) and a \\(5\\); the \\(2\\) is cubed too.",
        "misconceptionId": "G7-INCOMPLETE:d8-D"
      }
    ],
    "backward": "Prime factorisation, extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d8-A",
        "description": "Chose \\(2^{3} × 3^{3} × 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cubed the \\(6\\) correctly as \\(2^{3} × 3^{3}\\) but then took only the \\(5\\) from \\(15\\) and dropped its \\(3\\); \\(15 = 3 × 5\\) adds one more \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INDEX:d8-B",
        "description": "Chose \\(2 × 3^{3} × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(6 × 3 = 18 = 2 × 3^{2}\\), and then by \\(15 = 3 × 5\\); cubing \\(6\\) means \\(6 × 6 × 6\\), which is not \\(18\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-D",
        "description": "Chose \\(2 × 3^{4} × 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cubed only the \\(3\\) in \\(6 = 2 × 3\\), leaving the \\(2\\) uncubed, and then \\(15\\) added a \\(3\\) and a \\(5\\); the \\(2\\) is cubed too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "H",
    "question": "Write \\(936\\) as a product of prime powers.",
    "options": [
      {
        "text": "\\(8 × 3^{2} × 13\\)",
        "correct": false,
        "feedback": "Chose \\(8 × 3^{2} × 13\\). Worked \\(2^{3}\\) out as \\(8\\), but \\(8\\) is not prime, so the three 2s must stay as \\(2^{3}\\).",
        "misconceptionId": "G7-PRIME:d9-A"
      },
      {
        "text": "\\(2^{3} × 3^{2} × 13\\)",
        "correct": true,
        "feedback": "Correct. \\(936 = 2 × 468 = 2 × 2 × 234 = 2 × 2 × 2 × 117 = 2 × 2 × 2 × 3 × 39 = 2 × 2 × 2 × 3 × 3 × 13\\), so \\(2^{3} × 3^{2} × 13\\)."
      },
      {
        "text": "\\(2^{3} × 3 × 13\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3 × 13\\). Counted only one \\(3\\) when dividing, but \\(2^{3} × 3 × 13 = 312\\), and \\(936 = 312 × 3\\), so a second \\(3\\) is needed.",
        "misconceptionId": "G7-PARTIAL:d9-C"
      },
      {
        "text": "\\(2^{2} × 3^{2} × 13\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{2} × 13\\). Counted only two 2s when dividing, but \\(2^{2} × 3^{2} × 13 = 468\\), and \\(936 = 468 × 2\\), so a third \\(2\\) is needed.",
        "misconceptionId": "G7-COUNT:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:d9-A",
        "description": "Chose \\(8 × 3^{2} × 13\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Worked \\(2^{3}\\) out as \\(8\\), but \\(8\\) is not prime, so the three 2s must stay as \\(2^{3}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PARTIAL:d9-C",
        "description": "Chose \\(2^{3} × 3 × 13\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted only one \\(3\\) when dividing, but \\(2^{3} × 3 × 13 = 312\\), and \\(936 = 312 × 3\\), so a second \\(3\\) is needed.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-COUNT:d9-D",
        "description": "Chose \\(2^{2} × 3^{2} × 13\\)",
        "rootCause": "Counting Off-By-One — Counted only two 2s when dividing, but \\(2^{2} × 3^{2} × 13 = 468\\), and \\(936 = 468 × 2\\), so a third \\(2\\) is needed.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "T",
    "question": "Which step is first wrong? \\(7 − 3 × (2 − 5)\\). Step 1: \\(2 − 5 = −3\\). Step 2: \\(3 × (−3) = −9\\). Step 3: \\(7 − 9 = −2\\).",
    "options": [
      {
        "text": "Step 3: \\(7 − 9 = −2\\)",
        "correct": true,
        "feedback": "Correct. Step 2 gave \\(−9\\), so Step 3 must take away \\(−9\\): \\(7 − (−9) = 7 + 9 = 16\\). Step 3 dropped the minus sign and did \\(7 − 9 = −2\\)."
      },
      {
        "text": "Step 2: \\(3 × (−3) = −9\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(3 × (−3) = −9\\). Took a positive times a negative as positive, so \\(3 × 3 = 9\\). One negative factor makes the product negative, so \\(3 × (−3) = −9\\) is right.",
        "misconceptionId": "G7-NEGATIVE:d10-B"
      },
      {
        "text": "Step 1: \\(2 − 5 = −3\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(2 − 5 = −3\\). Judged that a bigger number cannot be taken from a smaller one. Checked properly, \\(5 − 2 = 3\\), so \\(2 − 5 = −3\\) and the step is right.",
        "misconceptionId": "G7-COMPARE:d10-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked each line as plain arithmetic and all three are true, but Step 3 dropped the minus sign of \\(−9\\). It should be \\(7 − (−9) = 7 + 9 = 16\\).",
        "misconceptionId": "G7-STEP:d10-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGATIVE:d10-B",
        "description": "Chose Step 2: \\(3 × (−3) = −9\\)",
        "rootCause": "Negative Number Error (Temperature) — Took a positive times a negative as positive, so \\(3 × 3 = 9\\).",
        "remediation": "One negative factor makes the product negative, so \\(3 × (−3) = −9\\) is right."
      },
      {
        "misconceptionId": "G7-COMPARE:d10-C",
        "description": "Chose Step 1: \\(2 − 5 = −3\\)",
        "rootCause": "Values Not Actually Compared — Judged that a bigger number cannot be taken from a smaller one.",
        "remediation": "Checked properly, \\(5 − 2 = 3\\), so \\(2 − 5 = −3\\) and the step is right."
      },
      {
        "misconceptionId": "G7-STEP:d10-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked each line as plain arithmetic and all three are true, but Step 3 dropped the minus sign of \\(−9\\).",
        "remediation": "It should be \\(7 − (−9) = 7 + 9 = 16\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "tier": "C",
    "question": "Work out \\(−6^{2} + (−3)^{2}\\).",
    "options": [
      {
        "text": "\\(−45\\)",
        "correct": false,
        "feedback": "Chose \\(−45\\). Kept the minus sign on both squares, \\(−36 − 9 = −45\\), but \\((−3)^{2}\\) has brackets so it squares \\(−3\\) and gives \\((−3) × (−3) = 9\\).",
        "misconceptionId": "G7-SIGNRULE:d11-A"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Squared \\(−6\\) as \\((−6)^{2} = 36\\) and then subtracted \\(9\\), \\(36 − 9 = 27\\), swapping which square carries the minus sign. Here \\(−6^{2} = −36\\) and \\((−3)^{2} = 9\\).",
        "misconceptionId": "G7-SIGNRULE:d11-B"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Squared both bases with brackets, \\(36 + 9 = 45\\), but \\(−6^{2}\\) has no brackets so only the \\(6\\) is squared and \\(−6^{2} = −36\\).",
        "misconceptionId": "G7-ROOT:d11-C"
      },
      {
        "text": "\\(−27\\)",
        "correct": true,
        "feedback": "Correct. \\(−6^{2} = −(6 × 6) = −36\\) and \\((−3)^{2} = (−3) × (−3) = 9\\), so \\(−36 + 9 = −27\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d11-A",
        "description": "Chose \\(−45\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Kept the minus sign on both squares, \\(−36 − 9 = −45\\), but \\((−3)^{2}\\) has brackets so it squares \\(−3\\) and gives \\((−3) × (−3) = 9\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d11-B",
        "description": "Chose \\(27\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Squared \\(−6\\) as \\((−6)^{2} = 36\\) and then subtracted \\(9\\), \\(36 − 9 = 27\\), swapping which square carries the minus sign.",
        "remediation": "Here \\(−6^{2} = −36\\) and \\((−3)^{2} = 9\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d11-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Square and Cube Roots Confused — Squared both bases with brackets, \\(36 + 9 = 45\\), but \\(−6^{2}\\) has no brackets so only the \\(6\\) is squared and \\(−6^{2} = −36\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Claim: \\(7 − 4 × (3 − 5)^{2} = 23\\). True, or false with correction?",
    "options": [
      {
        "text": "False; it equals \\(15\\)",
        "correct": false,
        "feedback": "Chose False; it equals \\(15\\). Left out the square and used \\(3 − 5 = −2\\), so \\(7 − 4 × (−2) = 15\\), but the bracket must be squared first.",
        "misconceptionId": "G7-ROOT:d12-A"
      },
      {
        "text": "True",
        "correct": false,
        "feedback": "Chose True. Took \\((3 − 5)^{2}\\) as \\(−4\\), so \\(7 − 4 × (−4) = 23\\), but \\((−2)^{2} = 4\\), not \\(−4\\).",
        "misconceptionId": "G7-OTHER:d12-B"
      },
      {
        "text": "False; it equals \\(−9\\)",
        "correct": true,
        "feedback": "Correct. \\((3 − 5)^{2} = (−2)^{2} = 4\\), then \\(4 × 4 = 16\\), so \\(7 − 16 = −9\\), and the claim of \\(23\\) is false."
      },
      {
        "text": "False; it equals \\(12\\)",
        "correct": false,
        "feedback": "Chose False; it equals \\(12\\). Subtracted first, \\(7 − 4 = 3\\), then multiplied by the squared bracket, \\(3 × 4 = 12\\), but the multiplication \\(4 × 4\\) comes before the subtraction.",
        "misconceptionId": "G7-ROOT:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d12-A",
        "description": "Chose False; it equals \\(15\\)",
        "rootCause": "Square and Cube Roots Confused — Left out the square and used \\(3 − 5 = −2\\), so \\(7 − 4 × (−2) = 15\\), but the bracket must be squared first.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-OTHER:d12-B",
        "description": "Chose True",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\((3 − 5)^{2}\\) as \\(−4\\), so \\(7 − 4 × (−4) = 23\\), but \\((−2)^{2} = 4\\), not \\(−4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ROOT:d12-D",
        "description": "Chose False; it equals \\(12\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted first, \\(7 − 4 = 3\\), then multiplied by the squared bracket, \\(3 × 4 = 12\\), but the multiplication \\(4 × 4\\) comes before the subtraction.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "tier": "H",
    "question": "Which step is first wrong when finding \\(−27 + 34 − (−18) − 40\\)? Step 1: \\(−27 + 34 = 7\\). Step 2: \\(7 − (−18) = −11\\). Step 3: \\(−11 − 40 = −51\\).",
    "options": [
      {
        "text": "Step 1: \\(−27 + 34 = 7\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(−27 + 34 = 7\\). Picked the line that starts from a minus number, but \\(34 − 27 = 7\\) with the larger size on the plus number, so the \\(7\\) is right.",
        "misconceptionId": "G7-SIGN:d13-A"
      },
      {
        "text": "Step 3: \\(−11 − 40 = −51\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(−11 − 40 = −51\\). Worked \\(−11 − 40 = −51\\) again, found it correct, and so blamed the last line, although it only uses the \\(−11\\) that came from Step 2.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 2: \\(7 − (−18) = −11\\)",
        "correct": true,
        "feedback": "Correct. Taking away \\(−18\\) means adding \\(18\\), so Step 2 should be \\(7 + 18 = 25\\), and the answer is \\(25 − 40 = −15\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked \\(34 − 27 = 7\\) and \\(−11 − 40 = −51\\) and accepted the line with the bracket, \\(7 − (−18) = −11\\), because the minus signs looked in order.",
        "misconceptionId": "G7-SIGNRULE:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers finding the first wrong step in a signed sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d13-A",
        "description": "Chose Step 1: \\(−27 + 34 = 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Picked the line that starts from a minus number, but \\(34 − 27 = 7\\) with the larger size on the plus number, so the \\(7\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 3: \\(−11 − 40 = −51\\)",
        "rootCause": "Error Location Misidentified — Worked \\(−11 − 40 = −51\\) again, found it correct, and so blamed the last line, although it only uses the \\(−11\\) that came from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d13-D",
        "description": "Chose No step is wrong",
        "rootCause": "Sign Rule for Products and Quotients Confused — Checked \\(34 − 27 = 7\\) and \\(−11 − 40 = −51\\) and accepted the line with the bracket, \\(7 − (−18) = −11\\), because the minus signs looked in order.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "tier": "T",
    "question": "Which is NOT equal to \\(2^{6}\\)?",
    "options": [
      {
        "text": "\\(2^{2} × 2^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{2} × 2^{3}\\) has index \\(2 + 3 = 5\\), so it equals \\(2^{5}\\); the other three options all have index \\(6\\)."
      },
      {
        "text": "\\(2^{2} × 2^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 2^{4}\\). Multiplied the indices, \\(2 × 4 = 8\\), and judged the product different from \\(2^{6}\\); adding gives \\(2 + 4 = 6\\), so it is equal to \\(2^{6}\\).",
        "misconceptionId": "G7-INDEX:d14-B"
      },
      {
        "text": "\\(2^{3} × 2^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 2^{3}\\). Multiplied the bases, \\(2 × 2 = 4\\), and added the indices, \\(3 + 3 = 6\\), to get \\(4^{6}\\) and judged it different; the base stays \\(2\\), so it is equal to \\(2^{6}\\).",
        "misconceptionId": "G7-INDEX:d14-C"
      },
      {
        "text": "\\(2^{8} ÷ 2^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{8} ÷ 2^{2}\\). Divided the indices, \\(8 ÷ 2 = 4\\), and judged the quotient different from \\(2^{6}\\); subtracting gives \\(8 − 2 = 6\\), so it is equal to \\(2^{6}\\).",
        "misconceptionId": "G7-INDEX:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d14-B",
        "description": "Chose \\(2^{2} × 2^{4}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the indices, \\(2 × 4 = 8\\), and judged the product different from \\(2^{6}\\); adding gives \\(2 + 4 = 6\\), so it is equal to \\(2^{6}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-C",
        "description": "Chose \\(2^{3} × 2^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the bases, \\(2 × 2 = 4\\), and added the indices, \\(3 + 3 = 6\\), to get \\(4^{6}\\) and judged it different; the base stays \\(2\\), so it is equal to \\(2^{6}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-D",
        "description": "Chose \\(2^{8} ÷ 2^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Divided the indices, \\(8 ÷ 2 = 4\\), and judged the quotient different from \\(2^{6}\\); subtracting gives \\(8 − 2 = 6\\), so it is equal to \\(2^{6}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "C",
    "question": "Which of these numbers is divisible by both \\(4\\) and \\(11\\)?",
    "options": [
      {
        "text": "\\(462\\)",
        "correct": false,
        "feedback": "Chose \\(462\\). Judged the test for \\(4\\) by the last digit being even, but \\(4\\) needs the last two digits, and \\(62\\) is not a multiple of \\(4\\) (\\(4 × 15 = 60\\), \\(4 × 16 = 64\\)), although \\(4 − 6 + 2 = 0\\) passes for \\(11\\).",
        "misconceptionId": "G7-DIVRULE:d15-A"
      },
      {
        "text": "\\(128\\)",
        "correct": false,
        "feedback": "Chose \\(128\\). Added the digits for the test for \\(11\\): \\(1 + 2 + 8 = 11\\), but the signs must alternate, and \\(1 − 2 + 8 = 7\\) is not a multiple of \\(11\\), although \\(28 = 4 × 7\\) passes for \\(4\\).",
        "misconceptionId": "G7-DIVRULE:d15-B"
      },
      {
        "text": "\\(532\\)",
        "correct": false,
        "feedback": "Chose \\(532\\). Subtracted both later digits for the test for \\(11\\): \\(5 − 3 − 2 = 0\\), but the signs must alternate, and \\(5 − 3 + 2 = 4\\) is not a multiple of \\(11\\), although \\(32 = 4 × 8\\) passes for \\(4\\).",
        "misconceptionId": "G7-DIVRULE:d15-C"
      },
      {
        "text": "\\(440\\)",
        "correct": true,
        "feedback": "Correct. For \\(4\\), the last two digits \\(40 = 4 × 10\\) pass. For \\(11\\), alternate the signs: \\(4 − 4 + 0 = 0\\), a multiple of \\(11\\), so \\(440\\) passes both \\((440 = 44 × 10)\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVRULE:d15-A",
        "description": "Chose \\(462\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged the test for \\(4\\) by the last digit being even, but \\(4\\) needs the last two digits, and \\(62\\) is not a multiple of \\(4\\) (\\(4 × 15 = 60\\), \\(4 × 16 = 64\\)), although \\(4 − 6 + 2 = 0\\) passes for \\(11\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:d15-B",
        "description": "Chose \\(128\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits for the test for \\(11\\): \\(1 + 2 + 8 = 11\\), but the signs must alternate, and \\(1 − 2 + 8 = 7\\) is not a multiple of \\(11\\), although \\(28 = 4 × 7\\) passes for \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:d15-C",
        "description": "Chose \\(532\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Subtracted both later digits for the test for \\(11\\): \\(5 − 3 − 2 = 0\\), but the signs must alternate, and \\(5 − 3 + 2 = 4\\) is not a multiple of \\(11\\), although \\(32 = 4 × 8\\) passes for \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "S",
    "question": "Which describes \\(5 − 3 × 4^{2} ÷ 8\\)?",
    "options": [
      {
        "text": "\\(5 − 3 × 4^{2} ÷ 8\\) is a natural number and an integer",
        "correct": false,
        "feedback": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is a natural number and an integer. Subtracted first and worked left to right, \\(5 − 3 = 2\\), \\(2 × 16 = 32\\) and \\(32 ÷ 8 = 4\\), which is natural. By the order of operations \\(3 × 16 ÷ 8 = 6\\) comes first, and \\(5 − 6 = −1\\).",
        "misconceptionId": "G7-OPORDER:d16-A"
      },
      {
        "text": "\\(5 − 3 × 4^{2} ÷ 8\\) is an integer but not a natural number",
        "correct": true,
        "feedback": "Correct. \\(4^{2} = 16\\), \\(3 × 16 = 48\\) and \\(48 ÷ 8 = 6\\), so \\(5 − 6 = −1\\), an integer below \\(1\\) and so not a natural number."
      },
      {
        "text": "\\(5 − 3 × 4^{2} ÷ 8\\) is a natural number but not an integer",
        "correct": false,
        "feedback": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is a natural number but not an integer. Reversed the two sets, taking the natural numbers to lie outside the integers. Every natural number is an integer, and \\(5 − 6 = −1\\) is an integer that is not natural.",
        "misconceptionId": "G7-OTHER:d16-C"
      },
      {
        "text": "\\(5 − 3 × 4^{2} ÷ 8\\) is neither a natural number nor an integer",
        "correct": false,
        "feedback": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is neither a natural number nor an integer. Found \\(3 × 16 ÷ 8 = 6\\) and believed \\(5 − 6\\) cannot be done, so it is no number at all. It is \\(−1\\), which is an integer.",
        "misconceptionId": "G7-OTHER:d16-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers natural numbers and integers as sets or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d16-A",
        "description": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is a natural number and an integer",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted first and worked left to right, \\(5 − 3 = 2\\), \\(2 × 16 = 32\\) and \\(32 ÷ 8 = 4\\), which is natural.",
        "remediation": "By the order of operations \\(3 × 16 ÷ 8 = 6\\) comes first, and \\(5 − 6 = −1\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d16-C",
        "description": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is a natural number but not an integer",
        "rootCause": "Not Yet Grouped (Grade 7) — Reversed the two sets, taking the natural numbers to lie outside the integers.",
        "remediation": "Every natural number is an integer, and \\(5 − 6 = −1\\) is an integer that is not natural."
      },
      {
        "misconceptionId": "G7-OTHER:d16-D",
        "description": "Chose \\(5 − 3 × 4^{2} ÷ 8\\) is neither a natural number nor an integer",
        "rootCause": "Not Yet Grouped (Grade 7) — Found \\(3 × 16 ÷ 8 = 6\\) and believed \\(5 − 6\\) cannot be done, so it is no number at all.",
        "remediation": "It is \\(−1\\), which is an integer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "tier": "H",
    "question": "Which of these is both a square number and a cube number?",
    "options": [
      {
        "text": "\\(64\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 = 64\\) and \\(4 × 4 × 4 = 64\\), so \\(64\\) is a square and a cube."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Found \\(7 × 7 = 49\\), a square, and did not test for a cube. But \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so \\(49\\) is not a cube.",
        "misconceptionId": "G7-ROOT:d17-B"
      },
      {
        "text": "\\(512\\)",
        "correct": false,
        "feedback": "Chose \\(512\\). Found \\(8 × 8 × 8 = 512\\), a cube, and did not test for a square. But \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\), so \\(512\\) is not a square.",
        "misconceptionId": "G7-ROOT:d17-C"
      },
      {
        "text": "\\(−64\\)",
        "correct": false,
        "feedback": "Chose \\(−64\\). Took \\((−4)^{3} = −64\\) for the cube and \\((−8)^{2} = −64\\) for the square, forgetting that two minus signs multiply to a plus. In fact \\((−8)^{2} = 64\\), so \\(−64\\) is not a square.",
        "misconceptionId": "G7-SIGNRULE:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d17-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Square and Cube Roots Confused — Found \\(7 × 7 = 49\\), a square, and did not test for a cube.",
        "remediation": "But \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so \\(49\\) is not a cube."
      },
      {
        "misconceptionId": "G7-ROOT:d17-C",
        "description": "Chose \\(512\\)",
        "rootCause": "Square and Cube Roots Confused — Found \\(8 × 8 × 8 = 512\\), a cube, and did not test for a square.",
        "remediation": "But \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\), so \\(512\\) is not a square."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d17-D",
        "description": "Chose \\(−64\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\((−4)^{3} = −64\\) for the cube and \\((−8)^{2} = −64\\) for the square, forgetting that two minus signs multiply to a plus.",
        "remediation": "In fact \\((−8)^{2} = 64\\), so \\(−64\\) is not a square."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Which list has every odd number below \\(100\\) with exactly six factors?",
    "options": [
      {
        "text": "\\(45\\), \\(63\\), \\(75\\), \\(99\\), \\(117\\)",
        "correct": false,
        "feedback": "Chose \\(45\\), \\(63\\), \\(75\\), \\(99\\), \\(117\\). Kept going to \\(3^{2} × 13 = 117\\), which has six factors, but \\(117\\) is above \\(100\\).",
        "misconceptionId": "G7-FACTORS:d18-A"
      },
      {
        "text": "\\(18\\), \\(45\\), \\(63\\), \\(75\\), \\(99\\)",
        "correct": false,
        "feedback": "Chose \\(18\\), \\(45\\), \\(63\\), \\(75\\), \\(99\\). Counted \\(18 = 2 × 3^{2}\\), which has six factors, but \\(18\\) is even, so it is not odd.",
        "misconceptionId": "G7-PARITY:d18-B"
      },
      {
        "text": "\\(45\\), \\(63\\), \\(75\\), \\(99\\)",
        "correct": true,
        "feedback": "Correct. Six factors means a prime squared times another prime: \\(3^{2} × 5 = 45\\), \\(3^{2} × 7 = 63\\), \\(5^{2} × 3 = 75\\) and \\(3^{2} × 11 = 99\\), all odd and below \\(100\\)."
      },
      {
        "text": "\\(45\\), \\(63\\), \\(99\\)",
        "correct": false,
        "feedback": "Chose \\(45\\), \\(63\\), \\(99\\). Looked only for \\(3^{2}\\) times another prime and missed \\(75 = 5^{2} × 3\\), which has the six factors \\(1\\), \\(3\\), \\(5\\), \\(15\\), \\(25\\) and \\(75\\).",
        "misconceptionId": "G7-PRIME:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:d18-A",
        "description": "Chose \\(45\\), \\(63\\), \\(75\\), \\(99\\), \\(117\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Kept going to \\(3^{2} × 13 = 117\\), which has six factors, but \\(117\\) is above \\(100\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-PARITY:d18-B",
        "description": "Chose \\(18\\), \\(45\\), \\(63\\), \\(75\\), \\(99\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted \\(18 = 2 × 3^{2}\\), which has six factors, but \\(18\\) is even, so it is not odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G7-PRIME:d18-D",
        "description": "Chose \\(45\\), \\(63\\), \\(99\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Looked only for \\(3^{2}\\) times another prime and missed \\(75 = 5^{2} × 3\\), which has the six factors \\(1\\), \\(3\\), \\(5\\), \\(15\\), \\(25\\) and \\(75\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "tier": "H",
    "question": "\\(4\\)☐\\(5\\) is divisible by both \\(9\\) and \\(11\\). Which digit is hidden?",
    "options": [
      {
        "text": "the missing digit is \\(5\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(5\\). Subtracted only the first digit from \\(9\\): \\(9 − 4 = 5\\), and ignored the \\(5\\) already there, but \\(4 + 5 + 5 = 14\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-MULTIPLES:d19-A"
      },
      {
        "text": "the missing digit is \\(0\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(0\\). Used the test for \\(9\\) alone: \\(4 + 0 + 5 = 9\\) passes, but the test for \\(11\\) gives \\(4 − 0 + 5 = 9\\), which is not \\(0\\) or a multiple of \\(11\\).",
        "misconceptionId": "G7-DIVTEST:d19-B"
      },
      {
        "text": "the missing digit is \\(1\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(1\\). Wrote the test for \\(11\\) as \\(4 + 1 − 5 = 0\\) with the signs in the wrong places, but the signs alternate, and \\(4 − 1 + 5 = 8\\) is not a multiple of \\(11\\).",
        "misconceptionId": "G7-DIVRULE:d19-C"
      },
      {
        "text": "the missing digit is \\(9\\)",
        "correct": true,
        "feedback": "Correct. For \\(11\\), the alternating sum is \\(4\\) minus the hidden digit plus \\(5\\), so it is \\(9\\) minus the hidden digit, which must be \\(0\\) or \\(11\\). That forces \\(9\\), and \\(4 + 9 + 5 = 18\\) passes the test for \\(9\\) \\((495 = 99 × 5)\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d19-A",
        "description": "Chose the missing digit is \\(5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Subtracted only the first digit from \\(9\\): \\(9 − 4 = 5\\), and ignored the \\(5\\) already there, but \\(4 + 5 + 5 = 14\\) is not a multiple of \\(9\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-DIVTEST:d19-B",
        "description": "Chose the missing digit is \\(0\\)",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(9\\) alone: \\(4 + 0 + 5 = 9\\) passes, but the test for \\(11\\) gives \\(4 − 0 + 5 = 9\\), which is not \\(0\\) or a multiple of \\(11\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-DIVRULE:d19-C",
        "description": "Chose the missing digit is \\(1\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Wrote the test for \\(11\\) as \\(4 + 1 − 5 = 0\\) with the signs in the wrong places, but the signs alternate, and \\(4 − 1 + 5 = 8\\) is not a multiple of \\(11\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "tier": "H",
    "question": "Which is larger, \\(2 × (−3)^{2} − 20\\) or \\(−2 × 3^{2} + 20\\), and by how much?",
    "options": [
      {
        "text": "\\(2 × (−3)^{2} − 20\\), by \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(2 × (−3)^{2} − 20\\), by \\(36\\). Treated \\(−18 + 20\\) as \\(−(18 + 20) = −38\\) for the second expression, so the first value \\(−2\\) looked larger by \\(−2 − (−38) = 36\\). In fact \\(−18 + 20 = 2\\).",
        "misconceptionId": "G7-COMPARE:d20-A"
      },
      {
        "text": "\\(−2 × 3^{2} + 20\\), by \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × (−3)^{2} − 20 = 18 − 20 = −2\\) and \\(−2 × 3^{2} + 20 = −18 + 20 = 2\\), so the second is larger by \\(2 − (−2) = 4\\)."
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Took \\(18 − 20\\) as \\(20 − 18 = 2\\), so both expressions seemed to be \\(2\\). The first is \\(2 × 9 − 20 = 18 − 20 = −2\\).",
        "misconceptionId": "G7-ORDER:d20-C"
      },
      {
        "text": "\\(−2 × 3^{2} + 20\\), by \\(40\\)",
        "correct": false,
        "feedback": "Chose \\(−2 × 3^{2} + 20\\), by \\(40\\). Read \\((−3)^{2}\\) as \\(−9\\), so \\(2 × (−9) − 20 = −18 − 20 = −38\\), and \\(2 − (−38) = 40\\). Squaring \\(−3\\) gives \\((−3) × (−3) = 9\\).",
        "misconceptionId": "G7-OTHER:d20-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers squares of negatives or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d20-A",
        "description": "Chose \\(2 × (−3)^{2} − 20\\), by \\(36\\)",
        "rootCause": "Values Not Actually Compared — Treated \\(−18 + 20\\) as \\(−(18 + 20) = −38\\) for the second expression, so the first value \\(−2\\) looked larger by \\(−2 − (−38) = 36\\).",
        "remediation": "In fact \\(−18 + 20 = 2\\)."
      },
      {
        "misconceptionId": "G7-ORDER:d20-C",
        "description": "Chose They are equal",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took \\(18 − 20\\) as \\(20 − 18 = 2\\), so both expressions seemed to be \\(2\\).",
        "remediation": "The first is \\(2 × 9 − 20 = 18 − 20 = −2\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d20-D",
        "description": "Chose \\(−2 × 3^{2} + 20\\), by \\(40\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Read \\((−3)^{2}\\) as \\(−9\\), so \\(2 × (−9) − 20 = −18 − 20 = −38\\), and \\(2 − (−38) = 40\\).",
        "remediation": "Squaring \\(−3\\) gives \\((−3) × (−3) = 9\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these numbers, cubed, gives a square number?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Multiplied \\(3 × 3 = 9\\) and stopped after two factors, and \\(9\\) is a square; but \\(3^{3} = 27\\) lies between \\(5^{2} = 25\\) and \\(6^{2} = 36\\).",
        "misconceptionId": "G7-ROOT:r1-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Squared \\(6\\) instead of cubing it, and \\(6^{2} = 36\\) is a square; but \\(6^{3} = 216\\) lies between \\(14^{2} = 196\\) and \\(15^{2} = 225\\).",
        "misconceptionId": "G7-ROOT:r1-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(9^{3} = 9 × 9 × 9 = 729\\) and \\(27 × 27 = 729\\), so \\(729\\) is a square."
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). Cubed \\(9\\) to get \\(729\\) and dropped the minus sign; but \\((−9)^{3} = −729\\) is negative, and no square number is negative.",
        "misconceptionId": "G7-SIGNRULE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising a number that is both a square and a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r1-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(3 × 3 = 9\\) and stopped after two factors, and \\(9\\) is a square; but \\(3^{3} = 27\\) lies between \\(5^{2} = 25\\) and \\(6^{2} = 36\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:r1-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(6\\) instead of cubing it, and \\(6^{2} = 36\\) is a square; but \\(6^{3} = 216\\) lies between \\(14^{2} = 196\\) and \\(15^{2} = 225\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-SIGNRULE:r1-D",
        "description": "Chose \\(−9\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Cubed \\(9\\) to get \\(729\\) and dropped the minus sign; but \\((−9)^{3} = −729\\) is negative, and no square number is negative.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many odd numbers from \\(100\\) to \\(200\\) have exactly six factors?",
    "options": [
      {
        "text": "\\(4\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) numbers. Looked only for \\(3^{2}\\) or \\(5^{2}\\) as the squared prime and missed \\(147 = 3 × 7^{2}\\), which has the six factors \\(1\\), \\(3\\), \\(7\\), \\(21\\), \\(49\\) and \\(147\\).",
        "misconceptionId": "G7-PRIME:r2-A"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Counted every odd number with three prime factors, repeats included, such as \\(105 = 3 × 5 × 7\\), but \\(105\\) has eight factors.",
        "misconceptionId": "G7-SIGNRULE:r2-B"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Added \\(135 = 3^{3} × 5\\) because it has a repeated \\(3\\), but \\(135\\) has the eight factors \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(27\\), \\(45\\) and \\(135\\).",
        "misconceptionId": "G7-FACTORS:r2-C"
      },
      {
        "text": "\\(5\\) numbers",
        "correct": true,
        "feedback": "Correct. Six factors means a prime squared times another prime: \\(117\\), \\(147\\), \\(153\\), \\(171\\) and \\(175\\), such as \\(117 = 3^{2} × 13\\), which is \\(5\\) numbers."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding every number with a stated count of factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:r2-A",
        "description": "Chose \\(4\\) numbers",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Looked only for \\(3^{2}\\) or \\(5^{2}\\) as the squared prime and missed \\(147 = 3 × 7^{2}\\), which has the six factors \\(1\\), \\(3\\), \\(7\\), \\(21\\), \\(49\\) and \\(147\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-SIGNRULE:r2-B",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted every odd number with three prime factors, repeats included, such as \\(105 = 3 × 5 × 7\\), but \\(105\\) has eight factors.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-FACTORS:r2-C",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Added \\(135 = 3^{3} × 5\\) because it has a repeated \\(3\\), but \\(135\\) has the eight factors \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(27\\), \\(45\\) and \\(135\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which digit completes \\(96\\)☐ so that \\(8\\) and \\(11\\) both divide it?",
    "options": [
      {
        "text": "the missing digit is \\(8\\)",
        "correct": true,
        "feedback": "Correct. For \\(11\\), the alternating sum is \\(9 − 6\\) plus the hidden digit, so \\(3\\) plus the digit, which must be \\(11\\), giving \\(8\\). Then \\(968 = 8 × 121\\) passes the test for \\(8\\) \\((968 = 11 × 88)\\)."
      },
      {
        "text": "the missing digit is \\(7\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(7\\). Made the digit sum a multiple of \\(11\\): \\(9 + 6 + 7 = 22\\), but the test for \\(11\\) alternates the signs, and \\(9 − 6 + 7 = 10\\) is not a multiple of \\(11\\) (\\(967\\) is also odd).",
        "misconceptionId": "G7-DIVRULE:r3-B"
      },
      {
        "text": "the missing digit is \\(4\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(4\\). Took the last two digits for the test for \\(8\\), as for \\(4\\): \\(64 = 8 × 8\\) passes, but \\(8\\) needs three digits, and \\(964 = 8 × 120 + 4\\) leaves a remainder of \\(4\\).",
        "misconceptionId": "G7-DIVRULE:r3-C"
      },
      {
        "text": "the missing digit is \\(0\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(0\\). Stopped once \\(960 = 8 × 120\\) passed the test for \\(8\\), but \\(11\\) does not divide \\(960\\), because the alternating sum \\(9 − 6 + 0 = 3\\) is not a multiple of \\(11\\).",
        "misconceptionId": "G7-DIVRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a hidden digit from two divisibility tests.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVRULE:r3-B",
        "description": "Chose the missing digit is \\(7\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Made the digit sum a multiple of \\(11\\): \\(9 + 6 + 7 = 22\\), but the test for \\(11\\) alternates the signs, and \\(9 − 6 + 7 = 10\\) is not a multiple of \\(11\\) (\\(967\\) is also odd).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:r3-C",
        "description": "Chose the missing digit is \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last two digits for the test for \\(8\\), as for \\(4\\): \\(64 = 8 × 8\\) passes, but \\(8\\) needs three digits, and \\(964 = 8 × 120 + 4\\) leaves a remainder of \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:r3-D",
        "description": "Chose the missing digit is \\(0\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Stopped once \\(960 = 8 × 120\\) passed the test for \\(8\\), but \\(11\\) does not divide \\(960\\), because the alternating sum \\(9 − 6 + 0 = 3\\) is not a multiple of \\(11\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "What is the greatest number that divides both \\(90\\) and \\(110\\)?",
    "options": [
      {
        "text": "HCF = \\(990\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(990\\). Found the LCM instead: \\(90 × 11 = 990\\) and \\(110 × 9 = 990\\), but a common factor cannot be bigger than \\(90\\).",
        "misconceptionId": "G7-HCFLCM:r4-A"
      },
      {
        "text": "HCF = \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(90 = 2 × 3^{2} × 5\\) and \\(110 = 2 × 5 × 11\\). The shared primes \\(2\\) and \\(5\\), each at the lowest power, give \\(2 × 5 = 10\\)."
      },
      {
        "text": "HCF = \\(5\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(5\\). Took the largest common prime, \\(5\\), but \\(10\\) also divides both numbers (\\(90 = 10 × 9\\) and \\(110 = 10 × 11\\)) and is larger.",
        "misconceptionId": "G7-PRIME:r4-C"
      },
      {
        "text": "HCF = \\(20\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(20\\). Subtracted the numbers: \\(110 − 90 = 20\\), but \\(20\\) does not divide \\(90\\) (\\(20 × 4 = 80\\), \\(20 × 5 = 100\\)).",
        "misconceptionId": "G7-HCFLCM:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the HCF of two larger numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r4-A",
        "description": "Chose HCF = \\(990\\)",
        "rootCause": "HCF and LCM Confused — Found the LCM instead: \\(90 × 11 = 990\\) and \\(110 × 9 = 990\\), but a common factor cannot be bigger than \\(90\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-PRIME:r4-C",
        "description": "Chose HCF = \\(5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took the largest common prime, \\(5\\), but \\(10\\) also divides both numbers (\\(90 = 10 × 9\\) and \\(110 = 10 × 11\\)) and is larger.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-HCFLCM:r4-D",
        "description": "Chose HCF = \\(20\\)",
        "rootCause": "HCF and LCM Confused — Subtracted the numbers: \\(110 − 90 = 20\\), but \\(20\\) does not divide \\(90\\) (\\(20 × 4 = 80\\), \\(20 × 5 = 100\\)).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Find the value of \\(9 − 6 × (\\sqrt[3]{64} + 7)\\).",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Subtracted first, \\(9 − 6 = 3\\), and then multiplied \\(3 × 11 = 33\\), working left to right. The multiplication comes first: \\(6 × 11 = 66\\), then \\(9 − 66 = −57\\).",
        "misconceptionId": "G7-OPORDER:r5-A"
      },
      {
        "text": "\\(−81\\)",
        "correct": false,
        "feedback": "Chose \\(−81\\). Read \\(\\sqrt[3]{64}\\) as the square root \\(8\\), so \\(8 + 7 = 15\\) and \\(6 × 15 = 90\\), giving \\(9 − 90 = −81\\). The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\).",
        "misconceptionId": "G7-ROOT:r5-B"
      },
      {
        "text": "\\(−225\\)",
        "correct": false,
        "feedback": "Chose \\(−225\\). Halved \\(64\\) to get \\(32\\) for \\(\\sqrt[3]{64}\\), so \\(32 + 7 = 39\\) and \\(6 × 39 = 234\\), giving \\(9 − 234 = −225\\). The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\).",
        "misconceptionId": "G7-ROOT:r5-C"
      },
      {
        "text": "\\(−57\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt[3]{64} = 4\\), then \\(4 + 7 = 11\\), then \\(6 × 11 = 66\\), and last \\(9 − 66 = −57\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating an expression with a bracket, a root and a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:r5-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted first, \\(9 − 6 = 3\\), and then multiplied \\(3 × 11 = 33\\), working left to right.",
        "remediation": "The multiplication comes first: \\(6 × 11 = 66\\), then \\(9 − 66 = −57\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r5-B",
        "description": "Chose \\(−81\\)",
        "rootCause": "Square and Cube Roots Confused — Read \\(\\sqrt[3]{64}\\) as the square root \\(8\\), so \\(8 + 7 = 15\\) and \\(6 × 15 = 90\\), giving \\(9 − 90 = −81\\).",
        "remediation": "The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r5-C",
        "description": "Chose \\(−225\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(64\\) to get \\(32\\) for \\(\\sqrt[3]{64}\\), so \\(32 + 7 = 39\\) and \\(6 × 39 = 234\\), giving \\(9 − 234 = −225\\).",
        "remediation": "The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Finding the LCM of \\(20\\) and \\(30\\). Which step is first wrong? Step 1: \\(20 = 2^{2} × 5\\) and \\(30 = 2 × 3 × 5\\). Step 2: take the higher index of each prime, \\(2^{2}\\), \\(3\\) and \\(5^{2}\\). Step 3: \\(2^{2} × 3 × 5^{2} = 4 × 3 × 25 = 300\\). Step 4: the LCM is \\(300\\).",
    "options": [
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that \\(300 = 20 × 15\\) and \\(300 = 30 × 10\\) are multiples of both numbers and called \\(300\\) the LCM, but the LCM is the least common multiple, \\(60\\).",
        "misconceptionId": "G7-HCFLCM:r6-A"
      },
      {
        "text": "Step 2: choosing the indices",
        "correct": true,
        "feedback": "Correct. \\(5\\) appears once in \\(20\\) and once in \\(30\\), so its highest index is \\(5\\), not \\(5^{2}\\); the indices were added. Step 2 should give \\(2^{2}\\), \\(3\\) and \\(5\\), so the LCM is \\(2^{2} × 3 × 5 = 60\\)."
      },
      {
        "text": "Step 1: the factorisations",
        "correct": false,
        "feedback": "Chose Step 1: the factorisations. Expected a factor tree such as \\(20 = 4 × 5\\) with the \\(4\\) left unsplit, but \\(20 = 2^{2} × 5\\) and \\(30 = 2 × 3 × 5\\) are both correct prime factorisations.",
        "misconceptionId": "G7-PRIME:r6-C"
      },
      {
        "text": "Step 3: working out the product",
        "correct": false,
        "feedback": "Chose Step 3: working out the product. Added at the last stage, \\(4 × 3 = 12\\) and \\(12 + 25 = 37\\), so \\(37\\) looked unlike \\(300\\), but \\(12 × 25 = 300\\) is the right product of the factors written.",
        "misconceptionId": "G7-FACTORS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an LCM from prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r6-A",
        "description": "Chose No step is wrong",
        "rootCause": "HCF and LCM Confused — Checked that \\(300 = 20 × 15\\) and \\(300 = 30 × 10\\) are multiples of both numbers and called \\(300\\) the LCM, but the LCM is the least common multiple, \\(60\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-PRIME:r6-C",
        "description": "Chose Step 1: the factorisations",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Expected a factor tree such as \\(20 = 4 × 5\\) with the \\(4\\) left unsplit, but \\(20 = 2^{2} × 5\\) and \\(30 = 2 × 3 × 5\\) are both correct prime factorisations.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-FACTORS:r6-D",
        "description": "Chose Step 3: working out the product",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Added at the last stage, \\(4 × 3 = 12\\) and \\(12 + 25 = 37\\), so \\(37\\) looked unlike \\(300\\), but \\(12 × 25 = 300\\) is the right product of the factors written.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Write \\(720\\) as a product of prime powers.",
    "options": [
      {
        "text": "\\(2^{4} × 3^{2} × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(720 = 2 × 360 = 2 × 2 × 180 = 2 × 2 × 2 × 90 = 2 × 2 × 2 × 2 × 45 = 2 × 2 × 2 × 2 × 3 × 15 = 2 × 2 × 2 × 2 × 3 × 3 × 5\\), so \\(2^{4} × 3^{2} × 5\\)."
      },
      {
        "text": "\\(4^{2} × 3^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(4^{2} × 3^{2} × 5\\). Grouped the four 2s as \\(4^{2}\\), which does give \\(16 × 9 × 5 = 720\\), but \\(4\\) is not prime, so the 2s must stay as \\(2^{4}\\).",
        "misconceptionId": "G7-PRIME:r7-B"
      },
      {
        "text": "\\(2^{2} × 3^{4} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{4} × 5\\). Swapped the indices of \\(2\\) and \\(3\\), but \\(2^{2} × 3^{4} × 5 = 1620\\) and not \\(720\\).",
        "misconceptionId": "G7-INDEX:r7-C"
      },
      {
        "text": "\\(2^{4} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} × 3^{2}\\). Left out the last prime, \\(5\\), when the division ended at \\(5\\), but \\(2^{4} × 3^{2} = 144\\), and \\(720 = 144 × 5\\).",
        "misconceptionId": "G7-PRIME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a number as a product of prime powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:r7-B",
        "description": "Chose \\(4^{2} × 3^{2} × 5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Grouped the four 2s as \\(4^{2}\\), which does give \\(16 × 9 × 5 = 720\\), but \\(4\\) is not prime, so the 2s must stay as \\(2^{4}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-INDEX:r7-C",
        "description": "Chose \\(2^{2} × 3^{4} × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the indices of \\(2\\) and \\(3\\), but \\(2^{2} × 3^{4} × 5 = 1620\\) and not \\(720\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-PRIME:r7-D",
        "description": "Chose \\(2^{4} × 3^{2}\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Left out the last prime, \\(5\\), when the division ended at \\(5\\), but \\(2^{4} × 3^{2} = 144\\), and \\(720 = 144 × 5\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which step is first wrong? \\(6 − 2 × (4 − 9)\\). Step 1: \\(4 − 9 = −5\\). Step 2: \\(2 × 5 = 10\\). Step 3: \\(6 − 10 = −4\\).",
    "options": [
      {
        "text": "Step 1: \\(4 − 9 = −5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4 − 9 = −5\\). Took \\(4 − 9\\) as \\(9 − 4 = 5\\), reversing the subtraction. Taking \\(9\\) from \\(4\\) gives a negative, so \\(4 − 9 = −5\\) is right.",
        "misconceptionId": "G7-STEP:r8-A"
      },
      {
        "text": "Step 3: \\(6 − 10 = −4\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(6 − 10 = −4\\). Picked the last line because the final answer is wrong, yet \\(6 − 10 = −4\\) is correct for the \\(10\\) it was given. The slip is earlier, in Step 2.",
        "misconceptionId": "G7-STEP:r8-B"
      },
      {
        "text": "Step 2: \\(2 × 5 = 10\\)",
        "correct": true,
        "feedback": "Correct. Step 1 gave \\(−5\\), so Step 2 must be \\(2 × (−5) = −10\\), but Step 2 used \\(2 × 5 = 10\\). The right value is \\(6 − (−10) = 6 + 10 = 16\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked each line as plain arithmetic: \\(4 − 9 = −5\\), \\(2 × 5 = 10\\) and \\(6 − 10 = −4\\) are all true, but Step 2 dropped the minus sign of \\(−5\\).",
        "misconceptionId": "G7-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a signed calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r8-A",
        "description": "Chose Step 1: \\(4 − 9 = −5\\)",
        "rootCause": "Error Location Misidentified — Took \\(4 − 9\\) as \\(9 − 4 = 5\\), reversing the subtraction.",
        "remediation": "Taking \\(9\\) from \\(4\\) gives a negative, so \\(4 − 9 = −5\\) is right."
      },
      {
        "misconceptionId": "G7-STEP:r8-B",
        "description": "Chose Step 3: \\(6 − 10 = −4\\)",
        "rootCause": "Error Location Misidentified — Picked the last line because the final answer is wrong, yet \\(6 − 10 = −4\\) is correct for the \\(10\\) it was given.",
        "remediation": "The slip is earlier, in Step 2."
      },
      {
        "misconceptionId": "G7-STEP:r8-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked each line as plain arithmetic: \\(4 − 9 = −5\\), \\(2 × 5 = 10\\) and \\(6 − 10 = −4\\) are all true, but Step 2 dropped the minus sign of \\(−5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Which step is first wrong when finding \\(−45 + 28 − (−12) + (−30)\\)? Step 1: \\(−45 + 28 = −17\\). Step 2: \\(−17 − (−12) = −5\\). Step 3: \\(−5 + (−30) = 35\\).",
    "options": [
      {
        "text": "Step 1: \\(−45 + 28 = −17\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(−45 + 28 = −17\\). Picked the first line because it mixes a minus number with a plus one, yet \\(45 − 28 = 17\\) with the minus kept is right.",
        "misconceptionId": "G7-SIGN:r9-A"
      },
      {
        "text": "Step 3: \\(−5 + (−30) = 35\\)",
        "correct": true,
        "feedback": "Correct. \\(−5 + (−30) = −35\\), since two minus numbers add to a minus number, so Step 3 is first wrong; Steps \\(1\\) and \\(2\\) are right."
      },
      {
        "text": "Step 2: \\(−17 − (−12) = −5\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(−17 − (−12) = −5\\). Picked the line with the double minus as the likely trouble, but taking away \\(−12\\) adds \\(12\\), and \\(−17 + 12 = −5\\) is right.",
        "misconceptionId": "G7-SIGN:r9-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Added \\(5 + 30 = 35\\) and accepted the final line, not noticing that both numbers are minus so their sum must be a minus number.",
        "misconceptionId": "G7-SIGN:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a signed sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r9-A",
        "description": "Chose Step 1: \\(−45 + 28 = −17\\)",
        "rootCause": "Sign Error (Negative Numbers) — Picked the first line because it mixes a minus number with a plus one, yet \\(45 − 28 = 17\\) with the minus kept is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r9-C",
        "description": "Chose Step 2: \\(−17 − (−12) = −5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Picked the line with the double minus as the likely trouble, but taking away \\(−12\\) adds \\(12\\), and \\(−17 + 12 = −5\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r9-D",
        "description": "Chose No step is wrong",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(5 + 30 = 35\\) and accepted the final line, not noticing that both numbers are minus so their sum must be a minus number.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Three of these equal \\(2^{2}\\); which one does not?",
    "options": [
      {
        "text": "\\(2^{6} ÷ 2^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{6} ÷ 2^{4}\\). Divided the bases, \\(2 ÷ 2 = 1\\), so the quotient looked like \\(1^{2}\\), which is not \\(2^{2}\\); the base stays \\(2\\) and the indices subtract, \\(6 − 4 = 2\\), so it is equal to \\(2^{2}\\).",
        "misconceptionId": "G7-INDEX:r10-A"
      },
      {
        "text": "\\(2^{2} × 2^{0}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 2^{0}\\). Took \\(2^{0}\\) as \\(0\\), so the product looked like \\(0\\) and not \\(2^{2}\\); \\(2^{0} = 1\\), so the product is \\(2^{2} × 1 = 2^{2}\\).",
        "misconceptionId": "G7-OTHER:r10-B"
      },
      {
        "text": "\\(2^{8} ÷ 2^{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{8} ÷ 2^{4}\\) has index \\(8 − 4 = 4\\), so it equals \\(2^{4}\\), not \\(2^{2}\\); the other three options each have index \\(2\\)."
      },
      {
        "text": "\\(2^{4} ÷ 2^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} ÷ 2^{2}\\). Added the indices, \\(4 + 2 = 6\\), and judged the quotient different from \\(2^{2}\\); subtracting gives \\(4 − 2 = 2\\), so it is equal to \\(2^{2}\\).",
        "misconceptionId": "G7-INDEX:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging equal powers with the index laws.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r10-A",
        "description": "Chose \\(2^{6} ÷ 2^{4}\\)",
        "rootCause": "Power Worked as Base Times Index — Divided the bases, \\(2 ÷ 2 = 1\\), so the quotient looked like \\(1^{2}\\), which is not \\(2^{2}\\); the base stays \\(2\\) and the indices subtract, \\(6 − 4 = 2\\), so it is equal to \\(2^{2}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-OTHER:r10-B",
        "description": "Chose \\(2^{2} × 2^{0}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(2^{0}\\) as \\(0\\), so the product looked like \\(0\\) and not \\(2^{2}\\); \\(2^{0} = 1\\), so the product is \\(2^{2} × 1 = 2^{2}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INDEX:r10-D",
        "description": "Chose \\(2^{4} ÷ 2^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the indices, \\(4 + 2 = 6\\), and judged the quotient different from \\(2^{2}\\); subtracting gives \\(4 − 2 = 2\\), so it is equal to \\(2^{2}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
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
  title: "Integers, Powers and Roots — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every integers, powers and roots cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
