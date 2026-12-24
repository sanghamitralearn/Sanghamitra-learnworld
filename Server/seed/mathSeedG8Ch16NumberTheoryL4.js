// Number Theory — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-squares-cubes-general-form-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch16NumberTheoryL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-16-number-theory";
const CHAPTER_NAME = "Number Theory";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Square numbers",
  "C2": "Square roots",
  "C3": "Cubes and cube roots",
  "C4": "Numbers in general form",
  "C5": "Divisibility by reasoning",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "tier": "H",
    "question": "Multiply \\(735\\) by the smallest number to give a perfect square divisible by \\(4\\).",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 5 × 7 × 7 = 735\\), so the single primes \\(3\\) and \\(5\\) need partners: \\(15\\) makes a square. A square divisible by \\(4\\) also needs \\(2 × 2\\), so multiply by \\(3 × 5 × 2 × 2 = 60\\)."
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Multiplied by every prime, \\(3 × 5 × 7 = 105\\), including the \\(7\\) that is already paired. \\(735 × 105 = 77\\,175\\) lies between \\(277 × 277 = 76\\,729\\) and \\(278 × 278 = 77\\,284\\), so it is not a square.",
        "misconceptionId": "G8-PRIME:w1-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied by \\(15 × 2 = 30\\) to bring in a \\(2\\), but the \\(2\\) then stands single. \\(735 × 30 = 22\\,050\\) lies between \\(148 × 148 = 21\\,904\\) and \\(149 × 149 = 22\\,201\\), so it is not a square.",
        "misconceptionId": "G8-ROOT:w1-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied by \\(3 × 5 = 15\\) and stopped. \\(735 × 15 = 11\\,025 = 105 × 105\\) is a square, but it is odd, so it is not divisible by \\(4\\).",
        "misconceptionId": "G8-MULTISTEP:w1-D"
      }
    ],
    "retryHint": "Write \\(735\\) as a product of prime numbers first.",
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:w1-B",
        "description": "Chose \\(105\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied by every prime, \\(3 × 5 × 7 = 105\\), including the \\(7\\) that is already paired.",
        "remediation": "\\(735 × 105 = 77\\,175\\) lies between \\(277 × 277 = 76\\,729\\) and \\(278 × 278 = 77\\,284\\), so it is not a square."
      },
      {
        "misconceptionId": "G8-ROOT:w1-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(15 × 2 = 30\\) to bring in a \\(2\\), but the \\(2\\) then stands single.",
        "remediation": "\\(735 × 30 = 22\\,050\\) lies between \\(148 × 148 = 21\\,904\\) and \\(149 × 149 = 22\\,201\\), so it is not a square."
      },
      {
        "misconceptionId": "G8-MULTISTEP:w1-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied by \\(3 × 5 = 15\\) and stopped.",
        "remediation": "\\(735 × 15 = 11\\,025 = 105 × 105\\) is a square, but it is odd, so it is not divisible by \\(4\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "tier": "H",
    "question": "A two-digit number exceeds its reverse by a multiple of \\(5\\). Find the difference.",
    "options": [
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Took the difference to be a multiple of \\(11\\) and used \\(5 × 11 = 55\\). The difference of a number and its reverse is not built from \\(11\\), and \\(55\\) cannot be \\(9\\) times a digit difference.",
        "misconceptionId": "G8-MULTIPLES:w2-A"
      },
      {
        "text": "\\(45\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(9(a − b)\\), a multiple of \\(9\\) up to \\(81\\), and it is also a multiple of \\(5\\). Among \\(9\\), \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\), \\(63\\), \\(72\\) and \\(81\\) only \\(45\\) is a multiple of \\(5\\); for example \\(61 − 16 = 45\\)."
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Wrote the difference as \\(9(a + b)\\) with \\(a + b = 10\\), so \\(9 × 10 = 90\\). The difference is \\(9(a − b)\\) with \\(a − b\\) at most \\(9\\), so it is at most \\(81\\).",
        "misconceptionId": "G8-OTHER:w2-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Took the smallest two-digit multiple of \\(5\\) and ignored that the difference must be a multiple of \\(9\\). \\(10 ÷ 9\\) is not a whole number.",
        "misconceptionId": "G8-MULTIPLES:w2-D"
      }
    ],
    "retryHint": "Try one or two numbers with their reverses and look at what each difference has in common.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:w2-A",
        "description": "Chose \\(55\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the difference to be a multiple of \\(11\\) and used \\(5 × 11 = 55\\).",
        "remediation": "The difference of a number and its reverse is not built from \\(11\\), and \\(55\\) cannot be \\(9\\) times a digit difference."
      },
      {
        "misconceptionId": "G8-OTHER:w2-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Wrote the difference as \\(9(a + b)\\) with \\(a + b = 10\\), so \\(9 × 10 = 90\\).",
        "remediation": "The difference is \\(9(a − b)\\) with \\(a − b\\) at most \\(9\\), so it is at most \\(81\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:w2-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the smallest two-digit multiple of \\(5\\) and ignored that the difference must be a multiple of \\(9\\).",
        "remediation": "\\(10 ÷ 9\\) is not a whole number."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "H",
    "question": "How many whole numbers are larger than \\(\\sqrt{182.25}\\) but smaller than \\(182.25\\)?",
    "options": [
      {
        "text": "\\(168\\)",
        "correct": false,
        "feedback": "Chose \\(168\\). Subtracted \\(182 − 14 = 168\\) and forgot to count both ends, so one whole number was missed.",
        "misconceptionId": "G8-MULTISTEP:w3-A"
      },
      {
        "text": "\\(170\\)",
        "correct": false,
        "feedback": "Chose \\(170\\). Started the count at \\(13\\), which is below \\(13.5\\), so \\(182 − 13 + 1 = 170\\) includes one number too many.",
        "misconceptionId": "G8-OTHER:w3-B"
      },
      {
        "text": "\\(169\\)",
        "correct": true,
        "feedback": "Correct. \\(13.5 × 13.5 = 182.25\\), so \\(\\sqrt{182.25} = 13.5\\). The whole numbers from \\(14\\) to \\(182\\) number \\(182 − 14 + 1 = 169\\)."
      },
      {
        "text": "\\(181\\)",
        "correct": false,
        "feedback": "Chose \\(181\\). Read the root as \\(1.35\\), with the decimal point misplaced, and counted from \\(2\\) to \\(182\\): \\(182 − 2 + 1 = 181\\). The root is \\(13.5\\).",
        "misconceptionId": "G8-ROOT:w3-D"
      }
    ],
    "retryHint": "Find the root of \\(182.25\\) first, then list the first and last whole numbers that fit between the two values.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:w3-A",
        "description": "Chose \\(168\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Subtracted \\(182 − 14 = 168\\) and forgot to count both ends, so one whole number was missed.",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G8-OTHER:w3-B",
        "description": "Chose \\(170\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Started the count at \\(13\\), which is below \\(13.5\\), so \\(182 − 13 + 1 = 170\\) includes one number too many.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-ROOT:w3-D",
        "description": "Chose \\(181\\)",
        "rootCause": "Square and Cube Roots Confused — Read the root as \\(1.35\\), with the decimal point misplaced, and counted from \\(2\\) to \\(182\\): \\(182 − 2 + 1 = 181\\).",
        "remediation": "The root is \\(13.5\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "S",
    "question": "What remainder does \\(1\\,000\\) leave when divided by \\(8\\)?",
    "options": [
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Carried over the pattern for \\(9\\), where \\(1\\,000\\) leaves remainder \\(1\\); but \\(8 × 125 = 1\\,000\\), so nothing is left over on division by \\(8\\).",
        "misconceptionId": "G8-REMAINDER:w4-A"
      },
      {
        "text": "remainder \\(8\\)",
        "correct": false,
        "feedback": "Chose remainder \\(8\\). Gave the divisor as the remainder; a remainder on division by \\(8\\) is less than \\(8\\), and \\(8 × 125 = 1\\,000\\) leaves nothing.",
        "misconceptionId": "G8-REMAINDER:w4-B"
      },
      {
        "text": "remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose remainder \\(4\\). Found the remainder for \\(100\\) instead of \\(1\\,000\\), since \\(8 × 12 = 96\\) and \\(100 − 96 = 4\\); for \\(1\\,000\\) the working is \\(8 × 125 = 1\\,000\\).",
        "misconceptionId": "G8-REMAINDER:w4-C"
      },
      {
        "text": "remainder \\(0\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 125 = 1\\,000\\), so \\(1\\,000\\) divides exactly by \\(8\\) and the remainder is \\(0\\)."
      }
    ],
    "retryHint": "Work out how many 8s fit into \\(1\\,000\\), and see whether anything is left.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:w4-A",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Carried over the pattern for \\(9\\), where \\(1\\,000\\) leaves remainder \\(1\\); but \\(8 × 125 = 1\\,000\\), so nothing is left over on division by \\(8\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-REMAINDER:w4-B",
        "description": "Chose remainder \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Gave the divisor as the remainder; a remainder on division by \\(8\\) is less than \\(8\\), and \\(8 × 125 = 1\\,000\\) leaves nothing.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-REMAINDER:w4-C",
        "description": "Chose remainder \\(4\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Found the remainder for \\(100\\) instead of \\(1\\,000\\), since \\(8 × 12 = 96\\) and \\(100 − 96 = 4\\); for \\(1\\,000\\) the working is \\(8 × 125 = 1\\,000\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "tier": "H",
    "question": "Find the cube that equals the sum of the odd numbers from \\(183\\) to \\(209\\).",
    "options": [
      {
        "text": "\\(196\\)",
        "correct": false,
        "feedback": "Chose \\(196\\). Averaged \\(183 + 209 = 392\\) and \\(392 ÷ 2 = 196\\), which is the middle number, not the sum of all of them.",
        "misconceptionId": "G8-DEGREE:w5-A"
      },
      {
        "text": "\\(2\\,926\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,926\\). Multiplied \\(14 × 209 = 2\\,926\\), using the last number for every term. The numbers start at \\(183\\), so the average \\(196\\) is the right size: \\(14 × 196 = 2\\,744\\).",
        "misconceptionId": "G8-PARTIAL:w5-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Counted the \\(14\\) numbers and stopped there. That is the cube root, since \\(14 × 14 × 14 = 2\\,744\\) is the cube itself.",
        "misconceptionId": "G8-COUNT:w5-C"
      },
      {
        "text": "\\(2\\,744\\)",
        "correct": true,
        "feedback": "Correct. \\(209 − 183 = 26\\), and \\(26 ÷ 2 = 13\\) gaps, so there are \\(14\\) numbers, and they add to \\(14 × 14 × 14 = 2\\,744\\)."
      }
    ],
    "retryHint": "Count how many odd numbers the list holds, counting both the first and the last.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:w5-A",
        "description": "Chose \\(196\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Averaged \\(183 + 209 = 392\\) and \\(392 ÷ 2 = 196\\), which is the middle number, not the sum of all of them.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G8-PARTIAL:w5-B",
        "description": "Chose \\(2\\,926\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied \\(14 × 209 = 2\\,926\\), using the last number for every term.",
        "remediation": "The numbers start at \\(183\\), so the average \\(196\\) is the right size: \\(14 × 196 = 2\\,744\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w5-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(14\\) numbers and stopped there.",
        "remediation": "That is the cube root, since \\(14 × 14 × 14 = 2\\,744\\) is the cube itself."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "tier": "H",
    "question": "Which of these is a perfect cube that \\(121\\) divides?",
    "options": [
      {
        "text": "\\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\). Checked only the cube, \\(10 × 10 × 10 = 1\\,000\\), but \\(121 × 8 = 968\\) and \\(121 × 9 = 1\\,089\\), so \\(121\\) does not divide it.",
        "misconceptionId": "G8-ROOT:w6-A"
      },
      {
        "text": "\\(1\\,331\\)",
        "correct": true,
        "feedback": "Correct. \\(11 × 11 × 11 = 1\\,331\\) is a cube, and \\(1\\,331 ÷ 121 = 11\\), so \\(121\\) divides it."
      },
      {
        "text": "\\(3\\,267\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,267\\). Checked only the division, \\(121 × 27 = 3\\,267\\), but \\(3\\,267 = 3 × 3 × 3 × 11 × 11\\) has only two 11s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:w6-C"
      },
      {
        "text": "\\(14\\,641\\)",
        "correct": false,
        "feedback": "Chose \\(14\\,641\\). Checked only the division, \\(121 × 121 = 14\\,641\\), but \\(14\\,641 = 11 × 11 × 11 × 11\\) has four 11s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:w6-D"
      }
    ],
    "retryHint": "Write \\(121\\) as a product of primes and see how many of each prime a cube needs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:w6-A",
        "description": "Chose \\(1\\,000\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only the cube, \\(10 × 10 × 10 = 1\\,000\\), but \\(121 × 8 = 968\\) and \\(121 × 9 = 1\\,089\\), so \\(121\\) does not divide it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w6-C",
        "description": "Chose \\(3\\,267\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only the division, \\(121 × 27 = 3\\,267\\), but \\(3\\,267 = 3 × 3 × 3 × 11 × 11\\) has only two 11s, so it is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w6-D",
        "description": "Chose \\(14\\,641\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only the division, \\(121 × 121 = 14\\,641\\), but \\(14\\,641 = 11 × 11 × 11 × 11\\) has four 11s, so it is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "H",
    "question": "A perfect square between \\(11\\,500\\) and \\(11\\,900\\) ends in \\(4\\). Find its square root.",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": true,
        "feedback": "Correct. The roots between \\(11\\,500\\) and \\(11\\,900\\) are \\(108\\) and \\(109\\), since \\(107 × 107 = 11\\,449\\) and \\(110 × 110 = 12\\,100\\). Of these only \\(108\\) gives a square ending in \\(4\\): \\(108 × 108 = 11\\,664\\)."
      },
      {
        "text": "\\(107\\)",
        "correct": false,
        "feedback": "Chose \\(107\\). Rounded the root of \\(11\\,500\\) to \\(107\\) and ignored the last digit \\(4\\). But \\(107 × 107 = 11\\,449\\) ends in \\(9\\) and is below \\(11\\,500\\). The root is \\(108\\), and \\(108 × 108 = 11\\,664\\).",
        "misconceptionId": "G8-DIVRULE:w7-B"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Took a root whose square ends in \\(4\\), but \\(112 × 112 = 12\\,544\\) is above \\(11\\,900\\), outside the range. The root in range is \\(108\\), and \\(108 × 108 = 11\\,664\\).",
        "misconceptionId": "G8-ROOT:w7-C"
      },
      {
        "text": "\\(109\\)",
        "correct": false,
        "feedback": "Chose \\(109\\). Rounded the root of \\(11\\,900\\) to \\(109\\) and ignored the last digit \\(4\\). But \\(109 × 109 = 11\\,881\\) ends in \\(1\\). The root is \\(108\\), and \\(108 × 108 = 11\\,664\\).",
        "misconceptionId": "G8-DIVRULE:w7-D"
      }
    ],
    "retryHint": "Find roughly where the roots of \\(11\\,500\\) and \\(11\\,900\\) lie, then square the whole numbers between them.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w7-B",
        "description": "Chose \\(107\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Rounded the root of \\(11\\,500\\) to \\(107\\) and ignored the last digit \\(4\\).",
        "remediation": "But \\(107 × 107 = 11\\,449\\) ends in \\(9\\) and is below \\(11\\,500\\). The root is \\(108\\), and \\(108 × 108 = 11\\,664\\)."
      },
      {
        "misconceptionId": "G8-ROOT:w7-C",
        "description": "Chose \\(112\\)",
        "rootCause": "Square and Cube Roots Confused — Took a root whose square ends in \\(4\\), but \\(112 × 112 = 12\\,544\\) is above \\(11\\,900\\), outside the range.",
        "remediation": "The root in range is \\(108\\), and \\(108 × 108 = 11\\,664\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:w7-D",
        "description": "Chose \\(109\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Rounded the root of \\(11\\,900\\) to \\(109\\) and ignored the last digit \\(4\\).",
        "remediation": "But \\(109 × 109 = 11\\,881\\) ends in \\(1\\). The root is \\(108\\), and \\(108 × 108 = 11\\,664\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "H",
    "question": "A two-digit multiple of \\(13\\) is written twice. Which always divides the result?",
    "options": [
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Multiplied \\(13\\) by \\(11\\), a rule from reversing digits. Writing \\(26\\) twice gives \\(2\\,626\\), and \\(143 × 18 = 2\\,574\\) while \\(143 × 19 = 2\\,717\\), so \\(143\\) does not divide it.",
        "misconceptionId": "G8-TABLES:w8-A"
      },
      {
        "text": "\\(114\\)",
        "correct": false,
        "feedback": "Chose \\(114\\). Added \\(13\\) and \\(101\\) instead of multiplying them. Writing \\(26\\) twice gives \\(2\\,626\\), and \\(114 × 23 = 2\\,622\\), so \\(114\\) does not divide it.",
        "misconceptionId": "G8-OPSWAP:w8-B"
      },
      {
        "text": "\\(1\\,313\\)",
        "correct": true,
        "feedback": "Correct. A two-digit number ab written twice is \\(101 × ab\\). With ab a multiple of \\(13\\), \\(101 × 13 = 1\\,313\\) always divides it: \\(2\\,626 = 1\\,313 × 2\\)."
      },
      {
        "text": "\\(1\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,001\\). Used \\(1\\,001\\), the factor for a three-digit number written twice. Writing \\(26\\) twice gives \\(2\\,626\\), which is not a multiple of \\(1\\,001\\), since \\(1\\,001 × 2 = 2\\,002\\).",
        "misconceptionId": "G8-FACTORS:w8-D"
      }
    ],
    "retryHint": "Write the doubled-up number as a sum of two place-value parts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TABLES:w8-A",
        "description": "Chose \\(143\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(13\\) by \\(11\\), a rule from reversing digits.",
        "remediation": "Writing \\(26\\) twice gives \\(2\\,626\\), and \\(143 × 18 = 2\\,574\\) while \\(143 × 19 = 2\\,717\\), so \\(143\\) does not divide it."
      },
      {
        "misconceptionId": "G8-OPSWAP:w8-B",
        "description": "Chose \\(114\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(13\\) and \\(101\\) instead of multiplying them.",
        "remediation": "Writing \\(26\\) twice gives \\(2\\,626\\), and \\(114 × 23 = 2\\,622\\), so \\(114\\) does not divide it."
      },
      {
        "misconceptionId": "G8-FACTORS:w8-D",
        "description": "Chose \\(1\\,001\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used \\(1\\,001\\), the factor for a three-digit number written twice.",
        "remediation": "Writing \\(26\\) twice gives \\(2\\,626\\), which is not a multiple of \\(1\\,001\\), since \\(1\\,001 × 2 = 2\\,002\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "tier": "S",
    "question": "Exactly one of these numbers is a perfect square. Which is it?",
    "options": [
      {
        "text": "\\(5\\,185\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,185\\). Looked only at the last digit \\(5\\), which a square can end in, and accepted it. But \\(72 × 72 = 5\\,184\\) and \\(73 × 73 = 5\\,329\\), so \\(5\\,185\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-A"
      },
      {
        "text": "\\(5\\,121\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,121\\). Looked only at the last digit \\(1\\), which a square can end in, and accepted it. But \\(71 × 71 = 5\\,041\\) and \\(72 × 72 = 5\\,184\\), so \\(5\\,121\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-B"
      },
      {
        "text": "\\(5\\,176\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,176\\). Looked only at the last digit \\(6\\), which a square can end in, and accepted it. But \\(71 × 71 = 5\\,041\\) and \\(72 × 72 = 5\\,184\\), so \\(5\\,176\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-C"
      },
      {
        "text": "\\(5\\,184\\)",
        "correct": true,
        "feedback": "Correct. \\(72 × 72 = 5\\,184\\), so \\(5\\,184\\) is a perfect square."
      }
    ],
    "backward": "Squares and square roots of numbers, from Stage 8, 8Ni.06; four-digit squares are extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d1-A",
        "description": "Chose \\(5\\,185\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(5\\), which a square can end in, and accepted it.",
        "remediation": "But \\(72 × 72 = 5\\,184\\) and \\(73 × 73 = 5\\,329\\), so \\(5\\,185\\) falls between two squares."
      },
      {
        "misconceptionId": "G8-DIVRULE:d1-B",
        "description": "Chose \\(5\\,121\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(1\\), which a square can end in, and accepted it.",
        "remediation": "But \\(71 × 71 = 5\\,041\\) and \\(72 × 72 = 5\\,184\\), so \\(5\\,121\\) falls between two squares."
      },
      {
        "misconceptionId": "G8-DIVRULE:d1-C",
        "description": "Chose \\(5\\,176\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(6\\), which a square can end in, and accepted it.",
        "remediation": "But \\(71 × 71 = 5\\,041\\) and \\(72 × 72 = 5\\,184\\), so \\(5\\,176\\) falls between two squares."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "tier": "C",
    "question": "Find \\(100a + 10b + c\\) when \\(a = 5\\), \\(b = 0\\) and \\(a + b + c = 12\\).",
    "options": [
      {
        "text": "\\(507\\)",
        "correct": true,
        "feedback": "Correct. From \\(a + b + c = 12\\) we get \\(c = 12 − 5 − 0 = 7\\), so \\(100a + 10b + c = 100 × 5 + 10 × 0 + 7 = 500 + 0 + 7 = 507\\)."
      },
      {
        "text": "\\(570\\)",
        "correct": false,
        "feedback": "Chose \\(570\\). Put c in the tens place and b in the units place. The \\(c = 7\\) is the units digit: \\(100 × 5 + 10 × 0 + 7 = 507\\).",
        "misconceptionId": "G8-PLACEVALUE:d2-B"
      },
      {
        "text": "\\(512\\)",
        "correct": false,
        "feedback": "Chose \\(512\\). Used the total \\(12\\) as the value of c instead of finding c. Since \\(5 + 0 + c = 12\\), \\(c = 7\\), and \\(100 × 5 + 10 × 0 + 7 = 507\\).",
        "misconceptionId": "G8-WRONGOP:d2-C"
      },
      {
        "text": "\\(705\\)",
        "correct": false,
        "feedback": "Chose \\(705\\). Wrote the digits in reverse order, with c in the hundreds place and a in the units place. The hundreds digit is \\(a = 5\\): \\(100 × 5 + 10 × 0 + 7 = 507\\).",
        "misconceptionId": "G8-PLACEVALUE:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:d2-B",
        "description": "Chose \\(570\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put c in the tens place and b in the units place.",
        "remediation": "The \\(c = 7\\) is the units digit: \\(100 × 5 + 10 × 0 + 7 = 507\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-C",
        "description": "Chose \\(512\\)",
        "rootCause": "Wrong Operation Substituted — Used the total \\(12\\) as the value of c instead of finding c.",
        "remediation": "Since \\(5 + 0 + c = 12\\), \\(c = 7\\), and \\(100 × 5 + 10 × 0 + 7 = 507\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:d2-D",
        "description": "Chose \\(705\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the digits in reverse order, with c in the hundreds place and a in the units place.",
        "remediation": "The hundreds digit is \\(a = 5\\): \\(100 × 5 + 10 × 0 + 7 = 507\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "C",
    "question": "\\(625\\) is the product of four equal prime numbers. What is its square root?",
    "options": [
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Divided once, \\(625 ÷ 5 = 125\\), and stopped, but \\(125\\) is not the root. Use all four 5s, then keep half of them.",
        "misconceptionId": "G8-ROOT:d3-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. The prime is \\(5\\), because \\(5 × 5 × 5 × 5 = 625\\). Keep one \\(5\\) from each pair: \\(5 × 5 = 25\\), so \\(\\sqrt{625} = 25\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the four 5s, \\(5 + 5 + 5 + 5 = 20\\), instead of multiplying the two that are kept. The right working is \\(5 × 5 = 25\\).",
        "misconceptionId": "G8-OPSWAP:d3-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Totalled three of the 5s, \\(5 + 5 + 5 = 15\\), rather than multiplying a pair of them, which gives \\(5 × 5 = 25\\).",
        "misconceptionId": "G8-WRONGQ:d3-D"
      }
    ],
    "backward": "8Ni.06 covers squares and square roots of numbers, from Stage 8; taking the root through prime factors is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d3-A",
        "description": "Chose \\(125\\)",
        "rootCause": "Square and Cube Roots Confused — Divided once, \\(625 ÷ 5 = 125\\), and stopped, but \\(125\\) is not the root.",
        "remediation": "Use all four 5s, then keep half of them."
      },
      {
        "misconceptionId": "G8-OPSWAP:d3-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Added the four 5s, \\(5 + 5 + 5 + 5 = 20\\), instead of multiplying the two that are kept.",
        "remediation": "The right working is \\(5 × 5 = 25\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d3-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Value Reported — Totalled three of the 5s, \\(5 + 5 + 5 = 15\\), rather than multiplying a pair of them, which gives \\(5 × 5 = 25\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "S",
    "question": "Which of these numbers is divisible by \\(11\\)?",
    "options": [
      {
        "text": "\\(43\\,078\\)",
        "correct": false,
        "feedback": "Chose \\(43\\,078\\). Added all the digits, \\(4 + 3 + 0 + 7 + 8 = 22\\), a multiple of \\(11\\); but \\(11\\) needs alternate digits, and these give \\(8 + 0 + 4 = 12\\) against \\(7 + 3 = 10\\), a difference of \\(2\\).",
        "misconceptionId": "G8-DIVRULE:d4-A"
      },
      {
        "text": "\\(32\\,260\\)",
        "correct": false,
        "feedback": "Chose \\(32\\,260\\). Saw the repeated 2s and linked them to \\(11\\), as in \\(22\\) and \\(33\\); the alternate digits give \\(0 + 2 + 3 = 5\\) and \\(6 + 2 = 8\\), a difference of \\(3\\), not \\(0\\).",
        "misconceptionId": "G8-DIVRULE:d4-B"
      },
      {
        "text": "\\(41\\,932\\)",
        "correct": true,
        "feedback": "Correct. The alternate digits give \\(2 + 9 + 4 = 15\\) and \\(3 + 1 = 4\\), and \\(15 − 4 = 11\\), so \\(11\\) divides it; indeed \\(41\\,932 = 11 × 3\\,812\\)."
      },
      {
        "text": "\\(37\\,182\\)",
        "correct": false,
        "feedback": "Chose \\(37\\,182\\). Compared the first two digits with the last two, \\(3 + 7 = 10\\) and \\(8 + 2 = 10\\), and ignored the middle digit; the alternate digits give \\(2 + 1 + 3 = 6\\) and \\(8 + 7 = 15\\), a difference of \\(9\\).",
        "misconceptionId": "G8-DIVRULE:d4-D"
      }
    ],
    "backward": "7Ni.05 for applying a test to a number above \\(100\\); the test for \\(11\\) is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d4-A",
        "description": "Chose \\(43\\,078\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added all the digits, \\(4 + 3 + 0 + 7 + 8 = 22\\), a multiple of \\(11\\); but \\(11\\) needs alternate digits, and these give \\(8 + 0 + 4 = 12\\) against \\(7 + 3 = 10\\), a difference of \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-B",
        "description": "Chose \\(32\\,260\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Saw the repeated 2s and linked them to \\(11\\), as in \\(22\\) and \\(33\\); the alternate digits give \\(0 + 2 + 3 = 5\\) and \\(6 + 2 = 8\\), a difference of \\(3\\), not \\(0\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-D",
        "description": "Chose \\(37\\,182\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Compared the first two digits with the last two, \\(3 + 7 = 10\\) and \\(8 + 2 = 10\\), and ignored the middle digit; the alternate digits give \\(2 + 1 + 3 = 6\\) and \\(8 + 7 = 15\\), a difference of \\(9\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "tier": "S",
    "question": "Exactly one of these numbers is a perfect cube. Which is it?",
    "options": [
      {
        "text": "\\(87\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(87\\,025\\). Multiplied \\(295 × 295 = 87\\,025\\), which uses two equal factors, so it is a square and not a cube. A cube needs three equal factors.",
        "misconceptionId": "G8-ROOT:d5-A"
      },
      {
        "text": "\\(85\\,184\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 4 × 4 = 64\\) ends in \\(4\\), so a root ending in \\(4\\) fits, and \\(44 × 44 × 44 = 85\\,184\\)."
      },
      {
        "text": "\\(85\\,185\\)",
        "correct": false,
        "feedback": "Chose \\(85\\,185\\). Added the digits \\(8 + 5 + 1 + 8 + 5 = 27\\) and took a multiple of \\(9\\) as the sign of a cube. A digit sum proves nothing, and \\(85\\,185\\) is one more than \\(44 × 44 × 44 = 85\\,184\\).",
        "misconceptionId": "G8-DIVRULE:d5-C"
      },
      {
        "text": "\\(80\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(80\\,000\\). Counted the zeros and took them as the mark of a cube. But \\(80\\,000 = 8 × 10\\,000\\) and \\(10\\,000\\) is not a cube, and \\(43 × 43 × 43 = 79\\,507\\) and \\(44 × 44 × 44 = 85\\,184\\) sit either side.",
        "misconceptionId": "G8-ROOT:d5-D"
      }
    ],
    "backward": "8Ni.07, a cube number and its cube root; the last-digit test is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d5-A",
        "description": "Chose \\(87\\,025\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(295 × 295 = 87\\,025\\), which uses two equal factors, so it is a square and not a cube.",
        "remediation": "A cube needs three equal factors."
      },
      {
        "misconceptionId": "G8-DIVRULE:d5-C",
        "description": "Chose \\(85\\,185\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits \\(8 + 5 + 1 + 8 + 5 = 27\\) and took a multiple of \\(9\\) as the sign of a cube.",
        "remediation": "A digit sum proves nothing, and \\(85\\,185\\) is one more than \\(44 × 44 × 44 = 85\\,184\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d5-D",
        "description": "Chose \\(80\\,000\\)",
        "rootCause": "Square and Cube Roots Confused — Counted the zeros and took them as the mark of a cube.",
        "remediation": "But \\(80\\,000 = 8 × 10\\,000\\) and \\(10\\,000\\) is not a cube, and \\(43 × 43 × 43 = 79\\,507\\) and \\(44 × 44 × 44 = 85\\,184\\) sit either side."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "The smallest cube ending in \\(5\\) and divisible by \\(7\\) has what cube root?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Stopped at the first cube ending in \\(5\\), \\(5 × 5 × 5 = 125\\), but \\(7 × 17 = 119\\) and \\(7 × 18 = 126\\), so \\(125\\) is not divisible by \\(7\\).",
        "misconceptionId": "G8-ROOT:d6-A"
      },
      {
        "text": "\\(42\\,875\\)",
        "correct": false,
        "feedback": "Chose \\(42\\,875\\). Gave the cube itself instead of undoing it. \\(35 × 35 × 35 = 42\\,875\\), so the cube root is \\(35\\).",
        "misconceptionId": "G8-SUBNEG:d6-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Tripled \\(7\\) to get \\(21\\), as if the cube root were three times \\(7\\). But \\(21 × 21 × 21 = 9\\,261\\), which ends in \\(1\\), not \\(5\\).",
        "misconceptionId": "G8-ROOT:d6-C"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. A cube ends in \\(5\\) only if its root ends in \\(5\\), and \\(7\\) divides a cube only if \\(7\\) divides the root. The smallest root that ends in \\(5\\) and is a multiple of \\(7\\) is \\(7 × 5 = 35\\). Check: \\(35 × 35 × 35 = 42\\,875\\) and \\(42\\,875 ÷ 7 = 6\\,125\\)."
      }
    ],
    "backward": "8Ni.07 covers cubes and cube roots; working back from the last digit is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d6-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Square and Cube Roots Confused — Stopped at the first cube ending in \\(5\\), \\(5 × 5 × 5 = 125\\), but \\(7 × 17 = 119\\) and \\(7 × 18 = 126\\), so \\(125\\) is not divisible by \\(7\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-SUBNEG:d6-B",
        "description": "Chose \\(42\\,875\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Gave the cube itself instead of undoing it.",
        "remediation": "\\(35 × 35 × 35 = 42\\,875\\), so the cube root is \\(35\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d6-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Square and Cube Roots Confused — Tripled \\(7\\) to get \\(21\\), as if the cube root were three times \\(7\\).",
        "remediation": "But \\(21 × 21 × 21 = 9\\,261\\), which ends in \\(1\\), not \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "tier": "C",
    "question": "What is the last digit of the square of \\(187\\)?",
    "options": [
      {
        "text": "last digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. Only the last digit of \\(187\\) matters, and \\(7 × 7 = 49\\), so the square ends in \\(9\\). Check: \\(187 × 187 = 34\\,969\\)."
      },
      {
        "text": "last digit \\(4\\)",
        "correct": false,
        "feedback": "Chose last digit \\(4\\). Squared the \\(7\\) to get \\(49\\) and then took the tens digit \\(4\\) instead of the units digit. \\(7 × 7 = 49\\) ends in \\(9\\).",
        "misconceptionId": "G8-ROOT:d7-B"
      },
      {
        "text": "last digit \\(1\\)",
        "correct": false,
        "feedback": "Chose last digit \\(1\\). Squared the first digit instead of the last, \\(1 × 1 = 1\\). The last digit of \\(187\\) is \\(7\\), and \\(7 × 7 = 49\\) ends in \\(9\\).",
        "misconceptionId": "G8-ROOT:d7-C"
      },
      {
        "text": "last digit \\(7\\)",
        "correct": false,
        "feedback": "Chose last digit \\(7\\). Gave the last digit of \\(187\\) itself, \\(7\\), without squaring it. Squaring gives \\(7 × 7 = 49\\), which ends in \\(9\\).",
        "misconceptionId": "G8-DIVRULE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d7-B",
        "description": "Chose last digit \\(4\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the \\(7\\) to get \\(49\\) and then took the tens digit \\(4\\) instead of the units digit.",
        "remediation": "\\(7 × 7 = 49\\) ends in \\(9\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d7-C",
        "description": "Chose last digit \\(1\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the first digit instead of the last, \\(1 × 1 = 1\\).",
        "remediation": "The last digit of \\(187\\) is \\(7\\), and \\(7 × 7 = 49\\) ends in \\(9\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d7-D",
        "description": "Chose last digit \\(7\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Gave the last digit of \\(187\\) itself, \\(7\\), without squaring it.",
        "remediation": "Squaring gives \\(7 × 7 = 49\\), which ends in \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "tier": "T",
    "question": "Which of these could be the sum of a two-digit number and its reverse?",
    "options": [
      {
        "text": "\\(126\\)",
        "correct": false,
        "feedback": "Chose \\(126\\). Applied the rule for the difference, a multiple of \\(9\\), to the sum, since \\(126 = 9 × 14\\). The sum is \\(11(a + b)\\), and \\(126 ÷ 11 = 11\\) remainder \\(5\\), so \\(126\\) is not possible.",
        "misconceptionId": "G8-MULTIPLES:d8-A"
      },
      {
        "text": "\\(153\\)",
        "correct": false,
        "feedback": "Chose \\(153\\). Applied the rule for the difference, a multiple of \\(9\\), to the sum, since \\(153 = 9 × 17\\). The sum is \\(11(a + b)\\), and \\(153 ÷ 11 = 13\\) remainder \\(10\\), so \\(153\\) is not possible.",
        "misconceptionId": "G8-MULTIPLES:d8-B"
      },
      {
        "text": "\\(165\\)",
        "correct": true,
        "feedback": "Correct. The sum is \\(10a + b + 10b + a = 11(a + b)\\), so it must be a multiple of \\(11\\). \\(165 = 11 × 15\\) works with \\(a + b = 15\\), for example \\(69 + 96 = 165\\), while \\(126\\), \\(153\\) and \\(170\\) are not multiples of \\(11\\)."
      },
      {
        "text": "\\(170\\)",
        "correct": false,
        "feedback": "Chose \\(170\\). Treated the sum as \\(10(a + b)\\) with \\(a + b = 17\\), so \\(10 × 17 = 170\\). The sum is \\(11(a + b)\\), and \\(170 ÷ 11 = 15\\) remainder \\(5\\), so \\(170\\) is not possible.",
        "misconceptionId": "G8-REMAINDER:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d8-A",
        "description": "Chose \\(126\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Applied the rule for the difference, a multiple of \\(9\\), to the sum, since \\(126 = 9 × 14\\).",
        "remediation": "The sum is \\(11(a + b)\\), and \\(126 ÷ 11 = 11\\) remainder \\(5\\), so \\(126\\) is not possible."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d8-B",
        "description": "Chose \\(153\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Applied the rule for the difference, a multiple of \\(9\\), to the sum, since \\(153 = 9 × 17\\).",
        "remediation": "The sum is \\(11(a + b)\\), and \\(153 ÷ 11 = 13\\) remainder \\(10\\), so \\(153\\) is not possible."
      },
      {
        "misconceptionId": "G8-REMAINDER:d8-D",
        "description": "Chose \\(170\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Treated the sum as \\(10(a + b)\\) with \\(a + b = 17\\), so \\(10 × 17 = 170\\).",
        "remediation": "The sum is \\(11(a + b)\\), and \\(170 ÷ 11 = 15\\) remainder \\(5\\), so \\(170\\) is not possible."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "C",
    "question": "A perfect square has \\(5\\) digits and ends in \\(6\\). Which describes its root?",
    "options": [
      {
        "text": "\\(3\\) digits, ending in \\(6\\) only",
        "correct": false,
        "feedback": "Chose \\(3\\) digits, ending in \\(6\\) only. Took the last digit of the square as the last digit of the root, but \\(4 × 4 = 16\\) also ends in \\(6\\), as in \\(104 × 104 = 10\\,816\\).",
        "misconceptionId": "G8-DIVRULE:d9-A"
      },
      {
        "text": "\\(3\\) digits, ending in \\(4\\) or \\(6\\)",
        "correct": true,
        "feedback": "Correct. The smallest \\(5\\)-digit square is \\(100 × 100 = 10\\,000\\), so the root has \\(3\\) digits. The last digit of the root is \\(4\\) or \\(6\\), since \\(4 × 4 = 16\\) and \\(6 × 6 = 36\\) both end in \\(6\\)."
      },
      {
        "text": "\\(2\\) digits, ending in \\(4\\) or \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) digits, ending in \\(4\\) or \\(6\\). Halved \\(5\\) digits and rounded down to \\(2\\), but even \\(99 × 99 = 9\\,801\\) has only \\(4\\) digits, so the root needs \\(3\\) digits.",
        "misconceptionId": "G8-ROOT:d9-C"
      },
      {
        "text": "\\(2\\) digits, ending in \\(6\\) only",
        "correct": false,
        "feedback": "Chose \\(2\\) digits, ending in \\(6\\) only. Halved the \\(5\\) digits and also took the last digit of the square as the root's, but \\(99 × 99 = 9\\,801\\) is only \\(4\\) digits and \\(4 × 4 = 16\\) ends in \\(6\\) too.",
        "misconceptionId": "G8-DIVRULE:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d9-A",
        "description": "Chose \\(3\\) digits, ending in \\(6\\) only",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last digit of the square as the last digit of the root, but \\(4 × 4 = 16\\) also ends in \\(6\\), as in \\(104 × 104 = 10\\,816\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-ROOT:d9-C",
        "description": "Chose \\(2\\) digits, ending in \\(4\\) or \\(6\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(5\\) digits and rounded down to \\(2\\), but even \\(99 × 99 = 9\\,801\\) has only \\(4\\) digits, so the root needs \\(3\\) digits.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-DIVRULE:d9-D",
        "description": "Chose \\(2\\) digits, ending in \\(6\\) only",
        "rootCause": "Divisibility Test Chosen Wrongly — Halved the \\(5\\) digits and also took the last digit of the square as the root's, but \\(99 × 99 = 9\\,801\\) is only \\(4\\) digits and \\(4 × 4 = 16\\) ends in \\(6\\) too.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "T",
    "question": "Share \\(5\\,938\\) sweets equally among \\(4\\) children. How many sweets are left over?",
    "options": [
      {
        "text": "\\(2\\) sweets",
        "correct": true,
        "feedback": "Correct. \\(100\\) is a multiple of \\(4\\), so only the last two digits matter: \\(38 = 4 × 9 + 2\\), so \\(2\\) sweets are left over; check \\(5\\,938 = 4 × 1\\,484 + 2\\)."
      },
      {
        "text": "\\(0\\) sweets",
        "correct": false,
        "feedback": "Chose \\(0\\) sweets. Took the last digit \\(8\\) and divided it by \\(4\\), \\(8 = 4 × 2\\), so nothing was left; the last two digits are needed, and \\(38 = 4 × 9 + 2\\).",
        "misconceptionId": "G8-DIVRULE:d10-B"
      },
      {
        "text": "\\(1\\) sweet",
        "correct": false,
        "feedback": "Chose \\(1\\) sweet. Added the digits, \\(5 + 9 + 3 + 8 = 25\\), and divided by \\(4\\), \\(25 = 4 × 6 + 1\\); the digit sum is the test for \\(9\\), not for \\(4\\).",
        "misconceptionId": "G8-DIVRULE:d10-C"
      },
      {
        "text": "\\(3\\) sweets",
        "correct": false,
        "feedback": "Chose \\(3\\) sweets. Added the last two digits, \\(3 + 8 = 11\\), and divided by \\(4\\), \\(11 = 4 × 2 + 3\\); the two digits must be read as the number \\(38\\), not added.",
        "misconceptionId": "G8-DIVRULE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d10-B",
        "description": "Chose \\(0\\) sweets",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last digit \\(8\\) and divided it by \\(4\\), \\(8 = 4 × 2\\), so nothing was left; the last two digits are needed, and \\(38 = 4 × 9 + 2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d10-C",
        "description": "Chose \\(1\\) sweet",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(5 + 9 + 3 + 8 = 25\\), and divided by \\(4\\), \\(25 = 4 × 6 + 1\\); the digit sum is the test for \\(9\\), not for \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d10-D",
        "description": "Chose \\(3\\) sweets",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the last two digits, \\(3 + 8 = 11\\), and divided by \\(4\\), \\(11 = 4 × 2 + 3\\); the two digits must be read as the number \\(38\\), not added.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "tier": "C",
    "question": "Use the last digit and the groups of three to find \\(\\sqrt[3]{17\\,576}\\).",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Matched the leading group \\(17\\) with \\(3 × 3 × 3 = 27\\), a cube above \\(17\\), instead of the largest cube not above \\(17\\), which is \\(2 × 2 × 2 = 8\\). That makes the tens digit \\(2\\), not \\(3\\).",
        "misconceptionId": "G8-ROOT:d11-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Subtracted \\(10 − 6 = 4\\) for the last digit, a swap that works only for some digits. Here \\(6 × 6 × 6 = 216\\) ends in \\(6\\), so the root ends in \\(6\\).",
        "misconceptionId": "G8-DIVRULE:d11-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Took the first digit \\(1\\) of the group \\(17\\) as the tens digit, instead of the root of the largest cube not above \\(17\\). That cube is \\(2 × 2 × 2 = 8\\), so the tens digit is \\(2\\).",
        "misconceptionId": "G8-ROOT:d11-C"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 6 × 6 = 216\\) ends in \\(6\\), so the root ends in \\(6\\). The groups are \\(17\\) and \\(576\\), and \\(2 × 2 × 2 = 8\\) is the largest cube not above \\(17\\), so the tens digit is \\(2\\): \\(26\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d11-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Square and Cube Roots Confused — Matched the leading group \\(17\\) with \\(3 × 3 × 3 = 27\\), a cube above \\(17\\), instead of the largest cube not above \\(17\\), which is \\(2 × 2 × 2 = 8\\).",
        "remediation": "That makes the tens digit \\(2\\), not \\(3\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d11-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Subtracted \\(10 − 6 = 4\\) for the last digit, a swap that works only for some digits.",
        "remediation": "Here \\(6 × 6 × 6 = 216\\) ends in \\(6\\), so the root ends in \\(6\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d11-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Square and Cube Roots Confused — Took the first digit \\(1\\) of the group \\(17\\) as the tens digit, instead of the root of the largest cube not above \\(17\\).",
        "remediation": "That cube is \\(2 × 2 × 2 = 8\\), so the tens digit is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Find the smallest number to multiply \\(7\\) by to make a cube divisible by \\(35\\).",
    "options": [
      {
        "text": "\\(245\\)",
        "correct": false,
        "feedback": "Chose \\(245\\). Multiplied by \\(7 × 7 = 49\\) to cube the \\(7\\), then by \\(5\\) once: \\(49 × 5 = 245\\). But \\(7 × 245 = 1\\,715 = 5 × 7 × 7 × 7\\) has only one \\(5\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:d12-A"
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Brought in \\(5 × 5 × 5 = 125\\) for the divisibility and left the \\(7\\) alone. \\(7 × 125 = 875 = 5 × 5 × 5 × 7\\) has only one \\(7\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:d12-B"
      },
      {
        "text": "\\(6\\,125\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) needs two more 7s: \\(7 × 7 = 49\\). Divisibility by \\(35 = 5 × 7\\) needs \\(5 × 5 × 5 = 125\\) in the cube. So \\(49 × 125 = 6\\,125\\), and \\(7 × 6\\,125 = 42\\,875 = 35 × 35 × 35\\)."
      },
      {
        "text": "\\(1\\,715\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,715\\). Multiplied by \\(5\\) once and by \\(7 × 7 × 7 = 343\\), giving \\(5 × 343 = 1\\,715\\). But \\(7 × 1\\,715 = 12\\,005\\) has four 7s and one \\(5\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:d12-D"
      }
    ],
    "backward": "8Ni.03 covers prime factors; making a cube divisible by a number is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d12-A",
        "description": "Chose \\(245\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(7 × 7 = 49\\) to cube the \\(7\\), then by \\(5\\) once: \\(49 × 5 = 245\\).",
        "remediation": "But \\(7 × 245 = 1\\,715 = 5 × 7 × 7 × 7\\) has only one \\(5\\), so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:d12-B",
        "description": "Chose \\(125\\)",
        "rootCause": "Square and Cube Roots Confused — Brought in \\(5 × 5 × 5 = 125\\) for the divisibility and left the \\(7\\) alone.",
        "remediation": "\\(7 × 125 = 875 = 5 × 5 × 5 × 7\\) has only one \\(7\\), so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:d12-D",
        "description": "Chose \\(1\\,715\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(5\\) once and by \\(7 × 7 × 7 = 343\\), giving \\(5 × 343 = 1\\,715\\).",
        "remediation": "But \\(7 × 1\\,715 = 12\\,005\\) has four 7s and one \\(5\\), so it is not a cube."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "tier": "T",
    "question": "Find the smallest number to multiply \\(1\\,452\\) by to make a perfect square.",
    "options": [
      {
        "text": "multiply by \\(12\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(12\\). Multiplied by \\(2 × 2 × 3 = 12\\), adding a pair of 2s as well as the \\(3\\). \\(1\\,452 × 12 = 17\\,424 = 132 × 132\\) is a square, but the \\(3\\) alone is enough.",
        "misconceptionId": "G8-PAIRS:d13-A"
      },
      {
        "text": "multiply by \\(1\\,452\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(1\\,452\\). Multiplied the number by itself. That always gives a square, but \\(1\\,452\\) is far larger than the multiplier \\(3\\) that already works.",
        "misconceptionId": "G8-ROOT:d13-B"
      },
      {
        "text": "multiply by \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 3 × 11 × 11 = 1\\,452\\). The 2s and the 11s are already paired; only the \\(3\\) is single, so multiply by \\(3\\). Then \\(1\\,452 × 3 = 4\\,356 = 66 × 66\\)."
      },
      {
        "text": "multiply by \\(66\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(66\\). Multiplied by every prime, \\(2 × 3 × 11 = 66\\), including the 2s and 11s that are already paired. Only the single \\(3\\) needs a partner, so multiply by \\(3\\).",
        "misconceptionId": "G8-PRIME:d13-D"
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d13-A",
        "description": "Chose multiply by \\(12\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied by \\(2 × 2 × 3 = 12\\), adding a pair of 2s as well as the \\(3\\).",
        "remediation": "\\(1\\,452 × 12 = 17\\,424 = 132 × 132\\) is a square, but the \\(3\\) alone is enough."
      },
      {
        "misconceptionId": "G8-ROOT:d13-B",
        "description": "Chose multiply by \\(1\\,452\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the number by itself.",
        "remediation": "That always gives a square, but \\(1\\,452\\) is far larger than the multiplier \\(3\\) that already works."
      },
      {
        "misconceptionId": "G8-PRIME:d13-D",
        "description": "Chose multiply by \\(66\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied by every prime, \\(2 × 3 × 11 = 66\\), including the 2s and 11s that are already paired.",
        "remediation": "Only the single \\(3\\) needs a partner, so multiply by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "tier": "C",
    "question": "A two-digit number is \\(36\\) more than its reverse. Which of these could it be?",
    "options": [
      {
        "text": "\\(51\\)",
        "correct": true,
        "feedback": "Correct. A number minus its reverse is \\(9(a − b)\\), so \\(9(a − b) = 36\\) and \\(a − b = 36 ÷ 9 = 4\\). Only \\(51\\) has digits that differ by \\(4\\), and \\(51 − 15 = 36\\)."
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Reversed the \\(36\\) and used \\(63\\) as the number, mixing up the difference with the number itself. But \\(63 − 36 = 27\\), not \\(36\\).",
        "misconceptionId": "G8-UNITCONV:d14-B"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Solved for the digits' sum instead of their difference, matching \\(3 + 1 = 4\\) to \\(36 ÷ 9 = 4\\). But \\(31 − 13 = 18\\), not \\(36\\); it is \\(a − b\\) that must be \\(4\\).",
        "misconceptionId": "G8-WRONGOP:d14-C"
      },
      {
        "text": "\\(74\\)",
        "correct": false,
        "feedback": "Chose \\(74\\). Divided \\(36\\) by \\(11\\) and kept the whole part, \\(36 ÷ 11 = 3\\) remainder \\(3\\), treating the difference as \\(11(a − b)\\), then picked digits differing by \\(3\\). But \\(74 − 47 = 27\\), not \\(36\\).",
        "misconceptionId": "G8-REMAINDER:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITCONV:d14-B",
        "description": "Chose \\(63\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Reversed the \\(36\\) and used \\(63\\) as the number, mixing up the difference with the number itself.",
        "remediation": "But \\(63 − 36 = 27\\), not \\(36\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d14-C",
        "description": "Chose \\(31\\)",
        "rootCause": "Wrong Operation Substituted — Solved for the digits' sum instead of their difference, matching \\(3 + 1 = 4\\) to \\(36 ÷ 9 = 4\\).",
        "remediation": "But \\(31 − 13 = 18\\), not \\(36\\); it is \\(a − b\\) that must be \\(4\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d14-D",
        "description": "Chose \\(74\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(36\\) by \\(11\\) and kept the whole part, \\(36 ÷ 11 = 3\\) remainder \\(3\\), treating the difference as \\(11(a − b)\\), then picked digits differing by \\(3\\).",
        "remediation": "But \\(74 − 47 = 27\\), not \\(36\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "T",
    "question": "Subtract \\(3\\), \\(5\\), \\(7\\), ... from \\(399\\) until \\(0\\). How many subtractions?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Took the nearest root, about \\(20\\), as if the odd numbers began at \\(1\\), but \\(20\\) odd numbers starting at \\(3\\) add up to \\(20 × 22 = 440\\), which is more than \\(399\\).",
        "misconceptionId": "G8-SIGNRULE:d15-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Stopped one subtraction early: \\(18\\) odd numbers from \\(3\\) add up to \\(18 × 20 = 360\\), and \\(399 − 360 = 39\\) is still left.",
        "misconceptionId": "G8-SIGNRULE:d15-B"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Gave the last odd number used instead of the count. The 19th odd number from \\(3\\) is \\(39\\), so there were \\(19\\) subtractions.",
        "misconceptionId": "G8-SIGNRULE:d15-C"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\) odd numbers starting at \\(1\\) add up to \\(20 × 20 = 400\\). Without the \\(1\\), the total is \\(400 − 1 = 399\\), so the run has \\(20 − 1 = 19\\) subtractions."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGNRULE:d15-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the nearest root, about \\(20\\), as if the odd numbers began at \\(1\\), but \\(20\\) odd numbers starting at \\(3\\) add up to \\(20 × 22 = 440\\), which is more than \\(399\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d15-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Stopped one subtraction early: \\(18\\) odd numbers from \\(3\\) add up to \\(18 × 20 = 360\\), and \\(399 − 360 = 39\\) is still left.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d15-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Gave the last odd number used instead of the count.",
        "remediation": "The 19th odd number from \\(3\\) is \\(39\\), so there were \\(19\\) subtractions."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "H",
    "question": "Why does the digit sum decide divisibility by \\(9\\)?",
    "options": [
      {
        "text": "Every power of \\(10\\) is a multiple of \\(9\\), so only the digits matter",
        "correct": false,
        "feedback": "Chose Every power of \\(10\\) is a multiple of \\(9\\), so only the digits matter. Read \\(10 = 9 + 1\\) as if \\(9\\) divided every power of \\(10\\); but \\(10\\) leaves remainder \\(1\\), and \\(9\\) does not divide \\(10\\), \\(100\\) or \\(1\\,000\\).",
        "misconceptionId": "G8-INDEX:d16-A"
      },
      {
        "text": "\\(10\\), \\(100\\) and \\(1\\,000\\) each leave remainder \\(1\\) on division by \\(9\\), so a number and its digit sum leave the same remainder",
        "correct": true,
        "feedback": "Correct. \\(10 = 9 + 1\\), \\(100 = 99 + 1\\) and \\(1\\,000 = 999 + 1\\), so each place value leaves remainder \\(1\\); \\(4\\,326 = 4 × 1\\,000 + 3 × 100 + 2 × 10 + 6\\) therefore leaves the same remainder as \\(4 + 3 + 2 + 6 = 15\\)."
      },
      {
        "text": "\\(9\\) is odd, so adding the digits in any order gives a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) is odd, so adding the digits in any order gives a multiple of \\(9\\). Used the oddness of \\(9\\) as the reason; but \\(12\\) has digit sum \\(1 + 2 = 3\\), which is not a multiple of \\(9\\), and oddness says nothing about remainders.",
        "misconceptionId": "G8-DIVRULE:d16-C"
      },
      {
        "text": "\\(10\\) leaves remainder \\(9\\) on division by \\(9\\), so each digit counts nine times",
        "correct": false,
        "feedback": "Chose \\(10\\) leaves remainder \\(9\\) on division by \\(9\\), so each digit counts nine times. Mixed up the remainder with the divisor; \\(10 = 9 + 1\\) leaves remainder \\(1\\), not \\(9\\), so each digit counts once.",
        "misconceptionId": "G8-REMAINDER:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:d16-A",
        "description": "Chose Every power of \\(10\\) is a multiple of \\(9\\), so only the digits matter",
        "rootCause": "Power Worked as Base Times Index — Read \\(10 = 9 + 1\\) as if \\(9\\) divided every power of \\(10\\); but \\(10\\) leaves remainder \\(1\\), and \\(9\\) does not divide \\(10\\), \\(100\\) or \\(1\\,000\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-C",
        "description": "Chose \\(9\\) is odd, so adding the digits in any order gives a multiple of \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the oddness of \\(9\\) as the reason; but \\(12\\) has digit sum \\(1 + 2 = 3\\), which is not a multiple of \\(9\\), and oddness says nothing about remainders.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-REMAINDER:d16-D",
        "description": "Chose \\(10\\) leaves remainder \\(9\\) on division by \\(9\\), so each digit counts nine times",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Mixed up the remainder with the divisor; \\(10 = 9 + 1\\) leaves remainder \\(1\\), not \\(9\\), so each digit counts once.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "tier": "H",
    "question": "By what smallest number must \\(756\\) be multiplied to give a perfect cube?",
    "options": [
      {
        "text": "\\(98\\)",
        "correct": true,
        "feedback": "Correct. \\(756 = 2 × 2 × 3 × 3 × 3 × 7\\). The 2s need one more and the \\(7\\) needs two more, so \\(2 × 7 × 7 = 98\\), and \\(756 × 98 = 74\\,088\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Multiplied \\(7 × 7 = 49\\), completing the 7s but leaving the 2s alone. Then \\(756 × 49 = 37\\,044\\) has only two 2s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:d17-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Multiplied \\(3 × 7 = 21\\), making each odd power even, which gives a square: \\(756 × 21 = 15\\,876 = 126 × 126\\). A cube needs each prime in a multiple of three.",
        "misconceptionId": "G8-INDEX:d17-C"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Multiplied \\(2 × 7 = 14\\), adding one of each short prime. The \\(7\\) is two short, so \\(756 × 14 = 10\\,584\\) has only two 7s.",
        "misconceptionId": "G8-PRIME:d17-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation; making a perfect cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d17-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(7 × 7 = 49\\), completing the 7s but leaving the 2s alone.",
        "remediation": "Then \\(756 × 49 = 37\\,044\\) has only two 2s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-INDEX:d17-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(3 × 7 = 21\\), making each odd power even, which gives a square: \\(756 × 21 = 15\\,876 = 126 × 126\\).",
        "remediation": "A cube needs each prime in a multiple of three."
      },
      {
        "misconceptionId": "G8-PRIME:d17-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 7 = 14\\), adding one of each short prime.",
        "remediation": "The \\(7\\) is two short, so \\(756 × 14 = 10\\,584\\) has only two 7s."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Squares that are cubes leave remainder \\(1\\) when divided by \\(3\\). Which number disproves this?",
    "options": [
      {
        "text": "the number \\(27\\)",
        "correct": false,
        "feedback": "Chose the number \\(27\\). \\(3 × 3 × 3 = 27\\) is a cube with remainder \\(0\\), but it is not a square, since \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\), so it fails the claim's own condition.",
        "misconceptionId": "G8-ROOT:d18-A"
      },
      {
        "text": "the number \\(36\\)",
        "correct": false,
        "feedback": "Chose the number \\(36\\). \\(6 × 6 = 36\\) is a square with remainder \\(0\\), but it is not a cube, since \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so it fails the claim's own condition.",
        "misconceptionId": "G8-ROOT:d18-B"
      },
      {
        "text": "the number \\(729\\)",
        "correct": true,
        "feedback": "Correct. \\(27 × 27 = 729\\) and \\(9 × 9 × 9 = 729\\), so it is both a square and a cube. \\(729 = 3 × 243\\), so it leaves remainder \\(0\\), not \\(1\\), and the claim breaks."
      },
      {
        "text": "the number \\(4\\,096\\)",
        "correct": false,
        "feedback": "Chose the number \\(4\\,096\\). \\(64 × 64 = 4\\,096\\) and \\(16 × 16 × 16 = 4\\,096\\), so it is both. But \\(3 × 1\\,365 = 4\\,095\\), so it leaves remainder \\(1\\) and fits the claim.",
        "misconceptionId": "G8-COUNTEREX:d18-D"
      }
    ],
    "backward": "8Ni.06 and 8Ni.07 cover squares and cubes of numbers; a counterexample to a claim is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d18-A",
        "description": "Chose the number \\(27\\)",
        "rootCause": "Square and Cube Roots Confused — \\(3 × 3 × 3 = 27\\) is a cube with remainder \\(0\\), but it is not a square, since \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\), so it fails the claim's own condition.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d18-B",
        "description": "Chose the number \\(36\\)",
        "rootCause": "Square and Cube Roots Confused — \\(6 × 6 = 36\\) is a square with remainder \\(0\\), but it is not a cube, since \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so it fails the claim's own condition.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d18-D",
        "description": "Chose the number \\(4\\,096\\)",
        "rootCause": "Claim Accepted Without Checking It — \\(64 × 64 = 4\\,096\\) and \\(16 × 16 × 16 = 4\\,096\\), so it is both.",
        "remediation": "But \\(3 × 1\\,365 = 4\\,095\\), so it leaves remainder \\(1\\) and fits the claim."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Square roots",
    "tier": "H",
    "question": "Which whole number is nearest to \\(\\sqrt{97\\,900}\\)?",
    "options": [
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). Gave the lower of the two neighbouring whole numbers, \\(312 × 312 = 97\\,344\\), but \\(97\\,900\\) is only \\(69\\) below \\(313 × 313 = 97\\,969\\), so \\(313\\) is nearer.",
        "misconceptionId": "G8-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(310\\)",
        "correct": false,
        "feedback": "Chose \\(310\\). Matched the last digits \\(00\\) of \\(97\\,900\\) with a root ending in \\(0\\), but \\(310 × 310 = 96\\,100\\) is \\(1\\,800\\) below \\(97\\,900\\), while \\(313 × 313 = 97\\,969\\) is only \\(69\\) above it.",
        "misconceptionId": "G8-DIVRULE:d19-B"
      },
      {
        "text": "\\(48\\,950\\)",
        "correct": false,
        "feedback": "Chose \\(48\\,950\\). Halved \\(97\\,900\\) and called that the root, but a root is far smaller than half: \\(313 × 313 = 97\\,969\\) is already near \\(97\\,900\\).",
        "misconceptionId": "G8-ROOT:d19-C"
      },
      {
        "text": "\\(313\\)",
        "correct": true,
        "feedback": "Correct. \\(312 × 312 = 97\\,344\\) and \\(313 × 313 = 97\\,969\\), so \\(\\sqrt{97\\,900}\\) lies between \\(312\\) and \\(313\\). \\(97\\,900 − 97\\,344 = 556\\) and \\(97\\,969 − 97\\,900 = 69\\), so it is nearer \\(313\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d19-A",
        "description": "Chose \\(312\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the lower of the two neighbouring whole numbers, \\(312 × 312 = 97\\,344\\), but \\(97\\,900\\) is only \\(69\\) below \\(313 × 313 = 97\\,969\\), so \\(313\\) is nearer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-DIVRULE:d19-B",
        "description": "Chose \\(310\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Matched the last digits \\(00\\) of \\(97\\,900\\) with a root ending in \\(0\\), but \\(310 × 310 = 96\\,100\\) is \\(1\\,800\\) below \\(97\\,900\\), while \\(313 × 313 = 97\\,969\\) is only \\(69\\) above it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-ROOT:d19-C",
        "description": "Chose \\(48\\,950\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(97\\,900\\) and called that the root, but a root is far smaller than half: \\(313 × 313 = 97\\,969\\) is already near \\(97\\,900\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "tier": "H",
    "question": "Writing a three-digit number twice gives a multiple of \\(17\\). What must be true?",
    "options": [
      {
        "text": "The three-digit number is even",
        "correct": false,
        "feedback": "Chose The three-digit number is even. Generalised from one example, \\(102 = 17 × 6\\) written twice, which is even; but \\(119 = 17 × 7\\) written twice is also a multiple of \\(17\\), and \\(119\\) is odd.",
        "misconceptionId": "G8-PARITY:d20-A"
      },
      {
        "text": "The three-digit number is a multiple of \\(17\\)",
        "correct": true,
        "feedback": "Correct. The new number is the three-digit number × \\(1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\) has no factor \\(17\\), since \\(1\\,001 = 17 × 58 + 15\\); \\(17\\) is prime, so it must divide the three-digit number, as with \\(17 × 7 = 119\\)."
      },
      {
        "text": "The three-digit number is a multiple of \\(34\\)",
        "correct": false,
        "feedback": "Chose The three-digit number is a multiple of \\(34\\). Doubled \\(17\\) because the number is written twice; \\(119 = 17 × 7\\) written twice is a multiple of \\(17\\), and \\(119\\) is not a multiple of \\(34\\).",
        "misconceptionId": "G8-MULTIPLES:d20-C"
      },
      {
        "text": "The three-digit number is a multiple of \\(7\\), \\(11\\) and \\(13\\)",
        "correct": false,
        "feedback": "Chose The three-digit number is a multiple of \\(7\\), \\(11\\) and \\(13\\). Pulled the factors of \\(1\\,001 = 7 × 11 × 13\\) into the three-digit number; those factors come from the \\(1\\,001\\), and \\(17\\) is not one of them, so \\(17\\) must come from the number itself.",
        "misconceptionId": "G8-FACTORS:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARITY:d20-A",
        "description": "Chose The three-digit number is even",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Generalised from one example, \\(102 = 17 × 6\\) written twice, which is even; but \\(119 = 17 × 7\\) written twice is also a multiple of \\(17\\), and \\(119\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d20-C",
        "description": "Chose The three-digit number is a multiple of \\(34\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Doubled \\(17\\) because the number is written twice; \\(119 = 17 × 7\\) written twice is a multiple of \\(17\\), and \\(119\\) is not a multiple of \\(34\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G8-FACTORS:d20-D",
        "description": "Chose The three-digit number is a multiple of \\(7\\), \\(11\\) and \\(13\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Pulled the factors of \\(1\\,001 = 7 × 11 × 13\\) into the three-digit number; those factors come from the \\(1\\,001\\), and \\(17\\) is not one of them, so \\(17\\) must come from the number itself.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Two-digit number plus its reverse is a multiple of \\(9\\) under \\(150\\). Find the sum.",
    "options": [
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). Matched a multiple of \\(11\\) and ignored the condition about \\(9\\), since \\(110 = 11 × 10\\). But \\(110 ÷ 9 = 12\\) remainder \\(2\\), so \\(110\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G8-MULTIPLES:r1-A"
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Took \\(81\\) as the largest value of \\(9(a − b)\\), using the difference's rule on the sum. The sum is \\(11(a + b)\\), and \\(81 ÷ 11 = 7\\) remainder \\(4\\), so \\(81\\) is not a sum.",
        "misconceptionId": "G8-REMAINDER:r1-B"
      },
      {
        "text": "\\(99\\)",
        "correct": true,
        "feedback": "Correct. The sum is \\(11(a + b)\\), a multiple of \\(11\\), and it is also a multiple of \\(9\\), so it is a multiple of \\(99\\). Under \\(150\\) only \\(99\\) fits, with \\(a + b = 9\\); for example \\(36 + 63 = 99\\)."
      },
      {
        "text": "\\(198\\)",
        "correct": false,
        "feedback": "Chose \\(198\\). Took \\(a + b = 18\\) as the multiple of \\(9\\) and ignored the limit under \\(150\\), so \\(11 × 18 = 198\\). The sum is \\(11(a + b)\\), and under \\(150\\) only \\(a + b = 9\\) fits, giving \\(11 × 9 = 99\\).",
        "misconceptionId": "G8-MULTIPLES:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which values can be the sum of a two-digit number and its reverse, using \\(11(a + b)\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:r1-A",
        "description": "Chose \\(110\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Matched a multiple of \\(11\\) and ignored the condition about \\(9\\), since \\(110 = 11 × 10\\).",
        "remediation": "But \\(110 ÷ 9 = 12\\) remainder \\(2\\), so \\(110\\) is not a multiple of \\(9\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:r1-B",
        "description": "Chose \\(81\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Took \\(81\\) as the largest value of \\(9(a − b)\\), using the difference's rule on the sum.",
        "remediation": "The sum is \\(11(a + b)\\), and \\(81 ÷ 11 = 7\\) remainder \\(4\\), so \\(81\\) is not a sum."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r1-D",
        "description": "Chose \\(198\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(a + b = 18\\) as the multiple of \\(9\\) and ignored the limit under \\(150\\), so \\(11 × 18 = 198\\).",
        "remediation": "The sum is \\(11(a + b)\\), and under \\(150\\) only \\(a + b = 9\\) fits, giving \\(11 × 9 = 99\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "\\(24\\,516\\) books are packed \\(8\\) to a box. How many are left over?",
    "options": [
      {
        "text": "\\(5\\) books",
        "correct": false,
        "feedback": "Chose \\(5\\) books. Read the first three digits, \\(245 = 8 × 30 + 5\\), instead of the last three; the places at the right-hand end decide what is left, and those are \\(516\\).",
        "misconceptionId": "G8-WRONGOP:r2-A"
      },
      {
        "text": "\\(64\\) books",
        "correct": false,
        "feedback": "Chose \\(64\\) books. Divided the last three digits, \\(516 = 8 × 64 + 4\\), and gave the quotient \\(64\\) instead of the remainder \\(4\\); \\(64\\) counts boxes, not books left over.",
        "misconceptionId": "G8-DIVRULE:r2-B"
      },
      {
        "text": "\\(6\\) books",
        "correct": false,
        "feedback": "Chose \\(6\\) books. Took the last digit \\(6\\) as the number left over; \\(8 × 64 = 512\\) and \\(516 − 512 = 4\\), so \\(4\\) books are left.",
        "misconceptionId": "G8-DIVRULE:r2-C"
      },
      {
        "text": "\\(4\\) books",
        "correct": true,
        "feedback": "Correct. \\(1\\,000\\) is a multiple of \\(8\\), so only the last three digits matter: \\(516 = 8 × 64 + 4\\), so \\(4\\) books are left over; check \\(24\\,516 = 8 × 3\\,064 + 4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a remainder on division by \\(4\\) from the last two digits of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r2-A",
        "description": "Chose \\(5\\) books",
        "rootCause": "Wrong Operation Substituted — Read the first three digits, \\(245 = 8 × 30 + 5\\), instead of the last three; the places at the right-hand end decide what is left, and those are \\(516\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-DIVRULE:r2-B",
        "description": "Chose \\(64\\) books",
        "rootCause": "Divisibility Test Chosen Wrongly — Divided the last three digits, \\(516 = 8 × 64 + 4\\), and gave the quotient \\(64\\) instead of the remainder \\(4\\); \\(64\\) counts boxes, not books left over.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:r2-C",
        "description": "Chose \\(6\\) books",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last digit \\(6\\) as the number left over; \\(8 × 64 = 512\\) and \\(516 − 512 = 4\\), so \\(4\\) books are left.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Find the smallest number to multiply \\(28 × 45\\) by to make a perfect square.",
    "options": [
      {
        "text": "multiply by \\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(28 = 2 × 2 × 7\\) and \\(45 = 3 × 3 × 5\\), so \\(28 × 45 = 2 × 2 × 3 × 3 × 5 × 7\\). Only the \\(5\\) and the \\(7\\) are single, so multiply by \\(5 × 7 = 35\\). Then \\(28 × 45 × 35 = 44\\,100 = 210 × 210\\)."
      },
      {
        "text": "multiply by \\(210\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(210\\). Multiplied by every prime, \\(2 × 3 × 5 × 7 = 210\\), including the 2s and 3s that are already paired. Only the \\(5\\) and the \\(7\\) are single, so the multiplier is \\(35\\).",
        "misconceptionId": "G8-PRIME:r3-B"
      },
      {
        "text": "multiply by \\(5\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(5\\). Multiplied by \\(5\\) only, pairing the \\(5\\) in \\(45\\) but not the \\(7\\) in \\(28\\). Then \\(28 × 45 × 5 = 6\\,300\\), which lies between \\(79 × 79 = 6\\,241\\) and \\(80 × 80 = 6\\,400\\), so it is not a square.",
        "misconceptionId": "G8-PAIRS:r3-C"
      },
      {
        "text": "multiply by \\(7\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(7\\). Multiplied by \\(7\\) only, pairing the \\(7\\) in \\(28\\) but not the \\(5\\) in \\(45\\). Then \\(28 × 45 × 7 = 8\\,820\\), which lies between \\(93 × 93 = 8\\,649\\) and \\(94 × 94 = 8\\,836\\), so it is not a square.",
        "misconceptionId": "G8-PAIRS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest multiplier that makes \\(1\\,452\\) a perfect square by pairing only its single prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r3-B",
        "description": "Chose multiply by \\(210\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied by every prime, \\(2 × 3 × 5 × 7 = 210\\), including the 2s and 3s that are already paired.",
        "remediation": "Only the \\(5\\) and the \\(7\\) are single, so the multiplier is \\(35\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:r3-C",
        "description": "Chose multiply by \\(5\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied by \\(5\\) only, pairing the \\(5\\) in \\(45\\) but not the \\(7\\) in \\(28\\).",
        "remediation": "Then \\(28 × 45 × 5 = 6\\,300\\), which lies between \\(79 × 79 = 6\\,241\\) and \\(80 × 80 = 6\\,400\\), so it is not a square."
      },
      {
        "misconceptionId": "G8-PAIRS:r3-D",
        "description": "Chose multiply by \\(7\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied by \\(7\\) only, pairing the \\(7\\) in \\(28\\) but not the \\(5\\) in \\(45\\).",
        "remediation": "Then \\(28 × 45 × 7 = 8\\,820\\), which lies between \\(93 × 93 = 8\\,649\\) and \\(94 × 94 = 8\\,836\\), so it is not a square."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "A counter shows \\(143\\) and loses \\(3\\), \\(5\\), \\(7\\), ... to reach \\(0\\). How many subtractions?",
    "options": [
      {
        "text": "\\(12\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(12\\) subtractions. Used \\(12 × 12 = 144\\) as if the odd numbers began at \\(1\\), but the run starts at \\(3\\), so the \\(1\\) is missing and there is one fewer.",
        "misconceptionId": "G8-SIGNRULE:r4-A"
      },
      {
        "text": "\\(11\\) subtractions",
        "correct": true,
        "feedback": "Correct. Adding the missing \\(1\\) gives \\(12\\) odd numbers with sum \\(12 × 12 = 144\\). Without the \\(1\\) the total is \\(144 − 1 = 143\\), so there are \\(12 − 1 = 11\\) subtractions."
      },
      {
        "text": "\\(47\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(47\\) subtractions. Divided \\(143\\) by the first number \\(3\\) and kept about \\(47\\) as the count, but the numbers grow, so far fewer subtractions are needed.",
        "misconceptionId": "G8-OTHER:r4-C"
      },
      {
        "text": "\\(13\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(13\\) subtractions. Read \\(143 = 11 × 13\\) and took the larger factor, but the count \\(k\\) has \\(12 × 12 = 144\\), so \\(k + 1 = 12\\) and \\(k = 11\\), not \\(13\\).",
        "misconceptionId": "G8-FACTORS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting how many successive odd numbers are subtracted when the run starts at \\(3\\), not \\(1\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGNRULE:r4-A",
        "description": "Chose \\(12\\) subtractions",
        "rootCause": "Sign Rule for Products and Quotients Confused — Used \\(12 × 12 = 144\\) as if the odd numbers began at \\(1\\), but the run starts at \\(3\\), so the \\(1\\) is missing and there is one fewer.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G8-OTHER:r4-C",
        "description": "Chose \\(47\\) subtractions",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(143\\) by the first number \\(3\\) and kept about \\(47\\) as the count, but the numbers grow, so far fewer subtractions are needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-FACTORS:r4-D",
        "description": "Chose \\(13\\) subtractions",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Read \\(143 = 11 × 13\\) and took the larger factor, but the count \\(k\\) has \\(12 × 12 = 144\\), so \\(k + 1 = 12\\) and \\(k = 11\\), not \\(13\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "A cube ending in \\(7\\) is a multiple of \\(529\\). Which could be its root?",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Used only the ending: \\(33 × 33 × 33 = 35\\,937\\) ends in \\(7\\), but \\(529 × 67 = 35\\,443\\) and \\(529 × 68 = 35\\,972\\), so \\(529\\) does not divide it.",
        "misconceptionId": "G8-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Copied the \\(7\\) into the root, but \\(17 × 17 × 17 = 4\\,913\\) ends in \\(3\\), not \\(7\\).",
        "misconceptionId": "G8-ROOT:r5-B"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). Used only the multiple: \\(46 = 2 × 23\\), but \\(46 × 46 × 46 = 97\\,336\\) ends in \\(6\\), not \\(7\\).",
        "misconceptionId": "G8-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. A cube ends in \\(7\\) only if its root ends in \\(3\\), and \\(529 = 23 × 23\\) divides a cube only if \\(23\\) divides the root. The root ends in \\(3\\) and is a multiple of \\(23\\): \\(23\\). Check: \\(23 × 23 × 23 = 12\\,167 = 529 × 23\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a cube with a given last digit and a divisor to its cube root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r5-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the ending: \\(33 × 33 × 33 = 35\\,937\\) ends in \\(7\\), but \\(529 × 67 = 35\\,443\\) and \\(529 × 68 = 35\\,972\\), so \\(529\\) does not divide it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-ROOT:r5-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Square and Cube Roots Confused — Copied the \\(7\\) into the root, but \\(17 × 17 × 17 = 4\\,913\\) ends in \\(3\\), not \\(7\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-C",
        "description": "Chose \\(46\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the multiple: \\(46 = 2 × 23\\), but \\(46 × 46 × 46 = 97\\,336\\) ends in \\(6\\), not \\(7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest multiplier that turns \\(7 × 7\\) into a cube divisible by \\(25\\).",
    "options": [
      {
        "text": "\\(175\\)",
        "correct": false,
        "feedback": "Chose \\(175\\). Multiplied by \\(7\\) and by the divisor \\(25\\) once, \\(7 × 25 = 175\\). But \\(49 × 175 = 8\\,575 = 5 × 5 × 7 × 7 × 7\\) has only two 5s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:r6-A"
      },
      {
        "text": "\\(875\\)",
        "correct": true,
        "feedback": "Correct. \\(49 = 7 × 7\\) needs one more \\(7\\). Divisibility by \\(25 = 5 × 5\\) needs \\(5 × 5 × 5 = 125\\) in the cube. So \\(7 × 125 = 875\\), and \\(49 × 875 = 42\\,875 = 35 × 35 × 35\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Made \\(7 × 7\\) into \\(7 × 7 × 7 = 343\\) only. But \\(25 × 13 = 325\\) and \\(25 × 14 = 350\\), so \\(343\\) is not divisible by \\(25\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(6\\,125\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,125\\). Brought in \\(5 × 5 × 5\\) together with \\(7 × 7\\), \\(49 × 125 = 6\\,125\\). Then the product has four 7s and three 5s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the multiplier that turns a product of repeated primes into a cube divisible by a given number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r6-A",
        "description": "Chose \\(175\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(7\\) and by the divisor \\(25\\) once, \\(7 × 25 = 175\\).",
        "remediation": "But \\(49 × 175 = 8\\,575 = 5 × 5 × 7 × 7 × 7\\) has only two 5s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made \\(7 × 7\\) into \\(7 × 7 × 7 = 343\\) only.",
        "remediation": "But \\(25 × 13 = 325\\) and \\(25 × 14 = 350\\), so \\(343\\) is not divisible by \\(25\\)."
      },
      {
        "misconceptionId": "G8-ROOT:r6-D",
        "description": "Chose \\(6\\,125\\)",
        "rootCause": "Square and Cube Roots Confused — Brought in \\(5 × 5 × 5\\) together with \\(7 × 7\\), \\(49 × 125 = 6\\,125\\).",
        "remediation": "Then the product has four 7s and three 5s, so it is not a cube."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which fact about \\(1\\,000\\) helps explain the alternating-sum test for \\(11\\)?",
    "options": [
      {
        "text": "\\(1\\,000\\) is one less than \\(1\\,001\\), a multiple of \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,001 = 11 × 91\\), so \\(1\\,000\\) is one less than a multiple of \\(11\\); with \\(10\\) one less and \\(100 = 99 + 1\\) one more than a multiple of \\(11\\), the place values alternate, which is why the digits are added and subtracted in turn."
      },
      {
        "text": "\\(1\\,000\\) is a multiple of \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\) is a multiple of \\(11\\). Treated \\(1\\,000\\) as a multiple of \\(11\\), as it is of \\(8\\); but \\(11 × 91 = 1\\,001\\), so \\(1\\,000\\) is \\(1\\) less than a multiple of \\(11\\) and is not one itself.",
        "misconceptionId": "G8-MULTIPLES:r7-B"
      },
      {
        "text": "\\(1\\,000\\) leaves remainder \\(1\\) on division by \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\) leaves remainder \\(1\\) on division by \\(11\\). Copied the fact used for \\(9\\) over to \\(11\\); but \\(11 × 90 = 990\\) and \\(1\\,000 − 990 = 10\\), so \\(1\\,000\\) leaves remainder \\(10\\).",
        "misconceptionId": "G8-REMAINDER:r7-C"
      },
      {
        "text": "\\(1\\,000\\) is one less than \\(1\\,001\\), a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\) is one less than \\(1\\,001\\), a multiple of \\(9\\). Used the right idea about \\(1\\,001\\) with the wrong divisor; \\(9 × 111 = 999\\) and \\(9 × 112 = 1\\,008\\), so \\(1\\,001\\) is not a multiple of \\(9\\), and \\(1\\,001 = 11 × 91\\).",
        "misconceptionId": "G8-MULTIPLES:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for explaining why a digit-sum test works from the remainders of \\(10\\), \\(100\\) and \\(1\\,000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:r7-B",
        "description": "Chose \\(1\\,000\\) is a multiple of \\(11\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Treated \\(1\\,000\\) as a multiple of \\(11\\), as it is of \\(8\\); but \\(11 × 91 = 1\\,001\\), so \\(1\\,000\\) is \\(1\\) less than a multiple of \\(11\\) and is not one itself.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G8-REMAINDER:r7-C",
        "description": "Chose \\(1\\,000\\) leaves remainder \\(1\\) on division by \\(11\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Copied the fact used for \\(9\\) over to \\(11\\); but \\(11 × 90 = 990\\) and \\(1\\,000 − 990 = 10\\), so \\(1\\,000\\) leaves remainder \\(10\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r7-D",
        "description": "Chose \\(1\\,000\\) is one less than \\(1\\,001\\), a multiple of \\(9\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Used the right idea about \\(1\\,001\\) with the wrong divisor; \\(9 × 111 = 999\\) and \\(9 × 112 = 1\\,008\\), so \\(1\\,001\\) is not a multiple of \\(9\\), and \\(1\\,001 = 11 × 91\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which smallest whole number multiplies \\(32 × 11\\) into a perfect cube?",
    "options": [
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Multiplied \\(2 × 2 × 11 = 44\\), adding two more 2s, though one more \\(2\\) is enough, and only one more \\(11\\), though two more are needed. Then \\(352 × 44 = 15\\,488\\) has seven 2s and two 11s, so it is not a cube.",
        "misconceptionId": "G8-PARTIAL:r8-A"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Subtracted \\(512 − 352 = 160\\), the gap up to the next cube \\(8 × 8 × 8\\), though a multiplier is asked for. And \\(352 × 160\\) is not a cube.",
        "misconceptionId": "G8-ROOT:r8-B"
      },
      {
        "text": "\\(242\\)",
        "correct": true,
        "feedback": "Correct. \\(32 × 11 = 2 × 2 × 2 × 2 × 2 × 11 = 352\\). One more \\(2\\) completes six 2s, and the \\(11\\) needs two more: \\(2 × 11 × 11 = 242\\), and \\(352 × 242 = 85\\,184 = 44 × 44 × 44\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Multiplied \\(2 × 11 = 22\\), one more of each prime, forgetting that the \\(11\\) is two short. Then \\(352 × 22 = 7\\,744\\) has only two 11s, so it is not a cube.",
        "misconceptionId": "G8-PRIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest multiplier that makes a perfect cube when two different primes are short by different amounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:r8-A",
        "description": "Chose \\(44\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied \\(2 × 2 × 11 = 44\\), adding two more 2s, though one more \\(2\\) is enough, and only one more \\(11\\), though two more are needed.",
        "remediation": "Then \\(352 × 44 = 15\\,488\\) has seven 2s and two 11s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:r8-B",
        "description": "Chose \\(160\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(512 − 352 = 160\\), the gap up to the next cube \\(8 × 8 × 8\\), though a multiplier is asked for.",
        "remediation": "And \\(352 × 160\\) is not a cube."
      },
      {
        "misconceptionId": "G8-PRIME:r8-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 11 = 22\\), one more of each prime, forgetting that the \\(11\\) is two short.",
        "remediation": "Then \\(352 × 22 = 7\\,744\\) has only two 11s, so it is not a cube."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Find the whole number nearest to \\(\\sqrt{17\\,700}\\).",
    "options": [
      {
        "text": "\\(134\\)",
        "correct": false,
        "feedback": "Chose \\(134\\). Rounded the root up because \\(17\\,700\\) is above \\(17\\,689\\), but \\(134 × 134 = 17\\,956\\) is \\(256\\) away from \\(17\\,700\\) while \\(133 × 133 = 17\\,689\\) is only \\(11\\) away.",
        "misconceptionId": "G8-ROOT:r9-A"
      },
      {
        "text": "\\(133\\)",
        "correct": true,
        "feedback": "Correct. \\(133 × 133 = 17\\,689\\) and \\(134 × 134 = 17\\,956\\), so \\(\\sqrt{17\\,700}\\) lies between \\(133\\) and \\(134\\). \\(17\\,700 − 17\\,689 = 11\\) and \\(17\\,956 − 17\\,700 = 256\\), so it is nearer \\(133\\)."
      },
      {
        "text": "\\(130\\)",
        "correct": false,
        "feedback": "Chose \\(130\\). Rounded the root to the nearest ten, but \\(130 × 130 = 16\\,900\\) is \\(800\\) below \\(17\\,700\\), much further than \\(133 × 133 = 17\\,689\\).",
        "misconceptionId": "G8-ROOT:r9-C"
      },
      {
        "text": "\\(177\\)",
        "correct": false,
        "feedback": "Chose \\(177\\). Took the first three digits of \\(17\\,700\\) as the root, but \\(177 × 177 = 31\\,329\\) is far above \\(17\\,700\\).",
        "misconceptionId": "G8-ROOT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the whole number nearest to a root by comparing the distances to the two neighbouring squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r9-A",
        "description": "Chose \\(134\\)",
        "rootCause": "Square and Cube Roots Confused — Rounded the root up because \\(17\\,700\\) is above \\(17\\,689\\), but \\(134 × 134 = 17\\,956\\) is \\(256\\) away from \\(17\\,700\\) while \\(133 × 133 = 17\\,689\\) is only \\(11\\) away.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r9-C",
        "description": "Chose \\(130\\)",
        "rootCause": "Square and Cube Roots Confused — Rounded the root to the nearest ten, but \\(130 × 130 = 16\\,900\\) is \\(800\\) below \\(17\\,700\\), much further than \\(133 × 133 = 17\\,689\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r9-D",
        "description": "Chose \\(177\\)",
        "rootCause": "Square and Cube Roots Confused — Took the first three digits of \\(17\\,700\\) as the root, but \\(177 × 177 = 31\\,329\\) is far above \\(17\\,700\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Writing which three-digit number twice gives a multiple of \\(19\\)?",
    "options": [
      {
        "text": "\\(182\\)",
        "correct": false,
        "feedback": "Chose \\(182\\). Picked a number built from factors of \\(1\\,001\\), \\(182 = 2 × 7 × 13\\), hoping the doubled number shares them; but \\(182 = 19 × 9 + 11\\) and \\(1\\,001 = 19 × 52 + 13\\), so neither is a multiple of \\(19\\).",
        "misconceptionId": "G8-MULTIPLES:r10-A"
      },
      {
        "text": "\\(586\\)",
        "correct": false,
        "feedback": "Chose \\(586\\). Added the digits, \\(5 + 8 + 6 = 19\\), and took a digit sum of \\(19\\) as the test; but \\(586 = 19 × 30 + 16\\), so \\(586\\) is not a multiple of \\(19\\).",
        "misconceptionId": "G8-DIVRULE:r10-B"
      },
      {
        "text": "\\(304\\)",
        "correct": true,
        "feedback": "Correct. The doubled number is the three-digit number × \\(1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\) has no factor \\(19\\), so \\(19\\), which is prime, must divide the three-digit number; \\(304 = 19 × 16\\) does."
      },
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). Saw the digits \\(1\\) and \\(9\\) at the end and took the number as a multiple of \\(19\\); but \\(119 = 19 × 6 + 5\\), so it is not.",
        "misconceptionId": "G8-MULTIPLES:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding that a prime other than \\(7\\), \\(11\\) or \\(13\\) must divide a three-digit number that is written twice to give its multiple.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:r10-A",
        "description": "Chose \\(182\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Picked a number built from factors of \\(1\\,001\\), \\(182 = 2 × 7 × 13\\), hoping the doubled number shares them; but \\(182 = 19 × 9 + 11\\) and \\(1\\,001 = 19 × 52 + 13\\), so neither is a multiple of \\(19\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G8-DIVRULE:r10-B",
        "description": "Chose \\(586\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(5 + 8 + 6 = 19\\), and took a digit sum of \\(19\\) as the test; but \\(586 = 19 × 30 + 16\\), so \\(586\\) is not a multiple of \\(19\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r10-D",
        "description": "Chose \\(119\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Saw the digits \\(1\\) and \\(9\\) at the end and took the number as a multiple of \\(19\\); but \\(119 = 19 × 6 + 5\\), so it is not.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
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
  title: "Number Theory — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every number theory cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from a cube. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1500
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
