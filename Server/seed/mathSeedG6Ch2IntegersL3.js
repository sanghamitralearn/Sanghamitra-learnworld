// Integers — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-integers-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch2IntegersL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-2-integers";
const CHAPTER_NAME = "Integers";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Where negative numbers come from",
  "C2": "Integers on the number line",
  "C3": "Comparing and ordering integers",
  "C4": "Adding and subtracting integers",
  "C5": "Multiplying and dividing integers",
  "C6": "Mixed and multi-step integer problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Which amount of money is written with a minus sign?",
    "options": [
      {
        "text": "₹\\(40\\) saved in a box",
        "correct": false,
        "feedback": "Chose ₹\\(40\\) saved in a box. Took any amount of money to need a minus sign, as if saving and owing were the same. Money held is above zero; only a debt is below zero.",
        "misconceptionId": "G6-SIGNRULE:w1-A"
      },
      {
        "text": "₹\\(0\\) left in a purse",
        "correct": false,
        "feedback": "Chose ₹\\(0\\) left in a purse. Treated zero as negative, but ₹\\(0\\) is neither positive nor negative. A purse with ₹\\(0\\) has no debt.",
        "misconceptionId": "G6-NEGATIVE:w1-B"
      },
      {
        "text": "a debt of ₹\\(40\\)",
        "correct": true,
        "feedback": "Correct. A debt is below zero, so a debt of ₹\\(40\\) is written \\(−\\)₹\\(40\\)."
      },
      {
        "text": "₹\\(40\\) earned today",
        "correct": false,
        "feedback": "Chose ₹\\(40\\) earned today. Took money earned to be money lost, so below zero. Money earned is above zero; only owing money has a minus sign.",
        "misconceptionId": "G6-ACROSS:w1-D"
      }
    ],
    "retryHint": "Ask of each amount: is it money owed, or money held?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w1-A",
        "description": "Chose ₹\\(40\\) saved in a box",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took any amount of money to need a minus sign, as if saving and owing were the same.",
        "remediation": "Money held is above zero; only a debt is below zero."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w1-B",
        "description": "Chose ₹\\(0\\) left in a purse",
        "rootCause": "Negative Number Error (Temperature) — Treated zero as negative, but ₹\\(0\\) is neither positive nor negative.",
        "remediation": "A purse with ₹\\(0\\) has no debt."
      },
      {
        "misconceptionId": "G6-ACROSS:w1-D",
        "description": "Chose ₹\\(40\\) earned today",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took money earned to be money lost, so below zero.",
        "remediation": "Money earned is above zero; only owing money has a minus sign."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A fridge reads \\(3\\) °C. A cooling of \\((−5)\\) degrees is undone. New reading?",
    "options": [
      {
        "text": "\\(2\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(2\\) degrees above zero. Took \\(3\\) from \\(5\\), the smaller from the larger: \\(5 − 3 = 2\\). Subtracting \\((−5)\\) from \\(3\\) adds \\(5\\): \\(3 − (−5) = 8\\).",
        "misconceptionId": "G6-COMPARE:w2-A"
      },
      {
        "text": "\\(2\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(2\\) degrees below zero. Subtracted \\(5\\) from \\(3\\), reading the two minus signs as one: \\(3 − 5 = −2\\). Undoing \\((−5)\\) subtracts a negative: \\(3 − (−5) = 8\\).",
        "misconceptionId": "G6-SIGNRULE:w2-B"
      },
      {
        "text": "\\(8\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(8\\) degrees below zero. Added \\(3\\) and \\(5\\) and kept the minus from the cooling: \\(3 + 5 = 8\\), so \\(−8\\). Undoing a cooling warms the reading: \\(3 − (−5) = 8\\).",
        "misconceptionId": "G6-SIGN:w2-C"
      },
      {
        "text": "\\(8\\) degrees above zero",
        "correct": true,
        "feedback": "Correct. Undoing a \\((−5)\\) change means subtracting \\((−5)\\), which adds \\(5\\): \\(3 − (−5) = 8\\)."
      }
    ],
    "retryHint": "Cancelling a change takes it off the reading; try it on a number line starting at \\(3\\).",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w2-A",
        "description": "Chose \\(2\\) degrees above zero",
        "rootCause": "Values Not Actually Compared — Took \\(3\\) from \\(5\\), the smaller from the larger: \\(5 − 3 = 2\\).",
        "remediation": "Subtracting \\((−5)\\) from \\(3\\) adds \\(5\\): \\(3 − (−5) = 8\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w2-B",
        "description": "Chose \\(2\\) degrees below zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Subtracted \\(5\\) from \\(3\\), reading the two minus signs as one: \\(3 − 5 = −2\\).",
        "remediation": "Undoing \\((−5)\\) subtracts a negative: \\(3 − (−5) = 8\\)."
      },
      {
        "misconceptionId": "G6-SIGN:w2-C",
        "description": "Chose \\(8\\) degrees below zero",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(3\\) and \\(5\\) and kept the minus from the cooling: \\(3 + 5 = 8\\), so \\(−8\\).",
        "remediation": "Undoing a cooling warms the reading: \\(3 − (−5) = 8\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "A thermometer falls \\(5\\) marks of \\(4\\) °C from \\(0\\) °C. What does it read?",
    "options": [
      {
        "text": "\\(−20\\) °C",
        "correct": true,
        "feedback": "Correct. Five marks of \\(4\\) °C make a fall of \\(5 × 4 = 20\\) °C, so the reading is \\(−20\\) °C."
      },
      {
        "text": "\\(20\\) °C",
        "correct": false,
        "feedback": "Chose \\(20\\) °C. Dropped the sign of the fall, \\(5 × 4 = 20\\), but a thermometer that falls from \\(0\\) °C reads below zero.",
        "misconceptionId": "G6-ACROSS:w3-B"
      },
      {
        "text": "\\(−16\\) °C",
        "correct": false,
        "feedback": "Chose \\(−16\\) °C. Counted the \\(0\\) °C mark as the first mark, so only four marks of \\(4\\) were taken, \\(4 × 4 = 16\\), but all five marks count: \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-ORIGIN:w3-C"
      },
      {
        "text": "\\(−5\\) °C",
        "correct": false,
        "feedback": "Chose \\(−5\\) °C. Counted the marks and forgot their size, so five marks became \\(−5\\) °C, but each mark is \\(4\\) °C and \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-NUMLINE:w3-D"
      }
    ],
    "retryHint": "Find the total fall first, then say whether the reading ends above or below \\(0\\) °C.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:w3-B",
        "description": "Chose \\(20\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the sign of the fall, \\(5 × 4 = 20\\), but a thermometer that falls from \\(0\\) °C reads below zero.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-ORIGIN:w3-C",
        "description": "Chose \\(−16\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the \\(0\\) °C mark as the first mark, so only four marks of \\(4\\) were taken, \\(4 × 4 = 16\\), but all five marks count: \\(5 × 4 = 20\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-NUMLINE:w3-D",
        "description": "Chose \\(−5\\) °C",
        "rootCause": "Number Line Reading Error — Counted the marks and forgot their size, so five marks became \\(−5\\) °C, but each mark is \\(4\\) °C and \\(5 × 4 = 20\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Each wrong answer scores \\(−9\\) points. Change after \\(5\\) wrong answers?",
    "options": [
      {
        "text": "\\(−14\\) points",
        "correct": false,
        "feedback": "Chose \\(−14\\) points. Added the numbers, \\((−9) + (−5) = −14\\), instead of multiplying. \\(5 × (−9) = −45\\).",
        "misconceptionId": "G6-OPSWAP:w4-A"
      },
      {
        "text": "\\(−45\\) points",
        "correct": true,
        "feedback": "Correct. Five wrong answers of \\(−9\\) each give \\(5 × (−9) = −45\\)."
      },
      {
        "text": "\\(45\\) points",
        "correct": false,
        "feedback": "Chose \\(45\\) points. Dropped the minus sign, so a loss became a gain. Each wrong answer is \\(−9\\), and \\(5 × (−9) = −45\\).",
        "misconceptionId": "G6-SIGNRULE:w4-C"
      },
      {
        "text": "\\(−54\\) points",
        "correct": false,
        "feedback": "Chose \\(−54\\) points. Used \\(9 × 6 = 54\\) in place of \\(9 × 5 = 45\\). The correct product is \\(5 × (−9) = −45\\).",
        "misconceptionId": "G6-TABLES:w4-D"
      }
    ],
    "retryHint": "Write \\(−9\\) once for each wrong answer, or multiply \\(9\\) by \\(5\\) first and then decide the sign from the story.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w4-A",
        "description": "Chose \\(−14\\) points",
        "rootCause": "Wrong Operation Substituted — Added the numbers, \\((−9) + (−5) = −14\\), instead of multiplying.",
        "remediation": "\\(5 × (−9) = −45\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w4-C",
        "description": "Chose \\(45\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so a loss became a gain.",
        "remediation": "Each wrong answer is \\(−9\\), and \\(5 × (−9) = −45\\)."
      },
      {
        "misconceptionId": "G6-TABLES:w4-D",
        "description": "Chose \\(−54\\) points",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(9 × 6 = 54\\) in place of \\(9 × 5 = 45\\).",
        "remediation": "The correct product is \\(5 × (−9) = −45\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Who is nearest the surface: Gita \\(−14\\) m; Hari \\(−3\\) m; Ila \\(−9\\) m?",
    "options": [
      {
        "text": "Gita",
        "correct": false,
        "feedback": "Chose Gita. Took \\(14\\) as the largest number and called \\(−14\\) the greatest position, ignoring the minus sign. The number \\(−14\\) lies furthest left, so Gita is the deepest.",
        "misconceptionId": "G6-SIGNRULE:w5-A"
      },
      {
        "text": "Ila",
        "correct": false,
        "feedback": "Chose Ila. Took \\(9\\), the largest single digit, as the greatest. Digits alone do not decide: \\(−9\\) lies to the left of \\(−3\\), so Ila is deeper than Hari.",
        "misconceptionId": "G6-COMPARE:w5-B"
      },
      {
        "text": "Hari",
        "correct": true,
        "feedback": "Correct. Nearest the surface is furthest right on the line, and \\(−3\\) lies right of \\(−9\\) and \\(−14\\)."
      },
      {
        "text": "They are all level",
        "correct": false,
        "feedback": "Chose They are all level. Read the three minus signs as all meaning below the surface and saw no difference. The depths differ: \\(−3\\) lies to the right of \\(−9\\) and \\(−14\\).",
        "misconceptionId": "G6-SIGNRULE:w5-D"
      }
    ],
    "retryHint": "Mark each depth on a vertical line with the surface at \\(0\\) and see which mark is highest.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w5-A",
        "description": "Chose Gita",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\(14\\) as the largest number and called \\(−14\\) the greatest position, ignoring the minus sign.",
        "remediation": "The number \\(−14\\) lies furthest left, so Gita is the deepest."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-B",
        "description": "Chose Ila",
        "rootCause": "Values Not Actually Compared — Took \\(9\\), the largest single digit, as the greatest.",
        "remediation": "Digits alone do not decide: \\(−9\\) lies to the left of \\(−3\\), so Ila is deeper than Hari."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w5-D",
        "description": "Chose They are all level",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the three minus signs as all meaning below the surface and saw no difference.",
        "remediation": "The depths differ: \\(−3\\) lies to the right of \\(−9\\) and \\(−14\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "A balance of ₹\\(9\\) loses ₹\\(4\\) each day for \\(3\\) days. Balance?",
    "options": [
      {
        "text": "an account in credit by ₹\\(3\\)",
        "correct": false,
        "feedback": "Chose an account in credit by ₹\\(3\\). Found the \\(12\\)-rupee loss and subtracted the start from it, \\(12 − 9 = 3\\), dropping the sign; the balance starts at \\(9\\) and loses \\(12\\), \\(9 − 12 = −3\\).",
        "misconceptionId": "G6-ACROSS:w6-A"
      },
      {
        "text": "an account in credit by ₹\\(21\\)",
        "correct": false,
        "feedback": "Chose an account in credit by ₹\\(21\\). Added the total loss to the start, \\(9 + 12 = 21\\), reading a loss as a gain; a loss takes money away, \\(9 − 12 = −3\\).",
        "misconceptionId": "G6-NEGATIVE:w6-B"
      },
      {
        "text": "an account in credit by ₹\\(2\\)",
        "correct": false,
        "feedback": "Chose an account in credit by ₹\\(2\\). Added the \\(4\\) and the \\(3\\) instead of multiplying, \\(4 + 3 = 7\\), then took that from \\(9\\), \\(9 − 7 = 2\\); the loss happens \\(3\\) times, \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-OPSWAP:w6-C"
      },
      {
        "text": "an account in debt by ₹\\(3\\)",
        "correct": true,
        "feedback": "Correct. The balance loses \\(3 × 4 = 12\\), then \\(9 − 12 = −3\\), so the account is in debt by ₹\\(3\\)."
      }
    ],
    "retryHint": "Work out the whole loss over all the days first, then compare it with the starting balance.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:w6-A",
        "description": "Chose an account in credit by ₹\\(3\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Found the \\(12\\)-rupee loss and subtracted the start from it, \\(12 − 9 = 3\\), dropping the sign; the balance starts at \\(9\\) and loses \\(12\\), \\(9 − 12 = −3\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w6-B",
        "description": "Chose an account in credit by ₹\\(21\\)",
        "rootCause": "Negative Number Error (Temperature) — Added the total loss to the start, \\(9 + 12 = 21\\), reading a loss as a gain; a loss takes money away, \\(9 − 12 = −3\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-C",
        "description": "Chose an account in credit by ₹\\(2\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) and the \\(3\\) instead of multiplying, \\(4 + 3 = 7\\), then took that from \\(9\\), \\(9 − 7 = 2\\); the loss happens \\(3\\) times, \\(3 × 4 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Warmest first: Leh \\(−9\\) °C; Dras \\(−17\\) °C; Kufri \\(−2\\) °C; Pune \\(4\\) °C.",
    "options": [
      {
        "text": "Pune; Kufri; Leh; Dras",
        "correct": true,
        "feedback": "Correct. The warmest is furthest right: \\(4 &gt; −2 &gt; −9 &gt; −17\\), so Pune; Kufri; Leh; Dras."
      },
      {
        "text": "Dras; Leh; Kufri; Pune",
        "correct": false,
        "feedback": "Chose Dras; Leh; Kufri; Pune. Listed the places from coldest to warmest, which is the wrong direction. Warmest first starts at \\(4\\) °C and ends at \\(−17\\) °C.",
        "misconceptionId": "G6-NEGATIVE:w7-B"
      },
      {
        "text": "Pune; Dras; Leh; Kufri",
        "correct": false,
        "feedback": "Chose Pune; Dras; Leh; Kufri. Put the positive first and then ordered the negatives by their digits, \\(17\\), \\(9\\), \\(2\\). The number \\(−2\\) lies to the right of \\(−9\\) and \\(−17\\), so Kufri comes second.",
        "misconceptionId": "G6-NEGATIVE:w7-C"
      },
      {
        "text": "Dras; Leh; Pune; Kufri",
        "correct": false,
        "feedback": "Chose Dras; Leh; Pune; Kufri. Ordered the places by size with the signs ignored, \\(17\\), \\(9\\), \\(4\\), \\(2\\). A minus sign puts a number to the left of \\(0\\), so Pune at \\(4\\) °C is the warmest.",
        "misconceptionId": "G6-SIGN:w7-D"
      }
    ],
    "retryHint": "Mark each temperature on a line and read the places from the right end towards the left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:w7-B",
        "description": "Chose Dras; Leh; Kufri; Pune",
        "rootCause": "Negative Number Error (Temperature) — Listed the places from coldest to warmest, which is the wrong direction.",
        "remediation": "Warmest first starts at \\(4\\) °C and ends at \\(−17\\) °C."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w7-C",
        "description": "Chose Pune; Dras; Leh; Kufri",
        "rootCause": "Negative Number Error (Temperature) — Put the positive first and then ordered the negatives by their digits, \\(17\\), \\(9\\), \\(2\\).",
        "remediation": "The number \\(−2\\) lies to the right of \\(−9\\) and \\(−17\\), so Kufri comes second."
      },
      {
        "misconceptionId": "G6-SIGN:w7-D",
        "description": "Chose Dras; Leh; Pune; Kufri",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the places by size with the signs ignored, \\(17\\), \\(9\\), \\(4\\), \\(2\\).",
        "remediation": "A minus sign puts a number to the left of \\(0\\), so Pune at \\(4\\) °C is the warmest."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Add \\(−9\\) to \\(4\\), then triple: \\(4 + (−9) = −5\\); \\((−5) × 3 = 15\\). First error?",
    "options": [
      {
        "text": "the addition",
        "correct": false,
        "feedback": "Chose the addition. Added the sizes, \\(4 + 9 = 13\\), and rejected \\(−5\\); adding \\(−9\\) moves \\(9\\) down from \\(4\\), so \\(4 + (−9) = −5\\).",
        "misconceptionId": "G6-OTHER:w8-A"
      },
      {
        "text": "the tripling",
        "correct": true,
        "feedback": "Correct. \\(4 + (−9) = −5\\) is right, but \\((−5) × 3 = −15\\), not \\(15\\), so the tripling is the first error."
      },
      {
        "text": "neither step",
        "correct": false,
        "feedback": "Chose neither step. Multiplied the sizes, \\(5 × 3 = 15\\), and dropped the sign, the same slip as the working, so found nothing wrong; a negative times a positive is negative, \\((−5) × 3 = −15\\).",
        "misconceptionId": "G6-ACROSS:w8-C"
      },
      {
        "text": "both steps",
        "correct": false,
        "feedback": "Chose both steps. Redid the product as \\((−5) × 3 = −15\\) and saw that \\(15\\) was wrong, then doubted the addition too; \\(4 + (−9) = −5\\) is right, so only the tripling is wrong.",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Work out each line yourself from the line before it and compare with what is written.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w8-A",
        "description": "Chose the addition",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the sizes, \\(4 + 9 = 13\\), and rejected \\(−5\\); adding \\(−9\\) moves \\(9\\) down from \\(4\\), so \\(4 + (−9) = −5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ACROSS:w8-C",
        "description": "Chose neither step",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Multiplied the sizes, \\(5 × 3 = 15\\), and dropped the sign, the same slip as the working, so found nothing wrong; a negative times a positive is negative, \\((−5) × 3 = −15\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose both steps",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Redid the product as \\((−5) × 3 = −15\\) and saw that \\(15\\) was wrong, then doubted the addition too; \\(4 + (−9) = −5\\) is right, so only the tripling is wrong.",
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
    "clusterName": "Where negative numbers come from",
    "question": "Bucket: \\(6\\) metres below the rim. Diver: \\(6\\) metres below sea level. Which is true?",
    "options": [
      {
        "text": "both are at the same place, since both are \\(−6\\)",
        "correct": false,
        "feedback": "Chose both are at the same place, since both are \\(−6\\). Matched the two numbers and ignored where each \\(0\\) sits. The bucket's \\(0\\) is the rim and the diver's \\(0\\) is sea level, so \\(−6\\) points to different places.",
        "misconceptionId": "G6-INCOMPLETE:d1-A"
      },
      {
        "text": "both are \\(−6\\), but from different zeros, so different places",
        "correct": true,
        "feedback": "Correct. The bucket is \\(−6\\) from the rim and the diver is \\(−6\\) from sea level. The zeros are different places, so the same number marks different places."
      },
      {
        "text": "neither is negative, since a depth is a length",
        "correct": false,
        "feedback": "Chose neither is negative, since a depth is a length. Read \\(6\\) metres as a plain length and ignored direction. Each place is below its own zero, so each is \\(−6\\).",
        "misconceptionId": "G6-INCOMPLETE:d1-C"
      },
      {
        "text": "only the diver is \\(−6\\), since the sea is lower than a well",
        "correct": false,
        "feedback": "Chose only the diver is \\(−6\\), since the sea is lower than a well. Compared the sizes of the two places and not the numbers. The bucket is also below its zero by \\(6\\), so it is also \\(−6\\), measured from the rim.",
        "misconceptionId": "G6-COMPARE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d1-A",
        "description": "Chose both are at the same place, since both are \\(−6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the two numbers and ignored where each \\(0\\) sits.",
        "remediation": "The bucket's \\(0\\) is the rim and the diver's \\(0\\) is sea level, so \\(−6\\) points to different places."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-C",
        "description": "Chose neither is negative, since a depth is a length",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(6\\) metres as a plain length and ignored direction.",
        "remediation": "Each place is below its own zero, so each is \\(−6\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d1-D",
        "description": "Chose only the diver is \\(−6\\), since the sea is lower than a well",
        "rootCause": "Values Not Actually Compared — Compared the sizes of the two places and not the numbers.",
        "remediation": "The bucket is also below its zero by \\(6\\), so it is also \\(−6\\), measured from the rim."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "After a \\((−9)\\) change, a score is \\(−2\\) points. What was the start?",
    "options": [
      {
        "text": "\\(7\\) points",
        "correct": true,
        "feedback": "Correct. Take the change off the finish: \\(−2 − (−9) = 7\\). Check: \\(7 + (−9) = −2\\)."
      },
      {
        "text": "\\(−11\\) points",
        "correct": false,
        "feedback": "Chose \\(−11\\) points. Added the \\((−9)\\) change to the finish instead of undoing it: \\(−2 + (−9) = −11\\). Undoing takes the change off: \\(−2 − (−9) = 7\\).",
        "misconceptionId": "G6-SUBNEG:d2-B"
      },
      {
        "text": "\\(11\\) points",
        "correct": false,
        "feedback": "Chose \\(11\\) points. Added \\(2\\) and \\(9\\) and dropped both minus signs: \\(2 + 9 = 11\\). The finish is \\(−2\\) and the change is \\((−9)\\): \\(−2 − (−9) = 7\\).",
        "misconceptionId": "G6-SIGNRULE:d2-C"
      },
      {
        "text": "\\(−7\\) points",
        "correct": false,
        "feedback": "Chose \\(−7\\) points. Dropped the minus on the finish and added the change: \\(2 + (−9) = −7\\). The finish is \\(−2\\), not \\(2\\): \\(−2 − (−9) = 7\\).",
        "misconceptionId": "G6-ACROSS:d2-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:d2-B",
        "description": "Chose \\(−11\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added the \\((−9)\\) change to the finish instead of undoing it: \\(−2 + (−9) = −11\\).",
        "remediation": "Undoing takes the change off: \\(−2 − (−9) = 7\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d2-C",
        "description": "Chose \\(11\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(2\\) and \\(9\\) and dropped both minus signs: \\(2 + 9 = 11\\).",
        "remediation": "The finish is \\(−2\\) and the change is \\((−9)\\): \\(−2 − (−9) = 7\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d2-D",
        "description": "Chose \\(−7\\) points",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus on the finish and added the change: \\(2 + (−9) = −7\\).",
        "remediation": "The finish is \\(−2\\), not \\(2\\): \\(−2 − (−9) = 7\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "\\(−9\\) and \\(6\\) are \\(3\\) steps apart. Which mark is \\(2\\) steps right of \\(6\\)?",
    "options": [
      {
        "text": "mark \\(8\\)",
        "correct": false,
        "feedback": "Chose mark \\(8\\). Subtracted the magnitudes, \\(9 − 6 = 3\\), so each step seemed \\(1\\), and \\(6 + 2 = 8\\), but from \\(−9\\) to \\(6\\) is a gap of \\(15\\), so each step is \\(5\\).",
        "misconceptionId": "G6-RULE:d3-A"
      },
      {
        "text": "mark \\(−4\\)",
        "correct": false,
        "feedback": "Chose mark \\(−4\\). Moved left instead of right, \\(6 − 10 = −4\\), but right of \\(6\\) is the positive direction.",
        "misconceptionId": "G6-NEGATIVE:d3-B"
      },
      {
        "text": "mark \\(12\\)",
        "correct": false,
        "feedback": "Chose mark \\(12\\). Took the step count \\(3\\) as the step size, \\(6 + 2 × 3 = 12\\), but the size is the gap \\(15\\) shared over \\(3\\) steps, which is \\(5\\).",
        "misconceptionId": "G6-MULTIPLES:d3-C"
      },
      {
        "text": "mark \\(16\\)",
        "correct": true,
        "feedback": "Correct. From \\(−9\\) to \\(6\\) is \\(15\\) over \\(3\\) steps, so each step is \\(5\\), and \\(6 + 2 × 5 = 16\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d3-A",
        "description": "Chose mark \\(8\\)",
        "rootCause": "Sequence Rule Misread — Subtracted the magnitudes, \\(9 − 6 = 3\\), so each step seemed \\(1\\), and \\(6 + 2 = 8\\), but from \\(−9\\) to \\(6\\) is a gap of \\(15\\), so each step is \\(5\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d3-B",
        "description": "Chose mark \\(−4\\)",
        "rootCause": "Negative Number Error (Temperature) — Moved left instead of right, \\(6 − 10 = −4\\), but right of \\(6\\) is the positive direction.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d3-C",
        "description": "Chose mark \\(12\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the step count \\(3\\) as the step size, \\(6 + 2 × 3 = 12\\), but the size is the gap \\(15\\) shared over \\(3\\) steps, which is \\(5\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which product is greater than \\(0\\)?",
    "options": [
      {
        "text": "\\((−3) × 2 × (−6) × (−1)\\)",
        "correct": false,
        "feedback": "Chose \\((−3) × 2 × (−6) × (−1)\\). Took the sign from the last two factors only, \\((−6) × (−1) = 6\\), and ignored the rest. Three negative factors leave the product negative: \\((−3) × 2 × (−6) × (−1) = −36\\).",
        "misconceptionId": "G6-SIGNRULE:d4-A"
      },
      {
        "text": "\\((−4) × (−2) × (−6) × 3\\)",
        "correct": false,
        "feedback": "Chose \\((−4) × (−2) × (−6) × 3\\). Took the sign from the first two factors only, \\((−4) × (−2) = 8\\), and ignored the rest. Three negative factors leave the product negative: \\((−4) × (−2) × (−6) × 3 = −144\\).",
        "misconceptionId": "G6-SIGNRULE:d4-B"
      },
      {
        "text": "\\((−2) × (−3) × (−5) × (−4)\\)",
        "correct": true,
        "feedback": "Correct. Four negative factors pair up into positives, so the product is positive: \\((−2) × (−3) × (−5) × (−4) = 120\\)."
      },
      {
        "text": "\\(0 × (−3) × (−5) × 4\\)",
        "correct": false,
        "feedback": "Chose \\(0 × (−3) × (−5) × 4\\). Treated \\(0\\) as positive, so two negatives looked like a positive product. Any product with a factor \\(0\\) is \\(0\\), which is neither positive nor negative: \\(0 × (−3) × (−5) × 4 = 0\\).",
        "misconceptionId": "G6-SIGNRULE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d4-A",
        "description": "Chose \\((−3) × 2 × (−6) × (−1)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the last two factors only, \\((−6) × (−1) = 6\\), and ignored the rest.",
        "remediation": "Three negative factors leave the product negative: \\((−3) × 2 × (−6) × (−1) = −36\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d4-B",
        "description": "Chose \\((−4) × (−2) × (−6) × 3\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first two factors only, \\((−4) × (−2) = 8\\), and ignored the rest.",
        "remediation": "Three negative factors leave the product negative: \\((−4) × (−2) × (−6) × 3 = −144\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d4-D",
        "description": "Chose \\(0 × (−3) × (−5) × 4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Treated \\(0\\) as positive, so two negatives looked like a positive product.",
        "remediation": "Any product with a factor \\(0\\) is \\(0\\), which is neither positive nor negative: \\(0 × (−3) × (−5) × 4 = 0\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "A learner listed coldest first: \\(−12\\); \\(3\\); \\(−5\\); \\(8\\). Which pair is swapped?",
    "options": [
      {
        "text": "\\(−12\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\) and \\(3\\). Compared \\(12\\) with \\(3\\) as plain numbers and judged the larger should come later, so \\(−12\\) looked misplaced at the start. The number \\(−12\\) is the least, so it correctly comes first.",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(−12\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\) and \\(8\\). Read coldest first as greatest first, so judged the two ends to be the wrong way round. Coldest first starts at the least number, \\(−12\\), and ends at \\(8\\).",
        "misconceptionId": "G6-ROUND:d5-B"
      },
      {
        "text": "\\(3\\) and \\(−5\\)",
        "correct": true,
        "feedback": "Correct. The right order is \\(−12\\); \\(−5\\); \\(3\\); \\(8\\), so the learner has \\(3\\) and \\(−5\\) the wrong way round."
      },
      {
        "text": "No pair is swapped",
        "correct": false,
        "feedback": "Chose No pair is swapped. Checked only that \\(−12\\) is first and \\(8\\) is last and judged the middle fine. The middle numbers \\(3\\) and \\(−5\\) are out of order, since \\(−5\\) lies to the left of \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(−12\\) and \\(3\\)",
        "rootCause": "Values Not Actually Compared — Compared \\(12\\) with \\(3\\) as plain numbers and judged the larger should come later, so \\(−12\\) looked misplaced at the start.",
        "remediation": "The number \\(−12\\) is the least, so it correctly comes first."
      },
      {
        "misconceptionId": "G6-ROUND:d5-B",
        "description": "Chose \\(−12\\) and \\(8\\)",
        "rootCause": "Rounding or Significant Figures Error — Read coldest first as greatest first, so judged the two ends to be the wrong way round.",
        "remediation": "Coldest first starts at the least number, \\(−12\\), and ends at \\(8\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-D",
        "description": "Chose No pair is swapped",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that \\(−12\\) is first and \\(8\\) is last and judged the middle fine.",
        "remediation": "The middle numbers \\(3\\) and \\(−5\\) are out of order, since \\(−5\\) lies to the left of \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Check: \\((−6) × (−3) = 18\\); \\(18 − 25 = 7\\); \\(7 + 4 = 11\\). First error?",
    "options": [
      {
        "text": "the second line",
        "correct": true,
        "feedback": "Correct. \\((−6) × (−3) = 18\\) is right, but \\(18 − 25 = −7\\), not \\(7\\), so the second line is the first error; the last line then follows correctly from its \\(7\\)."
      },
      {
        "text": "no line is wrong",
        "correct": false,
        "feedback": "Chose no line is wrong. Subtracted the smaller number from the larger, \\(25 − 18 = 7\\), the same slip as the working, so found nothing wrong; \\(25\\) is the larger, so \\(18 − 25 = −7\\).",
        "misconceptionId": "G6-COMPARE:d6-B"
      },
      {
        "text": "the third line",
        "correct": false,
        "feedback": "Chose the third line. Checked only the last line, \\(7 + 4 = 11\\), which is right for the \\(7\\) before it; the slip is earlier, \\(18 − 25 = −7\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-C"
      },
      {
        "text": "the first line",
        "correct": false,
        "feedback": "Chose the first line. Read \\((−6) × (−3)\\) as \\(−18\\), believing two negatives make a negative; two negatives make a positive, \\((−6) × (−3) = 18\\), so that line is right.",
        "misconceptionId": "G6-SIGNRULE:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d6-B",
        "description": "Chose no line is wrong",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller number from the larger, \\(25 − 18 = 7\\), the same slip as the working, so found nothing wrong; \\(25\\) is the larger, so \\(18 − 25 = −7\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-C",
        "description": "Chose the third line",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the last line, \\(7 + 4 = 11\\), which is right for the \\(7\\) before it; the slip is earlier, \\(18 − 25 = −7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d6-D",
        "description": "Chose the first line",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\((−6) × (−3)\\) as \\(−18\\), believing two negatives make a negative; two negatives make a positive, \\((−6) × (−3) = 18\\), so that line is right.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "A tower has \\(5\\) floors above ground and \\(3\\) below. Which is its lowest button?",
    "options": [
      {
        "text": "the button marked \\(−5\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−5\\). Used the \\(5\\) floors above ground as the depth, giving \\(−5\\), but those floors are above \\(0\\) and the basement has only \\(3\\) floors. The lowest is \\(−3\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-A"
      },
      {
        "text": "the button marked \\(−3\\)",
        "correct": true,
        "feedback": "Correct. Below ground the buttons run \\(−1\\); \\(−2\\); \\(−3\\), so with \\(3\\) floors below, the lowest is \\(−3\\), and \\(0\\) is not the lowest."
      },
      {
        "text": "the button marked \\(−2\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−2\\). Counted the ground floor as one of the \\(3\\) floors below: \\(0\\); \\(−1\\); \\(−2\\). The three floors below ground are \\(−1\\); \\(−2\\) and \\(−3\\).",
        "misconceptionId": "G6-COUNT:d7-C"
      },
      {
        "text": "the button marked \\(0\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(0\\). Took \\(0\\) as the lowest because it looks like the smallest number, but the basement buttons \\(−1\\); \\(−2\\) and \\(−3\\) are all below \\(0\\).",
        "misconceptionId": "G6-OTHER:d7-D"
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d7-A",
        "description": "Chose the button marked \\(−5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the \\(5\\) floors above ground as the depth, giving \\(−5\\), but those floors are above \\(0\\) and the basement has only \\(3\\) floors.",
        "remediation": "The lowest is \\(−3\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d7-C",
        "description": "Chose the button marked \\(−2\\)",
        "rootCause": "Counting Off-By-One — Counted the ground floor as one of the \\(3\\) floors below: \\(0\\); \\(−1\\); \\(−2\\).",
        "remediation": "The three floors below ground are \\(−1\\); \\(−2\\) and \\(−3\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d7-D",
        "description": "Chose the button marked \\(0\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(0\\) as the lowest because it looks like the smallest number, but the basement buttons \\(−1\\); \\(−2\\) and \\(−3\\) are all below \\(0\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "From \\(−4\\) on a metre line, move \\(7\\) right. Which route also ends there?",
    "options": [
      {
        "text": "From \\(5\\), move \\(6\\) metres right",
        "correct": false,
        "feedback": "Chose From \\(5\\), move \\(6\\) metres right. Added \\(4\\) and \\(7\\) to get \\(11\\), dropping the minus on \\(−4\\), and \\(5 + 6 = 11\\) matches. The route from \\(−4\\) ends at \\(−4 + 7 = 3\\).",
        "misconceptionId": "G6-ACROSS:d8-A"
      },
      {
        "text": "From \\(−8\\), move \\(5\\) metres right",
        "correct": false,
        "feedback": "Chose From \\(−8\\), move \\(5\\) metres right. Subtracted \\(4\\) from \\(7\\) to get \\(3\\) and gave it the minus of the start, \\(−3\\): \\(7 − 4 = 3\\). Then \\(−8 + 5 = −3\\) matches, but \\(−4 + 7 = 3\\).",
        "misconceptionId": "G6-SIGN:d8-B"
      },
      {
        "text": "From \\(−2\\), move \\(9\\) metres left",
        "correct": false,
        "feedback": "Chose From \\(−2\\), move \\(9\\) metres left. Took the move of \\(7\\) as a move left from \\(−4\\): \\(−4 − 7 = −11\\), and \\(−2 − 9 = −11\\) matches. The move is to the right: \\(−4 + 7 = 3\\).",
        "misconceptionId": "G6-OTHER:d8-C"
      },
      {
        "text": "From \\(6\\), move \\(3\\) metres left",
        "correct": true,
        "feedback": "Correct. \\(−4 + 7 = 3\\), and from \\(6\\) moving \\(3\\) left gives \\(6 − 3 = 3\\)."
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "In Chapter 8 the number line becomes a pair of axes.",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d8-A",
        "description": "Chose From \\(5\\), move \\(6\\) metres right",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Added \\(4\\) and \\(7\\) to get \\(11\\), dropping the minus on \\(−4\\), and \\(5 + 6 = 11\\) matches.",
        "remediation": "The route from \\(−4\\) ends at \\(−4 + 7 = 3\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d8-B",
        "description": "Chose From \\(−8\\), move \\(5\\) metres right",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(4\\) from \\(7\\) to get \\(3\\) and gave it the minus of the start, \\(−3\\): \\(7 − 4 = 3\\).",
        "remediation": "Then \\(−8 + 5 = −3\\) matches, but \\(−4 + 7 = 3\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d8-C",
        "description": "Chose From \\(−2\\), move \\(9\\) metres left",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the move of \\(7\\) as a move left from \\(−4\\): \\(−4 − 7 = −11\\), and \\(−2 − 9 = −11\\) matches.",
        "remediation": "The move is to the right: \\(−4 + 7 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "One line, zeros aligned: A every \\(3\\), B every \\(2\\). \\(4\\) steps left of \\(0\\) on A is how many B steps left of \\(−2\\)?",
    "options": [
      {
        "text": "\\(4\\) steps left of \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) steps left of \\(−2\\). Kept A's count of steps, but B's steps are shorter, so the same mark is more steps away on B.",
        "misconceptionId": "G6-NUMLINE:d9-A"
      },
      {
        "text": "\\(6\\) steps left of \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) steps left of \\(−2\\). Counted from \\(0\\) instead of from \\(−2\\), \\(12 ÷ 2 = 6\\), but the question starts at \\(−2\\), which is \\(2\\) closer.",
        "misconceptionId": "G6-COUNT:d9-B"
      },
      {
        "text": "\\(7\\) steps left of \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) steps left of \\(−2\\). Treated \\(−2\\) as if it were \\(2\\) on the other side of \\(0\\), \\(12 + 2 = 14\\) and \\(14 ÷ 2 = 7\\), but \\(−2\\) is on the same side, \\(2\\) closer.",
        "misconceptionId": "G6-ACROSS:d9-C"
      },
      {
        "text": "\\(5\\) steps left of \\(−2\\)",
        "correct": true,
        "feedback": "Correct. A's mark is \\(4 × 3 = 12\\) left of \\(0\\); from \\(−2\\) that is \\(12 − 2 = 10\\) further, and \\(10 ÷ 2 = 5\\) steps on B."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:d9-A",
        "description": "Chose \\(4\\) steps left of \\(−2\\)",
        "rootCause": "Number Line Reading Error — Kept A's count of steps, but B's steps are shorter, so the same mark is more steps away on B.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-COUNT:d9-B",
        "description": "Chose \\(6\\) steps left of \\(−2\\)",
        "rootCause": "Counting Off-By-One — Counted from \\(0\\) instead of from \\(−2\\), \\(12 ÷ 2 = 6\\), but the question starts at \\(−2\\), which is \\(2\\) closer.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-ACROSS:d9-C",
        "description": "Chose \\(7\\) steps left of \\(−2\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Treated \\(−2\\) as if it were \\(2\\) on the other side of \\(0\\), \\(12 + 2 = 14\\) and \\(14 ÷ 2 = 7\\), but \\(−2\\) is on the same side, \\(2\\) closer.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "\\((−12)\\) × □ = \\(84\\). What is the missing factor?",
    "options": [
      {
        "text": "the missing factor is \\(72\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(72\\). Added the known factor to the product, \\(84 + (−12) = 72\\), instead of dividing. \\(84 ÷ (−12) = −7\\).",
        "misconceptionId": "G6-OPSWAP:d10-A"
      },
      {
        "text": "the missing factor is \\(7\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(7\\). Divided the magnitudes and dropped the sign, but \\((−12) × 7 = −84\\), not \\(84\\). One negative factor and a positive product need a negative missing factor: \\(84 ÷ (−12) = −7\\).",
        "misconceptionId": "G6-ACROSS:d10-B"
      },
      {
        "text": "the missing factor is \\(−7\\)",
        "correct": true,
        "feedback": "Correct. Undo the multiplication by dividing: \\(84 ÷ (−12) = −7\\). Check: \\((−12) × (−7) = 84\\)."
      },
      {
        "text": "the missing factor is \\(96\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(96\\). Subtracted the known factor from the product, \\(84 − (−12) = 96\\), instead of dividing. \\(84 ÷ (−12) = −7\\).",
        "misconceptionId": "G6-OPSWAP:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d10-A",
        "description": "Chose the missing factor is \\(72\\)",
        "rootCause": "Wrong Operation Substituted — Added the known factor to the product, \\(84 + (−12) = 72\\), instead of dividing.",
        "remediation": "\\(84 ÷ (−12) = −7\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d10-B",
        "description": "Chose the missing factor is \\(7\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Divided the magnitudes and dropped the sign, but \\((−12) × 7 = −84\\), not \\(84\\).",
        "remediation": "One negative factor and a positive product need a negative missing factor: \\(84 ÷ (−12) = −7\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d10-D",
        "description": "Chose the missing factor is \\(96\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the known factor from the product, \\(84 − (−12) = 96\\), instead of dividing.",
        "remediation": "\\(84 ÷ (−12) = −7\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Positions from sea level: Asha \\(−6\\) m; Ben \\(3\\) m; Cara \\(−11\\) m; Dev \\(0\\) m. List deepest first.",
    "options": [
      {
        "text": "Cara; Asha; Dev; Ben",
        "correct": true,
        "feedback": "Correct. Deepest is least: \\(−11 &lt; −6 &lt; 0 &lt; 3\\), so Cara; Asha; Dev; Ben."
      },
      {
        "text": "Cara; Asha; Ben; Dev",
        "correct": false,
        "feedback": "Chose Cara; Asha; Ben; Dev. Ordered the divers by size with the signs ignored, \\(11\\), \\(6\\), \\(3\\), \\(0\\). Ben at \\(3\\) m is above sea level and Dev at \\(0\\) m is at it, so Dev is deeper than Ben.",
        "misconceptionId": "G6-SIGN:d11-B"
      },
      {
        "text": "Dev; Cara; Asha; Ben",
        "correct": false,
        "feedback": "Chose Dev; Cara; Asha; Ben. Put Dev first because \\(0\\) m looked like the bottom of the scale. Zero is sea level, to the right of \\(−6\\) and \\(−11\\), so Dev is not the deepest.",
        "misconceptionId": "G6-OTHER:d11-C"
      },
      {
        "text": "Ben; Dev; Asha; Cara",
        "correct": false,
        "feedback": "Chose Ben; Dev; Asha; Cara. Listed the divers from highest to deepest, which is the wrong direction. Deepest first starts at the least number, \\(−11\\), held by Cara.",
        "misconceptionId": "G6-COMPARE:d11-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d11-B",
        "description": "Chose Cara; Asha; Ben; Dev",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the divers by size with the signs ignored, \\(11\\), \\(6\\), \\(3\\), \\(0\\).",
        "remediation": "Ben at \\(3\\) m is above sea level and Dev at \\(0\\) m is at it, so Dev is deeper than Ben."
      },
      {
        "misconceptionId": "G6-OTHER:d11-C",
        "description": "Chose Dev; Cara; Asha; Ben",
        "rootCause": "Not Yet Grouped (Grade 6) — Put Dev first because \\(0\\) m looked like the bottom of the scale.",
        "remediation": "Zero is sea level, to the right of \\(−6\\) and \\(−11\\), so Dev is not the deepest."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-D",
        "description": "Chose Ben; Dev; Asha; Cara",
        "rootCause": "Values Not Actually Compared — Listed the divers from highest to deepest, which is the wrong direction.",
        "remediation": "Deepest first starts at the least number, \\(−11\\), held by Cara."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Round \\(−48\\) and \\(−8\\) to the nearest ten, then multiply them. Estimate?",
    "options": [
      {
        "text": "an estimated product of \\(−500\\)",
        "correct": false,
        "feedback": "Chose an estimated product of \\(−500\\). Multiplied the sizes, \\(50 × 10 = 500\\), and wrote a negative, believing two negatives make a negative; \\((−50) × (−10) = 500\\).",
        "misconceptionId": "G6-SIGNRULE:d12-A"
      },
      {
        "text": "an estimated product of \\(500\\)",
        "correct": true,
        "feedback": "Correct. \\(−48\\) rounds to \\(−50\\) and \\(−8\\) rounds to \\(−10\\), then \\((−50) × (−10) = 500\\)."
      },
      {
        "text": "an estimated product of \\(384\\)",
        "correct": false,
        "feedback": "Chose an estimated product of \\(384\\). Multiplied \\(−48\\) by \\(−8\\) without rounding, \\((−48) × (−8) = 384\\); the question rounds first, \\((−50) × (−10) = 500\\).",
        "misconceptionId": "G6-ROUND:d12-C"
      },
      {
        "text": "an estimated product of \\(400\\)",
        "correct": false,
        "feedback": "Chose an estimated product of \\(400\\). Rounded \\(−48\\) to \\(−40\\), thinking the \\(8\\) rounds down for a negative, then multiplied, \\((−40) × (−10) = 400\\); \\(−48\\) is nearer \\(−50\\), \\((−50) × (−10) = 500\\).",
        "misconceptionId": "G6-ROUND:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d12-A",
        "description": "Chose an estimated product of \\(−500\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the sizes, \\(50 × 10 = 500\\), and wrote a negative, believing two negatives make a negative; \\((−50) × (−10) = 500\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-ROUND:d12-C",
        "description": "Chose an estimated product of \\(384\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(−48\\) by \\(−8\\) without rounding, \\((−48) × (−8) = 384\\); the question rounds first, \\((−50) × (−10) = 500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-D",
        "description": "Chose an estimated product of \\(400\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(−48\\) to \\(−40\\), thinking the \\(8\\) rounds down for a negative, then multiplied, \\((−40) × (−10) = 400\\); \\(−48\\) is nearer \\(−50\\), \\((−50) × (−10) = 500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "A peak is \\(8\\) metres above sea level. Its opposite is where?",
    "options": [
      {
        "text": "\\(8\\) metres below the peak",
        "correct": false,
        "feedback": "Chose \\(8\\) metres below the peak. Read 'opposite' as 'underneath the peak', so measured down from the peak instead of across zero. The opposite of \\(8\\) is \\(−8\\), which is \\(8\\) metres below sea level.",
        "misconceptionId": "G6-WRONGOP:d13-A"
      },
      {
        "text": "at sea level",
        "correct": false,
        "feedback": "Chose at sea level. Took the opposite to mean no height at all, \\(0\\). The opposite of \\(8\\) is \\(−8\\), on the other side of sea level, not \\(0\\).",
        "misconceptionId": "G6-WRONGOP:d13-B"
      },
      {
        "text": "\\(8\\) metres below sea level",
        "correct": true,
        "feedback": "Correct. The peak is \\(8\\); its opposite is \\(−8\\), which is \\(8\\) metres below sea level. (fw: in Chapter 8 the number line becomes a pair of axes.)"
      },
      {
        "text": "\\(8\\) metres above sea level",
        "correct": false,
        "feedback": "Chose \\(8\\) metres above sea level. Kept the peak's height unchanged, so the sign was never reversed. The opposite of \\(8\\) is \\(−8\\), which is \\(8\\) metres below sea level.",
        "misconceptionId": "G6-SIGN:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d13-A",
        "description": "Chose \\(8\\) metres below the peak",
        "rootCause": "Wrong Operation Substituted — Read 'opposite' as 'underneath the peak', so measured down from the peak instead of across zero.",
        "remediation": "The opposite of \\(8\\) is \\(−8\\), which is \\(8\\) metres below sea level."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-B",
        "description": "Chose at sea level",
        "rootCause": "Wrong Operation Substituted — Took the opposite to mean no height at all, \\(0\\).",
        "remediation": "The opposite of \\(8\\) is \\(−8\\), on the other side of sea level, not \\(0\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d13-D",
        "description": "Chose \\(8\\) metres above sea level",
        "rootCause": "Sign Error (Negative Numbers) — Kept the peak's height unchanged, so the sign was never reversed.",
        "remediation": "The opposite of \\(8\\) is \\(−8\\), which is \\(8\\) metres below sea level."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Add \\((−\\)₹\\(8)\\) to a balance, then subtract \\((−\\)₹\\(3)\\). Which single change is the same?",
    "options": [
      {
        "text": "Add ₹\\(5\\)",
        "correct": false,
        "feedback": "Chose Add ₹\\(5\\). Took \\(3\\) from \\(8\\) and dropped the minus sign: \\(8 − 3 = 5\\). The result stays negative: \\(−8 − (−3) = −5\\).",
        "misconceptionId": "G6-SIGNRULE:d14-A"
      },
      {
        "text": "Add \\((−\\)₹\\(5)\\)",
        "correct": true,
        "feedback": "Correct. Subtracting \\((−3)\\) is adding \\(3\\), so the two changes make \\(−8 + 3 = −5\\)."
      },
      {
        "text": "Add \\((−\\)₹\\(11)\\)",
        "correct": false,
        "feedback": "Chose Add \\((−\\)₹\\(11)\\). Added \\((−3)\\) where the stem subtracts \\((−3)\\): \\(−8 + (−3) = −11\\). Subtracting a negative adds: \\(−8 − (−3) = −5\\).",
        "misconceptionId": "G6-SUBNEG:d14-C"
      },
      {
        "text": "Add ₹\\(11\\)",
        "correct": false,
        "feedback": "Chose Add ₹\\(11\\). Added \\(8\\) and \\(3\\) and dropped both minus signs: \\(8 + 3 = 11\\). The changes are \\(−8\\) and then +\\(3\\): \\(−8 + 3 = −5\\).",
        "misconceptionId": "G6-SIGNRULE:d14-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d14-A",
        "description": "Chose Add ₹\\(5\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\(3\\) from \\(8\\) and dropped the minus sign: \\(8 − 3 = 5\\).",
        "remediation": "The result stays negative: \\(−8 − (−3) = −5\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d14-C",
        "description": "Chose Add \\((−\\)₹\\(11)\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added \\((−3)\\) where the stem subtracts \\((−3)\\): \\(−8 + (−3) = −11\\).",
        "remediation": "Subtracting a negative adds: \\(−8 − (−3) = −5\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d14-D",
        "description": "Chose Add ₹\\(11\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(8\\) and \\(3\\) and dropped both minus signs: \\(8 + 3 = 11\\).",
        "remediation": "The changes are \\(−8\\) and then +\\(3\\): \\(−8 + 3 = −5\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "\\(−12\\) and \\(6\\) are \\(6\\) steps apart. Which is \\(2\\) steps left of \\(−12\\)?",
    "options": [
      {
        "text": "mark \\(−18\\)",
        "correct": true,
        "feedback": "Correct. From \\(−12\\) to \\(6\\) is \\(18\\) over \\(6\\) steps, so each step is \\(3\\), and \\(2\\) steps left of \\(−12\\) is \\((−12) − 6 = −18\\). (fw: in Chapter 8 the number line becomes a pair of axes.)"
      },
      {
        "text": "mark \\(−24\\)",
        "correct": false,
        "feedback": "Chose mark \\(−24\\). Took the step count \\(6\\) as the step size, \\((−12) − 12 = −24\\), but the size is the gap \\(18\\) shared over \\(6\\) steps, which is \\(3\\).",
        "misconceptionId": "G6-MULTIPLES:d15-B"
      },
      {
        "text": "mark \\(−6\\)",
        "correct": false,
        "feedback": "Chose mark \\(−6\\). Moved right instead of left, \\((−12) + 6 = −6\\), but left of \\(−12\\) is further from zero.",
        "misconceptionId": "G6-WRONGOP:d15-C"
      },
      {
        "text": "mark \\(−14\\)",
        "correct": false,
        "feedback": "Chose mark \\(−14\\). Subtracted the magnitudes, \\(12 − 6 = 6\\), so each step seemed \\(1\\), and \\((−12) − 2 = −14\\), but the gap from \\(−12\\) to \\(6\\) is \\(18\\), so each step is \\(3\\).",
        "misconceptionId": "G6-RULE:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d15-B",
        "description": "Chose mark \\(−24\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the step count \\(6\\) as the step size, \\((−12) − 12 = −24\\), but the size is the gap \\(18\\) shared over \\(6\\) steps, which is \\(3\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-C",
        "description": "Chose mark \\(−6\\)",
        "rootCause": "Wrong Operation Substituted — Moved right instead of left, \\((−12) + 6 = −6\\), but left of \\(−12\\) is further from zero.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d15-D",
        "description": "Chose mark \\(−14\\)",
        "rootCause": "Sequence Rule Misread — Subtracted the magnitudes, \\(12 − 6 = 6\\), so each step seemed \\(1\\), and \\((−12) − 2 = −14\\), but the gap from \\(−12\\) to \\(6\\) is \\(18\\), so each step is \\(3\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Pick the product whose value is below zero.",
    "options": [
      {
        "text": "\\((−2) × (−2) × (−2) × (−2) × (−2) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−2) × (−2) × (−2) × (−2) × (−2) × (−2)\\). Took more minus signs to mean a more negative product. Six negative factors pair up completely, so the product is positive: \\((−2) × (−2) × (−2) × (−2) × (−2) × (−2) = 64\\).",
        "misconceptionId": "G6-SIGNRULE:d16-A"
      },
      {
        "text": "\\((−2) × (−2) × (−2) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−2) × (−2) × (−2) × (−2)\\). Judged the sign by the last factor alone, which is negative. Four negative factors pair up completely, so the product is positive: \\((−2) × (−2) × (−2) × (−2) = 16\\).",
        "misconceptionId": "G6-FACTORS:d16-B"
      },
      {
        "text": "\\((−2) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−2) × (−2)\\). Treated two negatives as making a negative. Two negative factors make a positive: \\((−2) × (−2) = 4\\).",
        "misconceptionId": "G6-SIGNRULE:d16-C"
      },
      {
        "text": "\\((−2) × (−2) × (−2) × (−2) × (−2)\\)",
        "correct": true,
        "feedback": "Correct. Five negative factors pair up into two positives with one negative left over, so the product is negative: \\((−2) × (−2) × (−2) × (−2) × (−2) = −32\\). (fw: in Chapter 3 powers of a number use an index.)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d16-A",
        "description": "Chose \\((−2) × (−2) × (−2) × (−2) × (−2) × (−2)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took more minus signs to mean a more negative product.",
        "remediation": "Six negative factors pair up completely, so the product is positive: \\((−2) × (−2) × (−2) × (−2) × (−2) × (−2) = 64\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d16-B",
        "description": "Chose \\((−2) × (−2) × (−2) × (−2)\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Judged the sign by the last factor alone, which is negative.",
        "remediation": "Four negative factors pair up completely, so the product is positive: \\((−2) × (−2) × (−2) × (−2) = 16\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d16-C",
        "description": "Chose \\((−2) × (−2)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Treated two negatives as making a negative.",
        "remediation": "Two negative factors make a positive: \\((−2) × (−2) = 4\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which signs fit \\(−7\\) ? \\(−3\\) and \\(−7\\) ? \\(0\\), in that order?",
    "options": [
      {
        "text": "\\(&lt;\\) and \\(&lt;\\)",
        "correct": true,
        "feedback": "Correct. The number \\(−7\\) lies to the left of both \\(−3\\) and \\(0\\), so \\(−7 &lt; −3\\) and \\(−7 &lt; 0\\)."
      },
      {
        "text": "\\(&lt;\\) and \\(&gt;\\)",
        "correct": false,
        "feedback": "Chose \\(&lt;\\) and \\(&gt;\\). Read \\(0\\) as less than every negative, so the second sign came out as \\(&gt;\\). Zero lies to the right of \\(−7\\), so \\(−7 &lt; 0\\); the first sign \\(&lt;\\) is right.",
        "misconceptionId": "G6-NEGATIVE:d17-B"
      },
      {
        "text": "\\(&gt;\\) and \\(&gt;\\)",
        "correct": false,
        "feedback": "Chose \\(&gt;\\) and \\(&gt;\\). Used the digits for the first sign, \\(7\\) against \\(3\\), and called \\(0\\) the least for the second. Both signs should be \\(&lt;\\), because \\(−7\\) is left of both \\(−3\\) and \\(0\\).",
        "misconceptionId": "G6-SIGN:d17-C"
      },
      {
        "text": "\\(&gt;\\) and \\(&lt;\\)",
        "correct": false,
        "feedback": "Chose \\(&gt;\\) and \\(&lt;\\). Compared \\(7\\) with \\(3\\) and kept the order, so the first sign came out as \\(&gt;\\). The number \\(−7\\) lies to the left of \\(−3\\), so the first sign is \\(&lt;\\); the second sign \\(&lt;\\) is right.",
        "misconceptionId": "G6-SIGN:d17-D"
      }
    ],
    "backward": "The greater than and less than signs, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d17-B",
        "description": "Chose \\(&lt;\\) and \\(&gt;\\)",
        "rootCause": "Negative Number Error (Temperature) — Read \\(0\\) as less than every negative, so the second sign came out as \\(&gt;\\).",
        "remediation": "Zero lies to the right of \\(−7\\), so \\(−7 &lt; 0\\); the first sign \\(&lt;\\) is right."
      },
      {
        "misconceptionId": "G6-SIGN:d17-C",
        "description": "Chose \\(&gt;\\) and \\(&gt;\\)",
        "rootCause": "Sign Error (Negative Numbers) — Used the digits for the first sign, \\(7\\) against \\(3\\), and called \\(0\\) the least for the second.",
        "remediation": "Both signs should be \\(&lt;\\), because \\(−7\\) is left of both \\(−3\\) and \\(0\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d17-D",
        "description": "Chose \\(&gt;\\) and \\(&lt;\\)",
        "rootCause": "Sign Error (Negative Numbers) — Compared \\(7\\) with \\(3\\) and kept the order, so the first sign came out as \\(&gt;\\).",
        "remediation": "The number \\(−7\\) lies to the left of \\(−3\\), so the first sign is \\(&lt;\\); the second sign \\(&lt;\\) is right."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "A number is multiplied by \\(−3\\), then \\(7\\) is added, giving \\(−8\\). Number?",
    "options": [
      {
        "text": "the starting number \\(−5\\)",
        "correct": false,
        "feedback": "Chose the starting number \\(−5\\). Undid the addition, \\((−8) − 7 = −15\\), then divided by \\(3\\) and kept the sign, \\((−15) ÷ 3 = −5\\); dividing by \\(−3\\) gives a positive, \\((−15) ÷ (−3) = 5\\).",
        "misconceptionId": "G6-NEGATIVE:d18-A"
      },
      {
        "text": "the starting number \\(45\\)",
        "correct": false,
        "feedback": "Chose the starting number \\(45\\). Undid the addition, \\((−8) − 7 = −15\\), then multiplied by \\(−3\\) again, \\((−15) × (−3) = 45\\); undoing a multiplication needs a division, \\((−15) ÷ (−3) = 5\\).",
        "misconceptionId": "G6-SUBNEG:d18-B"
      },
      {
        "text": "the starting number \\(−15\\)",
        "correct": false,
        "feedback": "Chose the starting number \\(−15\\). Undid the addition only, \\((−8) − 7 = −15\\), and stopped; the multiplication by \\(−3\\) must be undone as well, \\((−15) ÷ (−3) = 5\\).",
        "misconceptionId": "G6-SUBNEG:d18-C"
      },
      {
        "text": "the starting number \\(5\\)",
        "correct": true,
        "feedback": "Correct. Undo the \\(7\\) added: \\((−8) − 7 = −15\\); undo the multiplication: \\((−15) ÷ (−3) = 5\\). (fw: in Chapter 7 the order of operations is set out in full.)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d18-A",
        "description": "Chose the starting number \\(−5\\)",
        "rootCause": "Negative Number Error (Temperature) — Undid the addition, \\((−8) − 7 = −15\\), then divided by \\(3\\) and kept the sign, \\((−15) ÷ 3 = −5\\); dividing by \\(−3\\) gives a positive, \\((−15) ÷ (−3) = 5\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-SUBNEG:d18-B",
        "description": "Chose the starting number \\(45\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid the addition, \\((−8) − 7 = −15\\), then multiplied by \\(−3\\) again, \\((−15) × (−3) = 45\\); undoing a multiplication needs a division, \\((−15) ÷ (−3) = 5\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G6-SUBNEG:d18-C",
        "description": "Chose the starting number \\(−15\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid the addition only, \\((−8) − 7 = −15\\), and stopped; the multiplication by \\(−3\\) must be undone as well, \\((−15) ÷ (−3) = 5\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Readings: lift \\(−2\\); thermometer \\(0\\) °C; balance \\(−\\)₹\\(7\\); hill \\(5\\) m above sea level. How many are below their own zero?",
    "options": [
      {
        "text": "one of them",
        "correct": false,
        "feedback": "Chose one of them. Counted only the balance \\(−\\)₹\\(7\\) and read the lift \\(−2\\) as \\(2\\) floors up, though \\(−2\\) is also below its zero. Two readings are negative: \\(−2\\) and \\(−\\)₹\\(7\\).",
        "misconceptionId": "G6-COUNT:d19-A"
      },
      {
        "text": "two of them",
        "correct": true,
        "feedback": "Correct. The readings \\(−2\\) and \\(−\\)₹\\(7\\) are below their zero, \\(0\\) °C is at its zero and \\(5\\) m above sea level is above it, so \\(2\\)."
      },
      {
        "text": "all four of them",
        "correct": false,
        "feedback": "Chose all four of them. Counted every reading as below its zero, including \\(0\\) °C and the hill \\(5\\) m above sea level, because each is a number on a scale. Only \\(−2\\) and \\(−\\)₹\\(7\\) are negative.",
        "misconceptionId": "G6-NEGATIVE:d19-C"
      },
      {
        "text": "three of them",
        "correct": false,
        "feedback": "Chose three of them. Counted \\(0\\) °C as below its zero as well as \\(−2\\) and \\(−\\)₹\\(7\\), but zero is neither above nor below. Only \\(−2\\) and \\(−\\)₹\\(7\\) are negative, so two.",
        "misconceptionId": "G6-COUNT:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d19-A",
        "description": "Chose one of them",
        "rootCause": "Counting Off-By-One — Counted only the balance \\(−\\)₹\\(7\\) and read the lift \\(−2\\) as \\(2\\) floors up, though \\(−2\\) is also below its zero.",
        "remediation": "Two readings are negative: \\(−2\\) and \\(−\\)₹\\(7\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d19-C",
        "description": "Chose all four of them",
        "rootCause": "Negative Number Error (Temperature) — Counted every reading as below its zero, including \\(0\\) °C and the hill \\(5\\) m above sea level, because each is a number on a scale.",
        "remediation": "Only \\(−2\\) and \\(−\\)₹\\(7\\) are negative."
      },
      {
        "misconceptionId": "G6-COUNT:d19-D",
        "description": "Chose three of them",
        "rootCause": "Counting Off-By-One — Counted \\(0\\) °C as below its zero as well as \\(−2\\) and \\(−\\)₹\\(7\\), but zero is neither above nor below.",
        "remediation": "Only \\(−2\\) and \\(−\\)₹\\(7\\) are negative, so two."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A score has \\((−8)\\) subtracted, then \\((−13)\\) added, ending at \\(−9\\) points. Start?",
    "options": [
      {
        "text": "\\(12\\) points",
        "correct": false,
        "feedback": "Chose \\(12\\) points. Subtracted \\(8\\) where the stem subtracts \\((−8)\\), so the changes total \\(−8 + (−13) = −21\\). Undoing that gives \\(−9 − (−21) = 12\\). The first step really adds \\(8\\): \\(8 + (−13) = −5\\).",
        "misconceptionId": "G6-SUBNEG:d20-A"
      },
      {
        "text": "\\(−14\\) points",
        "correct": false,
        "feedback": "Chose \\(−14\\) points. Applied both changes forward to the finish instead of undoing them: \\(−9 − (−8) + (−13) = −14\\). Undo the net change of \\(−5\\) instead: \\(−9 − (−5) = −4\\).",
        "misconceptionId": "G6-SUBNEG:d20-B"
      },
      {
        "text": "\\(−4\\) points",
        "correct": true,
        "feedback": "Correct. Net change: \\(8 + (−13) = −5\\), since subtracting \\((−8)\\) adds \\(8\\). Start: \\(−9 − (−5) = −4\\)."
      },
      {
        "text": "\\(−5\\) points",
        "correct": false,
        "feedback": "Chose \\(−5\\) points. Added the two changes and gave the total as the start: \\(8 + (−13) = −5\\). The start is the finish less that change: \\(−9 − (−5) = −4\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:d20-A",
        "description": "Chose \\(12\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Subtracted \\(8\\) where the stem subtracts \\((−8)\\), so the changes total \\(−8 + (−13) = −21\\).",
        "remediation": "Undoing that gives \\(−9 − (−21) = 12\\). The first step really adds \\(8\\): \\(8 + (−13) = −5\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d20-B",
        "description": "Chose \\(−14\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Applied both changes forward to the finish instead of undoing them: \\(−9 − (−8) + (−13) = −14\\).",
        "remediation": "Undo the net change of \\(−5\\) instead: \\(−9 − (−5) = −4\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(−5\\) points",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two changes and gave the total as the start: \\(8 + (−13) = −5\\).",
        "remediation": "The start is the finish less that change: \\(−9 − (−5) = −4\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(4\\) on A, every \\(6\\) on B. A's mark \\(5\\) steps right of \\(−8\\) is how many steps right of \\(−24\\) on B?",
    "options": [
      {
        "text": "\\(5\\) steps right of \\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) steps right of \\(−24\\). Kept A's count of steps, but B's steps are longer, so the same mark needs a different number of steps.",
        "misconceptionId": "G6-NUMLINE:d21-A"
      },
      {
        "text": "\\(6\\) steps right of \\(−24\\)",
        "correct": true,
        "feedback": "Correct. A's mark is \\((−8) + 5 × 4 = 12\\); from \\(−24\\) to \\(12\\) is \\(36\\), and \\(36 ÷ 6 = 6\\) steps on B."
      },
      {
        "text": "\\(9\\) steps right of \\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) steps right of \\(−24\\). Divided the gap by A's step size, \\(36 ÷ 4 = 9\\), but B's steps are \\(6\\) each.",
        "misconceptionId": "G6-RULE:d21-C"
      },
      {
        "text": "\\(2\\) steps right of \\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) steps right of \\(−24\\). Subtracted the magnitudes, \\(24 − 12 = 12\\) and \\(12 ÷ 6 = 2\\), but \\(−24\\) is on the other side of \\(0\\) from \\(12\\), so the gap is \\(36\\).",
        "misconceptionId": "G6-RULE:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:d21-A",
        "description": "Chose \\(5\\) steps right of \\(−24\\)",
        "rootCause": "Number Line Reading Error — Kept A's count of steps, but B's steps are longer, so the same mark needs a different number of steps.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-RULE:d21-C",
        "description": "Chose \\(9\\) steps right of \\(−24\\)",
        "rootCause": "Sequence Rule Misread — Divided the gap by A's step size, \\(36 ÷ 4 = 9\\), but B's steps are \\(6\\) each.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:d21-D",
        "description": "Chose \\(2\\) steps right of \\(−24\\)",
        "rootCause": "Sequence Rule Misread — Subtracted the magnitudes, \\(24 − 12 = 12\\) and \\(12 ÷ 6 = 2\\), but \\(−24\\) is on the other side of \\(0\\) from \\(12\\), so the gap is \\(36\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "\\((−4) × (−6)\\) × □ = \\(−96\\). What is the missing factor?",
    "options": [
      {
        "text": "the missing factor is \\(−4\\)",
        "correct": true,
        "feedback": "Correct. First \\((−4) × (−6) = 24\\). Then divide: \\((−96) ÷ 24 = −4\\). Check: \\((−4) × (−6) × (−4) = −96\\)."
      },
      {
        "text": "the missing factor is \\(24\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(24\\). Divided \\(−96\\) by the factor \\(−4\\) only, \\((−96) ÷ (−4) = 24\\), and ignored the other factor \\(−6\\). The two known factors make \\(24\\) together, so divide by \\(24\\): \\((−96) ÷ 24 = −4\\).",
        "misconceptionId": "G6-FACTORS:d22-B"
      },
      {
        "text": "the missing factor is \\(4\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(4\\). Divided the magnitudes and dropped the sign: \\(96 ÷ 24 = 4\\). But \\(24 × 4 = 96\\), not \\(−96\\), so the factor is negative: \\((−96) ÷ 24 = −4\\).",
        "misconceptionId": "G6-ACROSS:d22-C"
      },
      {
        "text": "the missing factor is \\(−10\\)",
        "correct": false,
        "feedback": "Chose the missing factor is \\(−10\\). Added the two known factors, \\((−4) + (−6) = −10\\), instead of working back from the product. \\((−96) ÷ 24 = −4\\).",
        "misconceptionId": "G6-FACTORS:d22-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d22-B",
        "description": "Chose the missing factor is \\(24\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Divided \\(−96\\) by the factor \\(−4\\) only, \\((−96) ÷ (−4) = 24\\), and ignored the other factor \\(−6\\).",
        "remediation": "The two known factors make \\(24\\) together, so divide by \\(24\\): \\((−96) ÷ 24 = −4\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d22-C",
        "description": "Chose the missing factor is \\(4\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Divided the magnitudes and dropped the sign: \\(96 ÷ 24 = 4\\).",
        "remediation": "But \\(24 × 4 = 96\\), not \\(−96\\), so the factor is negative: \\((−96) ÷ 24 = −4\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d22-D",
        "description": "Chose the missing factor is \\(−10\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Added the two known factors, \\((−4) + (−6) = −10\\), instead of working back from the product.",
        "remediation": "\\((−96) ÷ 24 = −4\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "How many integers lie strictly between \\(−6\\) and \\(4\\)?",
    "options": [
      {
        "text": "\\(8\\) integers lie between them",
        "correct": false,
        "feedback": "Chose \\(8\\) integers lie between them. Counted \\(−5\\), \\(−4\\), \\(−3\\), \\(−2\\), \\(−1\\) and then \\(1\\), \\(2\\), \\(3\\), skipping \\(0\\). Zero is an integer between them, so it must be counted too.",
        "misconceptionId": "G6-COUNT:d23-A"
      },
      {
        "text": "\\(10\\) integers lie between them",
        "correct": false,
        "feedback": "Chose \\(10\\) integers lie between them. Took the gap \\(4 − (−6) = 10\\) as the count. The gap counts steps from one end to the other, and the integers strictly between are one fewer.",
        "misconceptionId": "G6-RULE:d23-B"
      },
      {
        "text": "\\(9\\) integers lie between them",
        "correct": true,
        "feedback": "Correct. The integers \\(−5\\) to \\(−1\\) give \\(5\\), zero gives \\(1\\) and \\(1\\) to \\(3\\) gives \\(3\\), so \\(5 + 1 + 3 = 9\\). (fw: in Chapter 8 the number line becomes a pair of axes.)"
      },
      {
        "text": "\\(2\\) integers lie between them",
        "correct": false,
        "feedback": "Chose \\(2\\) integers lie between them. Subtracted the two magnitudes, \\(6 − 4 = 2\\), and ignored that the two ends lie on opposite sides of \\(0\\). The integers from \\(−5\\) to \\(3\\) fill both sides.",
        "misconceptionId": "G6-ACROSS:d23-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d23-A",
        "description": "Chose \\(8\\) integers lie between them",
        "rootCause": "Counting Off-By-One — Counted \\(−5\\), \\(−4\\), \\(−3\\), \\(−2\\), \\(−1\\) and then \\(1\\), \\(2\\), \\(3\\), skipping \\(0\\).",
        "remediation": "Zero is an integer between them, so it must be counted too."
      },
      {
        "misconceptionId": "G6-RULE:d23-B",
        "description": "Chose \\(10\\) integers lie between them",
        "rootCause": "Sequence Rule Misread — Took the gap \\(4 − (−6) = 10\\) as the count.",
        "remediation": "The gap counts steps from one end to the other, and the integers strictly between are one fewer."
      },
      {
        "misconceptionId": "G6-ACROSS:d23-D",
        "description": "Chose \\(2\\) integers lie between them",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the two magnitudes, \\(6 − 4 = 2\\), and ignored that the two ends lie on opposite sides of \\(0\\).",
        "remediation": "The integers from \\(−5\\) to \\(3\\) fill both sides."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Mia: \\((−3) × (−5) × (−2) × 4\\) is negative; Raj: positive. Who is right, and why?",
    "options": [
      {
        "text": "Mia: the first factor is negative, so the product is negative",
        "correct": false,
        "feedback": "Chose Mia: the first factor is negative, so the product is negative. Took the sign from the first factor only, which happens to match here; the first factor alone settles nothing, since \\((−3) × (−5) = 15\\) is positive. The full product is \\(15 × (−2) = −30\\), then \\((−30) × 4 = −120\\).",
        "misconceptionId": "G6-SIGNRULE:d24-A"
      },
      {
        "text": "Raj: the last factor, \\(4\\), is positive, so the product is positive",
        "correct": false,
        "feedback": "Chose Raj: the last factor, \\(4\\), is positive, so the product is positive. Took the sign from the last factor, \\(4\\), which settles nothing alone; \\((−3) × (−5) = 15\\) and then \\(15 × (−2) = −30\\) are done first, and then \\((−30) × 4 = −120\\).",
        "misconceptionId": "G6-SIGNRULE:d24-B"
      },
      {
        "text": "Raj: negatives cancel in pairs, so the product is positive",
        "correct": false,
        "feedback": "Chose Raj: negatives cancel in pairs, so the product is positive. Paired the negatives, \\((−3) × (−5) = 15\\), and treated the third negative as cancelled too; it has no partner, \\(15 × (−2) = −30\\), then \\((−30) × 4 = −120\\).",
        "misconceptionId": "G6-SUBNEG:d24-C"
      },
      {
        "text": "Mia: an odd number of negative factors gives a negative product",
        "correct": true,
        "feedback": "Correct. Three of the four factors are negative, an odd number, so the product is negative; in full, \\((−3) × (−5) = 15\\), then \\(15 × (−2) = −30\\), then \\((−30) × 4 = −120\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d24-A",
        "description": "Chose Mia: the first factor is negative, so the product is negative",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first factor only, which happens to match here; the first factor alone settles nothing, since \\((−3) × (−5) = 15\\) is positive.",
        "remediation": "The full product is \\(15 × (−2) = −30\\), then \\((−30) × 4 = −120\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d24-B",
        "description": "Chose Raj: the last factor, \\(4\\), is positive, so the product is positive",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the last factor, \\(4\\), which settles nothing alone; \\((−3) × (−5) = 15\\) and then \\(15 × (−2) = −30\\) are done first, and then \\((−30) × 4 = −120\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SUBNEG:d24-C",
        "description": "Chose Raj: negatives cancel in pairs, so the product is positive",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Paired the negatives, \\((−3) × (−5) = 15\\), and treated the third negative as cancelled too; it has no partner, \\(15 × (−2) = −30\\), then \\((−30) × 4 = −120\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Notes: \\(2\\) floors below ground; ₹\\(0\\) owed; \\(4\\) metres below the rim; \\(−3\\) °C. How many are below zero?",
    "options": [
      {
        "text": "exactly four notes",
        "correct": false,
        "feedback": "Chose exactly four notes. Counted ₹\\(0\\) owed as below zero, but zero owed means no debt and zero is neither positive nor negative. Three notes are below zero.",
        "misconceptionId": "G6-ACROSS:r1-A"
      },
      {
        "text": "exactly two notes",
        "correct": false,
        "feedback": "Chose exactly two notes. Counted only the notes written in words and skipped \\(−3\\) °C, though the minus sign already puts it below zero. Counting it gives three.",
        "misconceptionId": "G6-SIGNRULE:r1-B"
      },
      {
        "text": "exactly one note",
        "correct": false,
        "feedback": "Chose exactly one note. Counted only the note about floors below ground and ignored the rim depth and \\(−3\\) °C. Three notes are below zero.",
        "misconceptionId": "G6-COUNT:r1-C"
      },
      {
        "text": "exactly three notes",
        "correct": true,
        "feedback": "Correct. \\(2\\) floors below ground, \\(4\\) metres below the rim and \\(−3\\) °C are each below zero, while ₹\\(0\\) owed is at zero, so \\(3\\) notes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting readings below their own zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:r1-A",
        "description": "Chose exactly four notes",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Counted ₹\\(0\\) owed as below zero, but zero owed means no debt and zero is neither positive nor negative.",
        "remediation": "Three notes are below zero."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r1-B",
        "description": "Chose exactly two notes",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted only the notes written in words and skipped \\(−3\\) °C, though the minus sign already puts it below zero.",
        "remediation": "Counting it gives three."
      },
      {
        "misconceptionId": "G6-COUNT:r1-C",
        "description": "Chose exactly one note",
        "rootCause": "Counting Off-By-One — Counted only the note about floors below ground and ignored the rim depth and \\(−3\\) °C.",
        "remediation": "Three notes are below zero."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Cancel a \\((−9)\\) fee, then add a \\((−12)\\) fee, ending at \\(−\\)₹\\(11\\). Start?",
    "options": [
      {
        "text": "₹\\(14\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(14\\) overdrawn. Applied both changes forward to the ending balance: \\(−11 + 9 + (−12) = −14\\). Undo the net change of \\(−3\\) instead: \\(−11 − (−3) = −8\\).",
        "misconceptionId": "G6-SUBNEG:r2-A"
      },
      {
        "text": "₹\\(8\\) overdrawn",
        "correct": true,
        "feedback": "Correct. Net change: \\(9 + (−12) = −3\\). Start: \\(−11 − (−3) = −8\\)."
      },
      {
        "text": "₹\\(20\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(20\\) overdrawn. Undid only the cancelled fee and left out the second fee: \\(−11 − 9 = −20\\). Both changes must be undone: \\(−11 − (−3) = −8\\).",
        "misconceptionId": "G6-SUBNEG:r2-C"
      },
      {
        "text": "₹\\(1\\) in credit",
        "correct": false,
        "feedback": "Chose ₹\\(1\\) in credit. Undid only the added fee and left out the cancelled one: \\(−11 − (−12) = 1\\). The two together make \\(−3\\): \\(−11 − (−3) = −8\\).",
        "misconceptionId": "G6-SUBNEG:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a starting score from two changes and a finish.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:r2-A",
        "description": "Chose ₹\\(14\\) overdrawn",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Applied both changes forward to the ending balance: \\(−11 + 9 + (−12) = −14\\).",
        "remediation": "Undo the net change of \\(−3\\) instead: \\(−11 − (−3) = −8\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:r2-C",
        "description": "Chose ₹\\(20\\) overdrawn",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid only the cancelled fee and left out the second fee: \\(−11 − 9 = −20\\).",
        "remediation": "Both changes must be undone: \\(−11 − (−3) = −8\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:r2-D",
        "description": "Chose ₹\\(1\\) in credit",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid only the added fee and left out the cancelled one: \\(−11 − (−12) = 1\\).",
        "remediation": "The two together make \\(−3\\): \\(−11 − (−3) = −8\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(3\\) on X, every \\(6\\) on Y. X's mark \\(6\\) steps above \\(−9\\) °C is how many steps above \\(−21\\) °C on Y?",
    "options": [
      {
        "text": "\\(6\\) steps above \\(−21\\) °C",
        "correct": false,
        "feedback": "Chose \\(6\\) steps above \\(−21\\) °C. Counted the labelled mark \\(−21\\) °C as one of the steps, \\(5 + 1 = 6\\), but the first step is the one above that mark.",
        "misconceptionId": "G6-ORIGIN:r3-A"
      },
      {
        "text": "\\(30\\) steps above \\(−21\\) °C",
        "correct": false,
        "feedback": "Chose \\(30\\) steps above \\(−21\\) °C. Used the gap itself as the number of steps, \\(30\\), without sharing it into steps of \\(6\\), but \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G6-RULE:r3-B"
      },
      {
        "text": "\\(5\\) steps above \\(−21\\) °C",
        "correct": true,
        "feedback": "Correct. X's mark is \\((−9) + 6 × 3 = 9\\); from \\(−21\\) to \\(9\\) is \\(30\\), and \\(30 ÷ 6 = 5\\) steps on Y."
      },
      {
        "text": "\\(2\\) steps above \\(−21\\) °C",
        "correct": false,
        "feedback": "Chose \\(2\\) steps above \\(−21\\) °C. Subtracted the magnitudes, \\(21 − 9 = 12\\) and \\(12 ÷ 6 = 2\\), but \\(−21\\) is below \\(0\\) and \\(9\\) is above it, so the gap is \\(30\\).",
        "misconceptionId": "G6-RULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the same mark on two lines with different step sizes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:r3-A",
        "description": "Chose \\(6\\) steps above \\(−21\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the labelled mark \\(−21\\) °C as one of the steps, \\(5 + 1 = 6\\), but the first step is the one above that mark.",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-RULE:r3-B",
        "description": "Chose \\(30\\) steps above \\(−21\\) °C",
        "rootCause": "Sequence Rule Misread — Used the gap itself as the number of steps, \\(30\\), without sharing it into steps of \\(6\\), but \\(30 ÷ 6 = 5\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:r3-D",
        "description": "Chose \\(2\\) steps above \\(−21\\) °C",
        "rootCause": "Sequence Rule Misread — Subtracted the magnitudes, \\(21 − 9 = 12\\) and \\(12 ÷ 6 = 2\\), but \\(−21\\) is below \\(0\\) and \\(9\\) is above it, so the gap is \\(30\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Three integers multiply to \\(120\\). Two are \\(5\\) and \\(−4\\). Find the third.",
    "options": [
      {
        "text": "the third integer is \\(−6\\)",
        "correct": true,
        "feedback": "Correct. First \\(5 × (−4) = −20\\). Then divide: \\(120 ÷ (−20) = −6\\). Check: \\(5 × (−4) × (−6) = 120\\)."
      },
      {
        "text": "the third integer is \\(140\\)",
        "correct": false,
        "feedback": "Chose the third integer is \\(140\\). Subtracted the known product from \\(120\\), \\(120 − (−20) = 140\\), instead of dividing by it. \\(120 ÷ (−20) = −6\\).",
        "misconceptionId": "G6-OPSWAP:r4-B"
      },
      {
        "text": "the third integer is \\(6\\)",
        "correct": false,
        "feedback": "Chose the third integer is \\(6\\). Treated \\(5 × (−4)\\) as \\(20\\) and found \\(120 ÷ 20 = 6\\). But the known pair multiplies to \\(−20\\), so the third is \\(120 ÷ (−20) = −6\\).",
        "misconceptionId": "G6-PAIRS:r4-C"
      },
      {
        "text": "the third integer is \\(−24\\)",
        "correct": false,
        "feedback": "Chose the third integer is \\(−24\\). Divided \\(120\\) by \\(5\\) only, \\(120 ÷ 5 = 24\\), then gave it the minus of \\(−4\\). The two known integers give \\(−20\\) together: \\(120 ÷ (−20) = −6\\).",
        "misconceptionId": "G6-SIGN:r4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r4-B",
        "description": "Chose the third integer is \\(140\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the known product from \\(120\\), \\(120 − (−20) = 140\\), instead of dividing by it.",
        "remediation": "\\(120 ÷ (−20) = −6\\)."
      },
      {
        "misconceptionId": "G6-PAIRS:r4-C",
        "description": "Chose the third integer is \\(6\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Treated \\(5 × (−4)\\) as \\(20\\) and found \\(120 ÷ 20 = 6\\).",
        "remediation": "But the known pair multiplies to \\(−20\\), so the third is \\(120 ÷ (−20) = −6\\)."
      },
      {
        "misconceptionId": "G6-SIGN:r4-D",
        "description": "Chose the third integer is \\(−24\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(120\\) by \\(5\\) only, \\(120 ÷ 5 = 24\\), then gave it the minus of \\(−4\\).",
        "remediation": "The two known integers give \\(−20\\) together: \\(120 ÷ (−20) = −6\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which list holds every integer between \\(−4\\) and \\(3\\)?",
    "options": [
      {
        "text": "\\(−3\\); \\(−2\\); \\(−1\\); \\(0\\); \\(1\\); \\(2\\)",
        "correct": true,
        "feedback": "Correct. Right of \\(−4\\) and left of \\(3\\) are \\(−3\\), \\(−2\\), \\(−1\\), \\(0\\), \\(1\\) and \\(2\\)."
      },
      {
        "text": "\\(−4\\); \\(−3\\); \\(−2\\); \\(−1\\); \\(0\\); \\(1\\); \\(2\\); \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\); \\(−3\\); \\(−2\\); \\(−1\\); \\(0\\); \\(1\\); \\(2\\); \\(3\\). Counted from one end to the other and kept both end values in the list. Strictly between leaves out \\(−4\\) and \\(3\\).",
        "misconceptionId": "G6-COUNT:r5-B"
      },
      {
        "text": "\\(0\\); \\(1\\); \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(1\\); \\(2\\). Listed only the numbers from \\(0\\) upward and left off the negative side. The numbers \\(−3\\), \\(−2\\) and \\(−1\\) also lie between \\(−4\\) and \\(3\\).",
        "misconceptionId": "G6-NEGATIVE:r5-C"
      },
      {
        "text": "\\(−3\\); \\(−2\\); \\(−1\\); \\(1\\); \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\); \\(−2\\); \\(−1\\); \\(1\\); \\(2\\). Wrote the numbers on both sides of \\(0\\) but left \\(0\\) out. Zero is an integer between \\(−4\\) and \\(3\\), so it belongs in the list.",
        "misconceptionId": "G6-REARRANGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the integers between two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r5-B",
        "description": "Chose \\(−4\\); \\(−3\\); \\(−2\\); \\(−1\\); \\(0\\); \\(1\\); \\(2\\); \\(3\\)",
        "rootCause": "Counting Off-By-One — Counted from one end to the other and kept both end values in the list.",
        "remediation": "Strictly between leaves out \\(−4\\) and \\(3\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r5-C",
        "description": "Chose \\(0\\); \\(1\\); \\(2\\)",
        "rootCause": "Negative Number Error (Temperature) — Listed only the numbers from \\(0\\) upward and left off the negative side.",
        "remediation": "The numbers \\(−3\\), \\(−2\\) and \\(−1\\) also lie between \\(−4\\) and \\(3\\)."
      },
      {
        "misconceptionId": "G6-REARRANGE:r5-D",
        "description": "Chose \\(−3\\); \\(−2\\); \\(−1\\); \\(1\\); \\(2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Wrote the numbers on both sides of \\(0\\) but left \\(0\\) out.",
        "remediation": "Zero is an integer between \\(−4\\) and \\(3\\), so it belongs in the list."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Ira: \\((−2) × (−3) × (−1) × (−5) × 4\\) is negative; Joy: positive. Who is right, and why?",
    "options": [
      {
        "text": "Joy: the last factor, \\(4\\), is positive, so the product is positive",
        "correct": false,
        "feedback": "Chose Joy: the last factor, \\(4\\), is positive, so the product is positive. Took the sign from the last factor, \\(4\\), which settles nothing alone; in this product four of the five factors are negative and one is positive; the shorter product \\((−2) × (−3) × (−1) × 4\\), with three negatives and the same last factor \\(4\\), gives \\((−2) × (−3) = 6\\), \\(6 × (−1) = −6\\), then \\((−6) × 4 = −24\\), which is negative.",
        "misconceptionId": "G6-SIGNRULE:r6-A"
      },
      {
        "text": "Joy: an even number of negative factors gives a positive product",
        "correct": true,
        "feedback": "Correct. Four of the five factors are negative, an even number, so the product is positive; in full, \\((−2) × (−3) = 6\\), \\(6 × (−1) = −6\\), \\((−6) × (−5) = 30\\), then \\(30 × 4 = 120\\)."
      },
      {
        "text": "Ira: any negative factor makes the whole product negative",
        "correct": false,
        "feedback": "Chose Ira: any negative factor makes the whole product negative. Took one negative factor as enough to make the product negative; but \\((−2) × (−3) = 6\\) is positive, and the sign depends on how many negatives there are: \\(6 × (−1) = −6\\), \\((−6) × (−5) = 30\\), then \\(30 × 4 = 120\\).",
        "misconceptionId": "G6-SIGNRULE:r6-C"
      },
      {
        "text": "Joy: the negatives outnumber the one positive factor, so the product is positive",
        "correct": false,
        "feedback": "Chose Joy: the negatives outnumber the one positive factor, so the product is positive. Compared the negative factors with the positive one and went with the majority; in this product four of the five factors are negative and one is positive, but the majority does not decide it: the shorter product \\((−2) × (−3) × (−1) × 4\\), with three negatives and one positive, gives \\((−2) × (−3) = 6\\), \\(6 × (−1) = −6\\), then \\((−6) × 4 = −24\\).",
        "misconceptionId": "G6-SIGNRULE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the sign of a product of four factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:r6-A",
        "description": "Chose Joy: the last factor, \\(4\\), is positive, so the product is positive",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the last factor, \\(4\\), which settles nothing alone; in this product four of the five factors are negative and one is positive; the shorter product \\((−2) × (−3) × (−1) × 4\\), with three negatives and the same last factor \\(4\\), gives \\((−2) × (−3) = 6\\), \\(6 × (−1) = −6\\), then \\((−6) × 4 = −24\\), which is negative.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r6-C",
        "description": "Chose Ira: any negative factor makes the whole product negative",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took one negative factor as enough to make the product negative; but \\((−2) × (−3) = 6\\) is positive, and the sign depends on how many negatives there are: \\(6 × (−1) = −6\\), \\((−6) × (−5) = 30\\), then \\(30 × 4 = 120\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r6-D",
        "description": "Chose Joy: the negatives outnumber the one positive factor, so the product is positive",
        "rootCause": "Sign Rule for Products and Quotients Confused — Compared the negative factors with the positive one and went with the majority; in this product four of the five factors are negative and one is positive, but the majority does not decide it: the shorter product \\((−2) × (−3) × (−1) × 4\\), with three negatives and one positive, gives \\((−2) × (−3) = 6\\), \\(6 × (−1) = −6\\), then \\((−6) × 4 = −24\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Write a debt of ₹\\(6\\) as an integer. Which is its opposite?",
    "options": [
      {
        "text": "a balance of \\(−\\)₹\\(6\\)",
        "correct": false,
        "feedback": "Chose a balance of \\(−\\)₹\\(6\\). Wrote the integer for the debt and stopped, keeping its sign. The opposite of \\(−\\)₹\\(6\\) is ₹\\(6\\).",
        "misconceptionId": "G6-SIGN:r7-A"
      },
      {
        "text": "a balance of ₹\\(12\\)",
        "correct": false,
        "feedback": "Chose a balance of ₹\\(12\\). Found the gap between \\(−6\\) and \\(6\\), which is \\(6 − (−6) = 12\\), instead of the opposite itself. The opposite is ₹\\(6\\).",
        "misconceptionId": "G6-RULE:r7-B"
      },
      {
        "text": "a balance of ₹\\(6\\)",
        "correct": true,
        "feedback": "Correct. A debt of ₹\\(6\\) is \\(−\\)₹\\(6\\); its opposite is the same distance on the other side of zero, ₹\\(6\\)."
      },
      {
        "text": "a balance of \\(−\\)₹\\(7\\)",
        "correct": false,
        "feedback": "Chose a balance of \\(−\\)₹\\(7\\). Moved one step further below zero from \\(−6\\) instead of crossing zero. The opposite is the same distance on the other side, ₹\\(6\\).",
        "misconceptionId": "G6-ACROSS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking the opposite of a depth.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r7-A",
        "description": "Chose a balance of \\(−\\)₹\\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the integer for the debt and stopped, keeping its sign.",
        "remediation": "The opposite of \\(−\\)₹\\(6\\) is ₹\\(6\\)."
      },
      {
        "misconceptionId": "G6-RULE:r7-B",
        "description": "Chose a balance of ₹\\(12\\)",
        "rootCause": "Sequence Rule Misread — Found the gap between \\(−6\\) and \\(6\\), which is \\(6 − (−6) = 12\\), instead of the opposite itself.",
        "remediation": "The opposite is ₹\\(6\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:r7-D",
        "description": "Chose a balance of \\(−\\)₹\\(7\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Moved one step further below zero from \\(−6\\) instead of crossing zero.",
        "remediation": "The opposite is the same distance on the other side, ₹\\(6\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Heights \\(−7\\); \\(9\\) and \\(−3\\) metres. How far apart are the highest and lowest?",
    "options": [
      {
        "text": "a gap of \\(9\\) metres",
        "correct": false,
        "feedback": "Chose a gap of \\(9\\) metres. Measured only from \\(0\\) to the highest and left out the lowest: \\(9 − 0 = 9\\). The lowest is \\(−7\\): \\(9 − (−7) = 16\\).",
        "misconceptionId": "G6-INCOMPLETE:r8-A"
      },
      {
        "text": "a gap of \\(19\\) metres",
        "correct": false,
        "feedback": "Chose a gap of \\(19\\) metres. Added the sizes of all three heights: \\(7 + 9 + 3 = 19\\). Only the highest and lowest count: \\(9 − (−7) = 16\\).",
        "misconceptionId": "G6-RULE:r8-B"
      },
      {
        "text": "a gap of \\(2\\) metres",
        "correct": false,
        "feedback": "Chose a gap of \\(2\\) metres. Subtracted \\(7\\) from \\(9\\) as if both heights were above zero: \\(9 − 7 = 2\\). They are on opposite sides, so the distances add: \\(9 + 7 = 16\\).",
        "misconceptionId": "G6-ACROSS:r8-C"
      },
      {
        "text": "a gap of \\(16\\) metres",
        "correct": true,
        "feedback": "Correct. Highest is \\(9\\) and lowest is \\(−7\\): \\(9 − (−7) = 16\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the gap between the highest and lowest of three readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r8-A",
        "description": "Chose a gap of \\(9\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Measured only from \\(0\\) to the highest and left out the lowest: \\(9 − 0 = 9\\).",
        "remediation": "The lowest is \\(−7\\): \\(9 − (−7) = 16\\)."
      },
      {
        "misconceptionId": "G6-RULE:r8-B",
        "description": "Chose a gap of \\(19\\) metres",
        "rootCause": "Sequence Rule Misread — Added the sizes of all three heights: \\(7 + 9 + 3 = 19\\).",
        "remediation": "Only the highest and lowest count: \\(9 − (−7) = 16\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:r8-C",
        "description": "Chose a gap of \\(2\\) metres",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(7\\) from \\(9\\) as if both heights were above zero: \\(9 − 7 = 2\\).",
        "remediation": "They are on opposite sides, so the distances add: \\(9 + 7 = 16\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Stops every \\(3\\) floors. How far is a lift \\(4\\) stops below floor \\(0\\)?",
    "options": [
      {
        "text": "\\(12\\) floors from floor \\(0\\)",
        "correct": true,
        "feedback": "Correct. Each stop is \\(3\\) floors, so four stops are \\(4 × 3 = 12\\) floors from floor \\(0\\)."
      },
      {
        "text": "\\(9\\) floors from floor \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) floors from floor \\(0\\). Left out the first stop, \\(3 × 3 = 9\\), but all four stops count.",
        "misconceptionId": "G6-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(−12\\) floors from floor \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\) floors from floor \\(0\\). Wrote the distance with a minus sign because the lift is below floor \\(0\\), but a distance has no sign: it is \\(12\\) floors.",
        "misconceptionId": "G6-SIGNRULE:r9-C"
      },
      {
        "text": "\\(15\\) floors from floor \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) floors from floor \\(0\\). Counted floor \\(0\\) as a stop too, so five stops, \\(5 × 3 = 15\\), but the first stop is below floor \\(0\\).",
        "misconceptionId": "G6-COUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning steps from zero into a distance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-B",
        "description": "Chose \\(9\\) floors from floor \\(0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the first stop, \\(3 × 3 = 9\\), but all four stops count.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r9-C",
        "description": "Chose \\(−12\\) floors from floor \\(0\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Wrote the distance with a minus sign because the lift is below floor \\(0\\), but a distance has no sign: it is \\(12\\) floors.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-COUNT:r9-D",
        "description": "Chose \\(15\\) floors from floor \\(0\\)",
        "rootCause": "Counting Off-By-One — Counted floor \\(0\\) as a stop too, so five stops, \\(5 × 3 = 15\\), but the first stop is below floor \\(0\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Rate \\(−4\\) metres a minute, time \\(−9\\) minutes. Change in height?",
    "options": [
      {
        "text": "\\(32\\) metres",
        "correct": false,
        "feedback": "Chose \\(32\\) metres. Counted \\(8\\) minutes instead of \\(9\\), \\(4 × 8 = 32\\), so one minute was left out. The time is \\(9\\) minutes: \\((−4) × (−9) = 36\\).",
        "misconceptionId": "G6-TIME:r10-A"
      },
      {
        "text": "\\(5\\) metres",
        "correct": false,
        "feedback": "Chose \\(5\\) metres. Found the gap between the numbers, \\(9 − 4 = 5\\), instead of multiplying. \\((−4) × (−9) = 36\\).",
        "misconceptionId": "G6-OPSWAP:r10-B"
      },
      {
        "text": "\\(36\\) metres",
        "correct": true,
        "feedback": "Correct. Change = rate × time, and two negatives give a positive: \\((−4) × (−9) = 36\\)."
      },
      {
        "text": "\\(−36\\) metres",
        "correct": false,
        "feedback": "Chose \\(−36\\) metres. Multiplied the magnitudes and kept a minus, as if two negatives made a negative. Two negative factors make a positive: \\((−4) × (−9) = 36\\).",
        "misconceptionId": "G6-SIGNRULE:r10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TIME:r10-A",
        "description": "Chose \\(32\\) metres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(8\\) minutes instead of \\(9\\), \\(4 × 8 = 32\\), so one minute was left out.",
        "remediation": "The time is \\(9\\) minutes: \\((−4) × (−9) = 36\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r10-B",
        "description": "Chose \\(5\\) metres",
        "rootCause": "Wrong Operation Substituted — Found the gap between the numbers, \\(9 − 4 = 5\\), instead of multiplying.",
        "remediation": "\\((−4) × (−9) = 36\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r10-D",
        "description": "Chose \\(−36\\) metres",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the magnitudes and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative factors make a positive: \\((−4) × (−9) = 36\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which chain is true?",
    "options": [
      {
        "text": "\\(0 &lt; −2 &lt; −9\\)",
        "correct": false,
        "feedback": "Chose \\(0 &lt; −2 &lt; −9\\). Wrote the numbers from greatest to least but used the sign for least to greatest. Each \\(&lt;\\) must point from the lesser number to the greater, so \\(−9\\) comes first.",
        "misconceptionId": "G6-SIGN:r11-A"
      },
      {
        "text": "\\(−9 &lt; −2 &lt; 0\\)",
        "correct": true,
        "feedback": "Correct. Left to right on the line the order is \\(−9\\), then \\(−2\\), then \\(0\\), so \\(−9 &lt; −2 &lt; 0\\)."
      },
      {
        "text": "\\(−9 &lt; 0 &lt; −2\\)",
        "correct": false,
        "feedback": "Chose \\(−9 &lt; 0 &lt; −2\\). Judged \\(0\\) against \\(−2\\) by size with the sign ignored, so \\(0\\) looked less. Zero lies to the right of \\(−2\\), so \\(−2 &lt; 0\\) and the chain breaks.",
        "misconceptionId": "G6-SIGN:r11-C"
      },
      {
        "text": "\\(−2 &lt; −9 &lt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(−2 &lt; −9 &lt; 0\\). Read the first pair by digits, \\(2\\) before \\(9\\), and kept the order. The number \\(−9\\) lies to the left of \\(−2\\), so \\(−9 &lt; −2\\).",
        "misconceptionId": "G6-PAIRS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the true greater-than or less-than statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r11-A",
        "description": "Chose \\(0 &lt; −2 &lt; −9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the numbers from greatest to least but used the sign for least to greatest.",
        "remediation": "Each \\(&lt;\\) must point from the lesser number to the greater, so \\(−9\\) comes first."
      },
      {
        "misconceptionId": "G6-SIGN:r11-C",
        "description": "Chose \\(−9 &lt; 0 &lt; −2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Judged \\(0\\) against \\(−2\\) by size with the sign ignored, so \\(0\\) looked less.",
        "remediation": "Zero lies to the right of \\(−2\\), so \\(−2 &lt; 0\\) and the chain breaks."
      },
      {
        "misconceptionId": "G6-PAIRS:r11-D",
        "description": "Chose \\(−2 &lt; −9 &lt; 0\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the first pair by digits, \\(2\\) before \\(9\\), and kept the order.",
        "remediation": "The number \\(−9\\) lies to the left of \\(−2\\), so \\(−9 &lt; −2\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Multiply a score by \\(−2\\), then add \\(6\\), to get \\(−8\\). Score?",
    "options": [
      {
        "text": "a starting score of \\(1\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(1\\) points. Undid the addition by adding \\(6\\) again, \\((−8) + 6 = −2\\), then divided, \\((−2) ÷ (−2) = 1\\); undoing an addition means subtracting, \\((−8) − 6 = −14\\).",
        "misconceptionId": "G6-SUBNEG:r12-A"
      },
      {
        "text": "a starting score of \\(−2\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(−2\\) points. Divided \\(−8\\) by \\(−2\\) first, \\((−8) ÷ (−2) = 4\\), then took off \\(6\\), \\(4 − 6 = −2\\); undo the steps in reverse order, \\((−8) − 6 = −14\\) and then \\((−14) ÷ (−2) = 7\\).",
        "misconceptionId": "G6-SUBNEG:r12-B"
      },
      {
        "text": "a starting score of \\(−7\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(−7\\) points. Undid the addition, \\((−8) − 6 = −14\\), then divided and kept a negative, \\((−14) ÷ 2 = −7\\); dividing by \\(−2\\) gives a positive, \\((−14) ÷ (−2) = 7\\).",
        "misconceptionId": "G6-NEGATIVE:r12-C"
      },
      {
        "text": "a starting score of \\(7\\) points",
        "correct": true,
        "feedback": "Correct. Undo the addition: \\((−8) − 6 = −14\\); undo the multiplication: \\((−14) ÷ (−2) = 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through two moves to a starting number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:r12-A",
        "description": "Chose a starting score of \\(1\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid the addition by adding \\(6\\) again, \\((−8) + 6 = −2\\), then divided, \\((−2) ÷ (−2) = 1\\); undoing an addition means subtracting, \\((−8) − 6 = −14\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G6-SUBNEG:r12-B",
        "description": "Chose a starting score of \\(−2\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Divided \\(−8\\) by \\(−2\\) first, \\((−8) ÷ (−2) = 4\\), then took off \\(6\\), \\(4 − 6 = −2\\); undo the steps in reverse order, \\((−8) − 6 = −14\\) and then \\((−14) ÷ (−2) = 7\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r12-C",
        "description": "Chose a starting score of \\(−7\\) points",
        "rootCause": "Negative Number Error (Temperature) — Undid the addition, \\((−8) − 6 = −14\\), then divided and kept a negative, \\((−14) ÷ 2 = −7\\); dividing by \\(−2\\) gives a positive, \\((−14) ÷ (−2) = 7\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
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
  title: "Integers — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Where negative numbers come from, integers on the number line, comparing and ordering, adding and subtracting, multiplying and dividing, and mixed multi-step integer problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, moving between positive and negative, estimating with signed numbers, and testing whether a statement about integers is always true. Many questions join two ideas, so write your working before you choose. It is untimed. A negative number is written with a minus sign in front of it, like −5, and when it sits inside a calculation it is put in brackets, like 7 + (−4).</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
