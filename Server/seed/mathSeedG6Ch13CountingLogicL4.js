// Counting and Logic — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch13CountingLogicL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Systematic listing",
  "C2": "The rule of product",
  "C3": "Casework and complementary counting",
  "C4": "Two-set overlap",
  "C5": "Logical deduction",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "tier": "H",
    "question": "A delivery rider goes from the start to the finish along town streets, moving only right or up, and never enters the one blocked point. The clues name it; points are written (across, up). How many different paths can the rider take? Grid (\\(3\\) across, \\(3\\) up): start bottom-left, finish top-right Clues: \\(1\\). The blocked point is not on the bottom row or the top row. \\(2\\). Its across number is one or two. \\(3\\). Its up number is greater than its across number.",
    "options": [
      {
        "text": "\\(11\\) paths",
        "correct": true,
        "feedback": "Correct. The clues leave only (\\(1\\), \\(2\\)). Listing every path gives \\(20\\), \\(10\\) that start with a right move and \\(10\\) that start with an up move. The paths through (\\(1\\), \\(2\\)) reach it as RUU, URU or UUR and then finish as RRU, RUR or URR, so \\(3 × 3 = 9\\) paths. Then \\(20 − 9 = 11\\) paths."
      },
      {
        "text": "\\(9\\) paths",
        "correct": false,
        "feedback": "Chose \\(9\\) paths. Counted the paths that pass through the blocked point (\\(1\\), \\(2\\)) instead of the paths that avoid it. Nine of the \\(20\\) paths use it, so \\(20 − 9 = 11\\) paths avoid it.",
        "misconceptionId": "G6-PATHS:w1-B"
      },
      {
        "text": "\\(20\\) paths",
        "correct": false,
        "feedback": "Chose \\(20\\) paths. Gave all the paths from the start to the finish and ignored the blocked point. Nine of the \\(20\\) paths pass through (\\(1\\), \\(2\\)), so \\(20 − 9 = 11\\) paths.",
        "misconceptionId": "G6-CONDITION:w1-C"
      },
      {
        "text": "\\(8\\) paths",
        "correct": false,
        "feedback": "Chose \\(8\\) paths. Stopped after Clue \\(2\\) and took the first point left, (\\(1\\), \\(1\\)), as the blocked point, ignoring Clue \\(3\\). Clue \\(3\\) needs the up number to be greater than the across number, which only (\\(1\\), \\(2\\)) satisfies, so the answer is \\(11\\) paths.",
        "misconceptionId": "G6-CLUEREV:w1-D"
      }
    ],
    "retryHint": "Keep only the points that every clue allows, then list the ways to reach that point and the ways to finish from it, and take those paths away.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:w1-B",
        "description": "Chose \\(9\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the paths that pass through the blocked point (\\(1\\), \\(2\\)) instead of the paths that avoid it.",
        "remediation": "Nine of the \\(20\\) paths use it, so \\(20 − 9 = 11\\) paths avoid it."
      },
      {
        "misconceptionId": "G6-CONDITION:w1-C",
        "description": "Chose \\(20\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave all the paths from the start to the finish and ignored the blocked point.",
        "remediation": "Nine of the \\(20\\) paths pass through (\\(1\\), \\(2\\)), so \\(20 − 9 = 11\\) paths."
      },
      {
        "misconceptionId": "G6-CLUEREV:w1-D",
        "description": "Chose \\(8\\) paths",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Stopped after Clue \\(2\\) and took the first point left, (\\(1\\), \\(1\\)), as the blocked point, ignoring Clue \\(3\\).",
        "remediation": "Clue \\(3\\) needs the up number to be greater than the across number, which only (\\(1\\), \\(2\\)) satisfies, so the answer is \\(11\\) paths."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "tier": "H",
    "question": "Each of the \\(38\\) campers joins the trek, the quiz or both. The trek group is three times as large as the quiz group, and at least \\(11\\) campers join the quiz. What is the least possible number of people who join both?",
    "options": [
      {
        "text": "\\(10\\) people",
        "correct": false,
        "feedback": "Chose \\(10\\) people. Took the largest quiz group that fits, \\(12\\), with a trek group of \\(36\\), and found \\(36 + 12 = 48\\) and \\(48 − 38 = 10\\), but the least overlap needs the smallest quiz group, \\(11\\), which gives \\(33 + 11 − 38 = 6\\).",
        "misconceptionId": "G6-BOUNDS:w2-A"
      },
      {
        "text": "\\(6\\) people",
        "correct": true,
        "feedback": "Correct. The quiz group has at least \\(11\\) campers and the trek group is \\(3 × 11 = 33\\), so the groups hold \\(33 + 11 = 44\\) places for \\(38\\) campers and at least \\(44 − 38 = 6\\) join both."
      },
      {
        "text": "\\(5\\) people",
        "correct": false,
        "feedback": "Chose \\(5\\) people. Took the campers outside the trek group, \\(38 − 33 = 5\\), as the overlap, but those campers are not in the trek at all, so they cannot be in both. The groups hold \\(33 + 11 = 44\\) places for \\(38\\) campers, and \\(44 − 38 = 6\\).",
        "misconceptionId": "G6-OVERLAP:w2-C"
      },
      {
        "text": "\\(11\\) people",
        "correct": false,
        "feedback": "Chose \\(11\\) people. Took the \\(11\\) who must join the quiz as the overlap, but they are the whole quiz group, and the overlap is only the part of it that also joins the trek. The trek group is \\(33\\), and \\(33 + 11 − 38 = 6\\).",
        "misconceptionId": "G6-BOUNDS:w2-D"
      }
    ],
    "retryHint": "Find the smallest quiz group allowed, then the trek group that goes with it, and compare the two groups together with the \\(38\\) campers.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies to explaining why some people must overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:w2-A",
        "description": "Chose \\(10\\) people",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the largest quiz group that fits, \\(12\\), with a trek group of \\(36\\), and found \\(36 + 12 = 48\\) and \\(48 − 38 = 10\\), but the least overlap needs the smallest quiz group, \\(11\\), which gives \\(33 + 11 − 38 = 6\\).",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-C",
        "description": "Chose \\(5\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the campers outside the trek group, \\(38 − 33 = 5\\), as the overlap, but those campers are not in the trek at all, so they cannot be in both.",
        "remediation": "The groups hold \\(33 + 11 = 44\\) places for \\(38\\) campers, and \\(44 − 38 = 6\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:w2-D",
        "description": "Chose \\(11\\) people",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the \\(11\\) who must join the quiz as the overlap, but they are the whole quiz group, and the overlap is only the part of it that also joins the trek.",
        "remediation": "The trek group is \\(33\\), and \\(33 + 11 − 38 = 6\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "tier": "H",
    "question": "A password is \\(3\\) different symbols, in order, from the letters P, Q, R and the digits \\(1\\) to \\(6\\). A letter first is followed by two digits; a digit first by two letters. How many different passwords are possible?",
    "options": [
      {
        "text": "\\(162\\) passwords",
        "correct": false,
        "feedback": "Chose \\(162\\) passwords. Let the tails repeat symbols, \\(3 × 6 × 6 = 108\\) and \\(6 × 3 × 3 = 54\\), then added \\(108 + 54 = 162\\), but the \\(3\\) symbols must be different, so the tails shrink: \\(3 × 6 × 5 = 90\\) and \\(6 × 3 × 2 = 36\\).",
        "misconceptionId": "G6-REPEATRULE:w3-A"
      },
      {
        "text": "\\(36\\) passwords",
        "correct": false,
        "feedback": "Chose \\(36\\) passwords. Worked out only the digit-first case, \\(6 × 3 × 2 = 36\\), and left out the letter-first passwords, which add \\(3 × 6 × 5 = 90\\) more: \\(36 + 90 = 126\\).",
        "misconceptionId": "G6-CASEWORK:w3-B"
      },
      {
        "text": "\\(126\\) passwords",
        "correct": true,
        "feedback": "Correct. Letter first: \\(3\\) letters, then \\(6\\) digits, then \\(5\\) digits, so \\(3 × 6 × 5 = 90\\). Digit first: \\(6\\) digits, then \\(3\\) letters, then \\(2\\) letters, so \\(6 × 3 × 2 = 36\\). The cases never overlap, so \\(90 + 36 = 126\\) passwords."
      },
      {
        "text": "\\(90\\) passwords",
        "correct": false,
        "feedback": "Chose \\(90\\) passwords. Worked out only the letter-first case, \\(3 × 6 × 5 = 90\\), and left out the digit-first passwords, which add \\(6 × 3 × 2 = 36\\) more: \\(90 + 36 = 126\\).",
        "misconceptionId": "G6-CASEWORK:w3-D"
      }
    ],
    "retryHint": "Write the three places as boxes and count the options for each box, one kind of first symbol at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:w3-A",
        "description": "Chose \\(162\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the tails repeat symbols, \\(3 × 6 × 6 = 108\\) and \\(6 × 3 × 3 = 54\\), then added \\(108 + 54 = 162\\), but the \\(3\\) symbols must be different, so the tails shrink: \\(3 × 6 × 5 = 90\\) and \\(6 × 3 × 2 = 36\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:w3-B",
        "description": "Chose \\(36\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Worked out only the digit-first case, \\(6 × 3 × 2 = 36\\), and left out the letter-first passwords, which add \\(3 × 6 × 5 = 90\\) more: \\(36 + 90 = 126\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-CASEWORK:w3-D",
        "description": "Chose \\(90\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Worked out only the letter-first case, \\(3 × 6 × 5 = 90\\), and left out the digit-first passwords, which add \\(6 × 3 × 2 = 36\\) more: \\(90 + 36 = 126\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "tier": "H",
    "question": "Sagar and Tanvi have \\(40\\) coins between them. Sagar gave Tanvi \\(6\\) coins. Then Tanvi gave Sagar a third of her coins. Sagar now has \\(22\\) coins. How many coins did Sagar have at the start?",
    "options": [
      {
        "text": "\\(28\\) coins",
        "correct": false,
        "feedback": "Chose \\(28\\) coins. Added \\(22 + 6 = 28\\), undoing Sagar's gift to Tanvi but skipping the coins Tanvi gave back. Tanvi's gift must be taken off first.",
        "misconceptionId": "G6-WORKBACK:w4-A"
      },
      {
        "text": "\\(37\\) coins",
        "correct": false,
        "feedback": "Chose \\(37\\) coins. Added \\(22 + 9 = 31\\) and then \\(31 + 6 = 37\\), adding Tanvi's gift to Sagar's coins instead of taking it off. Working back, her gift of \\(9\\) coins comes off first.",
        "misconceptionId": "G6-WRONGOP:w4-B"
      },
      {
        "text": "\\(13\\) coins",
        "correct": false,
        "feedback": "Chose \\(13\\) coins. Worked back only as far as Sagar's coins before Tanvi's gift, \\(22 − 9 = 13\\), and stopped. Sagar gave Tanvi \\(6\\) coins earlier, so add those back too.",
        "misconceptionId": "G6-WORKBACK:w4-C"
      },
      {
        "text": "\\(19\\) coins",
        "correct": true,
        "feedback": "Correct. Tanvi has \\(40 − 22 = 18\\) coins after giving a third away, so two thirds of her coins were \\(18\\) and she had \\(27\\), giving Sagar \\(9\\). Before that Sagar had \\(22 − 9 = 13\\), and before his own gift he had \\(13 + 6 = 19\\), so \\(19\\) coins."
      }
    ],
    "retryHint": "Use the total of \\(40\\) to find what Tanvi held at the end, then undo the two gifts one at a time, starting with the last.",
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:w4-A",
        "description": "Chose \\(28\\) coins",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(22 + 6 = 28\\), undoing Sagar's gift to Tanvi but skipping the coins Tanvi gave back.",
        "remediation": "Tanvi's gift must be taken off first."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-B",
        "description": "Chose \\(37\\) coins",
        "rootCause": "Wrong Operation Substituted — Added \\(22 + 9 = 31\\) and then \\(31 + 6 = 37\\), adding Tanvi's gift to Sagar's coins instead of taking it off.",
        "remediation": "Working back, her gift of \\(9\\) coins comes off first."
      },
      {
        "misconceptionId": "G6-WORKBACK:w4-C",
        "description": "Chose \\(13\\) coins",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked back only as far as Sagar's coins before Tanvi's gift, \\(22 − 9 = 13\\), and stopped.",
        "remediation": "Sagar gave Tanvi \\(6\\) coins earlier, so add those back too."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "tier": "H",
    "question": "A bus ticket number has three different digits chosen from \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\), and cannot start with \\(0\\). How many ticket numbers are multiples of \\(5\\)?",
    "options": [
      {
        "text": "\\(30\\) numbers",
        "correct": false,
        "feedback": "Chose \\(30\\) numbers. Counted the numbers ending in \\(0\\), \\(6 × 5 = 30\\), and missed the case of numbers ending in \\(5\\). Add it: \\(5 × 5 = 25\\), and \\(30 + 25 = 55\\), so \\(55\\) numbers.",
        "misconceptionId": "G6-CASEWORK:w5-A"
      },
      {
        "text": "\\(60\\) numbers",
        "correct": false,
        "feedback": "Chose \\(60\\) numbers. Allowed \\(0\\) as the first digit in the case ending in \\(5\\), \\(6 × 5 = 30\\), and \\(30 + 30 = 60\\). A number cannot start with \\(0\\), so that case has \\(5 × 5 = 25\\), so \\(30 + 25 = 55\\), so \\(55\\) numbers.",
        "misconceptionId": "G6-REPEATRULE:w5-B"
      },
      {
        "text": "\\(50\\) numbers",
        "correct": false,
        "feedback": "Chose \\(50\\) numbers. Applied the not-\\(0\\)-first rule to the case ending in \\(0\\) as well, \\(5 × 5 = 25\\), and \\(25 + 25 = 50\\). With units \\(0\\) the first digit may be any of \\(6\\) digits: \\(6 × 5 = 30\\), and \\(30 + 25 = 55\\), so \\(55\\) numbers.",
        "misconceptionId": "G6-CASEWORK:w5-C"
      },
      {
        "text": "\\(55\\) numbers",
        "correct": true,
        "feedback": "Correct. Split by the units digit. Units \\(0\\): first digit from \\(6\\) others, second from \\(5\\), so \\(6 × 5 = 30\\). Units \\(5\\): first digit not \\(0\\) or \\(5\\), so \\(5\\) choices, second digit \\(5\\) choices, so \\(5 × 5 = 25\\). \\(30 + 25 = 55\\) numbers."
      }
    ],
    "retryHint": "Work out the numbers ending in \\(0\\) first, then those ending in \\(5\\), and each time ask which digits are still free for the first place.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:w5-A",
        "description": "Chose \\(30\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the numbers ending in \\(0\\), \\(6 × 5 = 30\\), and missed the case of numbers ending in \\(5\\).",
        "remediation": "Add it: \\(5 × 5 = 25\\), and \\(30 + 25 = 55\\), so \\(55\\) numbers."
      },
      {
        "misconceptionId": "G6-REPEATRULE:w5-B",
        "description": "Chose \\(60\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed \\(0\\) as the first digit in the case ending in \\(5\\), \\(6 × 5 = 30\\), and \\(30 + 30 = 60\\).",
        "remediation": "A number cannot start with \\(0\\), so that case has \\(5 × 5 = 25\\), so \\(30 + 25 = 55\\), so \\(55\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:w5-C",
        "description": "Chose \\(50\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Applied the not-\\(0\\)-first rule to the case ending in \\(0\\) as well, \\(5 × 5 = 25\\), and \\(25 + 25 = 50\\).",
        "remediation": "With units \\(0\\) the first digit may be any of \\(6\\) digits: \\(6 × 5 = 30\\), and \\(30 + 25 = 55\\), so \\(55\\) numbers."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Five flags (green, red, white, orange, blue) hang on a rope in a row, each once, from left to right. How many different orders fit both clues? Clues: \\(1\\). Green hangs first. \\(2\\). Red does not hang last.",
    "options": [
      {
        "text": "\\(24\\) orders",
        "correct": false,
        "feedback": "Chose \\(24\\) orders. Fixed green first and arranged the other four flags freely, \\(4 × 3 × 2 × 1 = 24\\), and ignored clue \\(2\\). With red last there are \\(3 × 2 × 1 = 6\\) orders, so \\(24 − 6 = 18\\) orders.",
        "misconceptionId": "G6-CONDITION:w6-A"
      },
      {
        "text": "\\(18\\) orders",
        "correct": true,
        "feedback": "Correct. Clue \\(1\\) fixes green first. The other four flags fill places \\(2\\) to \\(5\\) in \\(4 × 3 × 2 × 1 = 24\\) orders. With red last there are \\(3 × 2 × 1 = 6\\) orders. Clue \\(2\\) removes them, so \\(24 − 6 = 18\\) orders."
      },
      {
        "text": "\\(96\\) orders",
        "correct": false,
        "feedback": "Chose \\(96\\) orders. Used clue \\(2\\) alone: all \\(5 × 4 × 3 × 2 × 1 = 120\\) orders, minus the \\(4 × 3 × 2 × 1 = 24\\) with red last, \\(120 − 24 = 96\\). Clue \\(1\\) fixes green first, so only \\(24 − 6 = 18\\) orders remain.",
        "misconceptionId": "G6-CLUEREV:w6-C"
      },
      {
        "text": "\\(6\\) orders",
        "correct": false,
        "feedback": "Chose \\(6\\) orders. Counted the orders with red last, \\(3 × 2 × 1 = 6\\), which are exactly the orders that clue \\(2\\) forbids. Take them from all \\(24\\) orders: \\(24 − 6 = 18\\) orders.",
        "misconceptionId": "G6-COMPLEMENT:w6-D"
      }
    ],
    "retryHint": "Use the clue that fixes a place first. Then count the orders of the flags that are left, and take away the orders the other clue rules out.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:w6-A",
        "description": "Chose \\(24\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Fixed green first and arranged the other four flags freely, \\(4 × 3 × 2 × 1 = 24\\), and ignored clue \\(2\\).",
        "remediation": "With red last there are \\(3 × 2 × 1 = 6\\) orders, so \\(24 − 6 = 18\\) orders."
      },
      {
        "misconceptionId": "G6-CLUEREV:w6-C",
        "description": "Chose \\(96\\) orders",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used clue \\(2\\) alone: all \\(5 × 4 × 3 × 2 × 1 = 120\\) orders, minus the \\(4 × 3 × 2 × 1 = 24\\) with red last, \\(120 − 24 = 96\\).",
        "remediation": "Clue \\(1\\) fixes green first, so only \\(24 − 6 = 18\\) orders remain."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:w6-D",
        "description": "Chose \\(6\\) orders",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the orders with red last, \\(3 × 2 × 1 = 6\\), which are exactly the orders that clue \\(2\\) forbids.",
        "remediation": "Take them from all \\(24\\) orders: \\(24 − 6 = 18\\) orders."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "tier": "H",
    "question": "A bus route number is a two-digit number. Its two digits are different factors of \\(72\\), its tens digit is larger than its units digit, and the number is odd. How many different routes are possible?",
    "options": [
      {
        "text": "\\(10\\) routes",
        "correct": true,
        "feedback": "Correct. The digits that are factors of \\(72\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\) and \\(9\\). By odd units digit: \\(1\\) gives \\(21\\), \\(31\\), \\(41\\), \\(61\\), \\(81\\), \\(91\\); \\(3\\) gives \\(43\\), \\(63\\), \\(83\\), \\(93\\); \\(9\\) gives none. Then \\(6 + 4 = 10\\) routes."
      },
      {
        "text": "\\(18\\) routes",
        "correct": false,
        "feedback": "Chose \\(18\\) routes. Let any of the \\(6\\) other digits go in the tens place for each odd units digit \\(1\\), \\(3\\) and \\(9\\), so \\(3 × 6 = 18\\), but the tens digit must be larger than the units digit. Only \\(6 + 4 + 0 = 10\\) routes do.",
        "misconceptionId": "G6-CONDITION:w7-B"
      },
      {
        "text": "\\(21\\) routes",
        "correct": false,
        "feedback": "Chose \\(21\\) routes. Left out the rule that the number is odd, so every pair with the larger digit first was counted: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) routes. Only the numbers ending in \\(1\\), \\(3\\) or \\(9\\) are odd, which leaves \\(6 + 4 = 10\\) routes.",
        "misconceptionId": "G6-PATHS:w7-C"
      },
      {
        "text": "\\(4\\) routes",
        "correct": false,
        "feedback": "Chose \\(4\\) routes. Left \\(1\\) out of the digits, though \\(1\\) is a factor of \\(72\\), so only \\(43\\), \\(63\\), \\(83\\) and \\(93\\) were counted. Units digit \\(1\\) adds \\(6\\) more routes, so \\(4 + 6 = 10\\) routes.",
        "misconceptionId": "G6-COUNT:w7-D"
      }
    ],
    "retryHint": "List the factors of \\(72\\) that are single digits, then take each odd units digit in turn and write the larger tens digits.",
    "backward": "Chapter 3 of this grade covers the factors of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:w7-B",
        "description": "Chose \\(18\\) routes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Let any of the \\(6\\) other digits go in the tens place for each odd units digit \\(1\\), \\(3\\) and \\(9\\), so \\(3 × 6 = 18\\), but the tens digit must be larger than the units digit.",
        "remediation": "Only \\(6 + 4 + 0 = 10\\) routes do."
      },
      {
        "misconceptionId": "G6-PATHS:w7-C",
        "description": "Chose \\(21\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Left out the rule that the number is odd, so every pair with the larger digit first was counted: \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\) routes.",
        "remediation": "Only the numbers ending in \\(1\\), \\(3\\) or \\(9\\) are odd, which leaves \\(6 + 4 = 10\\) routes."
      },
      {
        "misconceptionId": "G6-COUNT:w7-D",
        "description": "Chose \\(4\\) routes",
        "rootCause": "Counting Off-By-One — Left \\(1\\) out of the digits, though \\(1\\) is a factor of \\(72\\), so only \\(43\\), \\(63\\), \\(83\\) and \\(93\\) were counted.",
        "remediation": "Units digit \\(1\\) adds \\(6\\) more routes, so \\(4 + 6 = 10\\) routes."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Of \\(12\\) stalls, \\(8\\) sell tea and \\(7\\) sell snacks, and a stall may sell both or neither. Suppose as few stalls as possible sell both. A visitor picks one stall that sells only tea and one that sells only snacks. How many different picks (tea stall, snack stall) are possible?",
    "options": [
      {
        "text": "\\(56\\) picks",
        "correct": false,
        "feedback": "Chose \\(56\\) picks. Multiplied all \\(8\\) tea stalls by all \\(7\\) snack stalls, \\(8 × 7 = 56\\), which includes stalls that sell both. With the fewest selling both, \\(5\\) sell only tea and \\(4\\) sell only snacks, so \\(5 × 4 = 20\\) picks.",
        "misconceptionId": "G6-OVERLAP:w8-A"
      },
      {
        "text": "\\(9\\) picks",
        "correct": false,
        "feedback": "Chose \\(9\\) picks. Added \\(5 + 4 = 9\\), the stalls that sell exactly one item, but a pick needs one of each, so the counts multiply. \\(5 × 4 = 20\\) picks.",
        "misconceptionId": "G6-PRODRULE:w8-B"
      },
      {
        "text": "\\(20\\) picks",
        "correct": true,
        "feedback": "Correct. Fewest selling both: \\(8 + 7 = 15\\) and \\(15 − 12 = 3\\). Only tea: \\(8 − 3 = 5\\). Only snacks: \\(7 − 3 = 4\\). Each tea stall pairs with each snack stall, so \\(5 × 4 = 20\\) picks."
      },
      {
        "text": "\\(15\\) picks",
        "correct": false,
        "feedback": "Chose \\(15\\) picks. Multiplied the \\(3\\) stalls that sell both by the \\(5\\) that sell only tea, \\(3 × 5 = 15\\), instead of using the \\(4\\) that sell only snacks. The picks are \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-OVERLAP:w8-D"
      }
    ],
    "retryHint": "First find how many stalls sell both in the case with the fewest. Then find how many sell only tea and how many sell only snacks.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:w8-A",
        "description": "Chose \\(56\\) picks",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied all \\(8\\) tea stalls by all \\(7\\) snack stalls, \\(8 × 7 = 56\\), which includes stalls that sell both.",
        "remediation": "With the fewest selling both, \\(5\\) sell only tea and \\(4\\) sell only snacks, so \\(5 × 4 = 20\\) picks."
      },
      {
        "misconceptionId": "G6-PRODRULE:w8-B",
        "description": "Chose \\(9\\) picks",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added \\(5 + 4 = 9\\), the stalls that sell exactly one item, but a pick needs one of each, so the counts multiply.",
        "remediation": "\\(5 × 4 = 20\\) picks."
      },
      {
        "misconceptionId": "G6-OVERLAP:w8-D",
        "description": "Chose \\(15\\) picks",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied the \\(3\\) stalls that sell both by the \\(5\\) that sell only tea, \\(3 × 5 = 15\\), instead of using the \\(4\\) that sell only snacks.",
        "remediation": "The picks are \\(5 × 4 = 20\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "tier": "H",
    "question": "These one-way legs have lengths in km. A route from A to F is a middle route if its total is neither the least total nor the greatest total of the routes. How many routes from A to F are middle routes? Routes: A to B \\(1\\), A to C \\(2\\), A to D \\(5\\), A to E \\(1\\), B to C \\(4\\), C to D \\(1\\), C to F \\(1\\), D to E \\(2\\), D to F \\(4\\), E to F \\(2\\)",
    "options": [
      {
        "text": "\\(9\\) routes",
        "correct": false,
        "feedback": "Chose \\(9\\) routes. Counted every route from A to F, so the routes with the shortest and the longest totals were not taken out. Four routes have a total of \\(3\\) km or \\(10\\) km, so \\(9 − 4 = 5\\) routes are in the middle.",
        "misconceptionId": "G6-COMPLEMENT:d1-A"
      },
      {
        "text": "\\(4\\) routes",
        "correct": false,
        "feedback": "Chose \\(4\\) routes. Counted the routes with the shortest or the longest total, two of \\(3\\) km and two of \\(10\\) km, instead of the routes between. Those \\(4\\) routes are taken out of the \\(9\\), so \\(9 − 4 = 5\\) routes.",
        "misconceptionId": "G6-PATHS:d1-B"
      },
      {
        "text": "\\(3\\) routes",
        "correct": false,
        "feedback": "Chose \\(3\\) routes. Counted the different middle totals, \\(6\\), \\(7\\) and \\(9\\) km, instead of the routes. The total \\(7\\) km comes from two routes and \\(9\\) km from two routes, so the middle holds \\(1 + 2 + 2 = 5\\) routes.",
        "misconceptionId": "G6-PATHS:d1-C"
      },
      {
        "text": "\\(5\\) routes",
        "correct": true,
        "feedback": "Correct. Listing gives \\(9\\) routes with totals \\(3\\), \\(3\\), \\(6\\), \\(7\\), \\(7\\), \\(9\\), \\(9\\), \\(10\\) and \\(10\\) km. The shortest total is \\(3\\) km and the longest is \\(10\\) km, each from two routes. The routes of \\(6\\), \\(7\\), \\(7\\), \\(9\\) and \\(9\\) km are neither, so \\(5\\) routes."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:d1-A",
        "description": "Chose \\(9\\) routes",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted every route from A to F, so the routes with the shortest and the longest totals were not taken out.",
        "remediation": "Four routes have a total of \\(3\\) km or \\(10\\) km, so \\(9 − 4 = 5\\) routes are in the middle."
      },
      {
        "misconceptionId": "G6-PATHS:d1-B",
        "description": "Chose \\(4\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the routes with the shortest or the longest total, two of \\(3\\) km and two of \\(10\\) km, instead of the routes between.",
        "remediation": "Those \\(4\\) routes are taken out of the \\(9\\), so \\(9 − 4 = 5\\) routes."
      },
      {
        "misconceptionId": "G6-PATHS:d1-C",
        "description": "Chose \\(3\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the different middle totals, \\(6\\), \\(7\\) and \\(9\\) km, instead of the routes.",
        "remediation": "The total \\(7\\) km comes from two routes and \\(9\\) km from two routes, so the middle holds \\(1 + 2 + 2 = 5\\) routes."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "tier": "C",
    "question": "A camp has \\(40\\) players. \\(25\\) play cricket in all and \\(20\\) play hockey in all. Each player plays cricket, hockey, both or neither. At least \\(10\\) play cricket but not hockey. What is the greatest possible number of players who play both?",
    "options": [
      {
        "text": "\\(15\\) players",
        "correct": true,
        "feedback": "Correct. At least \\(10\\) of the \\(25\\) cricket players play cricket only, so at most \\(25 − 10 = 15\\) play both. That is under the hockey group of \\(20\\), and it can happen: \\(10\\) play only cricket, \\(15\\) play both and \\(5\\) play only hockey."
      },
      {
        "text": "\\(5\\) players",
        "correct": false,
        "feedback": "Chose \\(5\\) players. Found the least overlap, \\(25 + 20 − 40 = 5\\), which is the fewest players who must play both, and not the greatest. The greatest is limited by the \\(10\\) who play cricket only: \\(25 − 10 = 15\\).",
        "misconceptionId": "G6-BOUNDS:d2-B"
      },
      {
        "text": "\\(20\\) players",
        "correct": false,
        "feedback": "Chose \\(20\\) players. Took the size of the hockey group, the smaller one, as the greatest overlap, but \\(10\\) of the \\(25\\) cricket players must play cricket only, so at most \\(25 − 10 = 15\\) cricket players can also play hockey.",
        "misconceptionId": "G6-BOUNDS:d2-C"
      },
      {
        "text": "\\(35\\) players",
        "correct": false,
        "feedback": "Chose \\(35\\) players. Added the \\(10\\) to the cricket group, \\(25 + 10 = 35\\), instead of taking them away, but the overlap can never be larger than the cricket group of \\(25\\).",
        "misconceptionId": "G6-PRODRULE:d2-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies to reading at least precisely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:d2-B",
        "description": "Chose \\(5\\) players",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Found the least overlap, \\(25 + 20 − 40 = 5\\), which is the fewest players who must play both, and not the greatest.",
        "remediation": "The greatest is limited by the \\(10\\) who play cricket only: \\(25 − 10 = 15\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:d2-C",
        "description": "Chose \\(20\\) players",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the size of the hockey group, the smaller one, as the greatest overlap, but \\(10\\) of the \\(25\\) cricket players must play cricket only, so at most \\(25 − 10 = 15\\) cricket players can also play hockey.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G6-PRODRULE:d2-D",
        "description": "Chose \\(35\\) players",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(10\\) to the cricket group, \\(25 + 10 = 35\\), instead of taking them away, but the overlap can never be larger than the cricket group of \\(25\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "tier": "T",
    "question": "A padlock password has \\(3\\) different digits from \\(1\\) to \\(6\\), in order. Its first digit is \\(5\\) or \\(6\\), and its last digit is even. How many different passwords are possible?",
    "options": [
      {
        "text": "\\(24\\) passwords",
        "correct": false,
        "feedback": "Chose \\(24\\) passwords. Multiplied \\(2 × 3 × 4\\), giving the last digit the \\(3\\) even digits \\(2\\), \\(4\\), \\(6\\) whichever first digit is used, but if the first digit is \\(6\\) only \\(2\\) and \\(4\\) are left, so the cases differ: \\(12 + 8 = 20\\).",
        "misconceptionId": "G6-CASEWORK:d3-A"
      },
      {
        "text": "\\(20\\) passwords",
        "correct": true,
        "feedback": "Correct. Split by the first digit, because it changes the even digits left. First digit \\(5\\): the last digit is \\(2\\), \\(4\\) or \\(6\\), which is \\(3\\) choices, and the middle digit has \\(4\\), so \\(3 × 4 = 12\\). First digit \\(6\\): the last digit is \\(2\\) or \\(4\\), which is \\(2\\) choices, and the middle digit has \\(4\\), so \\(2 × 4 = 8\\). Then \\(12 + 8 = 20\\) passwords."
      },
      {
        "text": "\\(40\\) passwords",
        "correct": false,
        "feedback": "Chose \\(40\\) passwords. Took \\(2\\) first digits, then \\(5\\) digits for the second place and \\(4\\) for the third, \\(2 × 5 × 4 = 40\\), but that never makes the last digit even; the last digit comes from \\(2\\), \\(4\\), \\(6\\) minus any used, so \\(12 + 8 = 20\\).",
        "misconceptionId": "G6-SIGN:d3-C"
      },
      {
        "text": "\\(16\\) passwords",
        "correct": false,
        "feedback": "Chose \\(16\\) passwords. Multiplied \\(2 × 2 × 4\\), giving the last digit only the \\(2\\) even digits \\(2\\) and \\(4\\) whichever first digit is used, but if the first digit is \\(5\\) then \\(6\\) is free too, which makes \\(3\\) choices: \\(12 + 8 = 20\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d3-A",
        "description": "Chose \\(24\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(2 × 3 × 4\\), giving the last digit the \\(3\\) even digits \\(2\\), \\(4\\), \\(6\\) whichever first digit is used, but if the first digit is \\(6\\) only \\(2\\) and \\(4\\) are left, so the cases differ: \\(12 + 8 = 20\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-SIGN:d3-C",
        "description": "Chose \\(40\\) passwords",
        "rootCause": "Sign Error (Negative Numbers) — Took \\(2\\) first digits, then \\(5\\) digits for the second place and \\(4\\) for the third, \\(2 × 5 × 4 = 40\\), but that never makes the last digit even; the last digit comes from \\(2\\), \\(4\\), \\(6\\) minus any used, so \\(12 + 8 = 20\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-D",
        "description": "Chose \\(16\\) passwords",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(2 × 2 × 4\\), giving the last digit only the \\(2\\) even digits \\(2\\) and \\(4\\) whichever first digit is used, but if the first digit is \\(5\\) then \\(6\\) is free too, which makes \\(3\\) choices: \\(12 + 8 = 20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "tier": "S",
    "question": "Hema claims that if the product of two whole numbers is a multiple of \\(12\\), then one of the two numbers is a multiple of \\(12\\). Which pair of numbers shows the claim is false?",
    "options": [
      {
        "text": "\\(5\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(7\\). Added \\(5 + 7 = 12\\) instead of multiplying. The product is \\(5 × 7 = 35\\), which is not a multiple of \\(12\\), so the claim says nothing about this pair.",
        "misconceptionId": "G6-OPSWAP:d4-A"
      },
      {
        "text": "\\(24\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(24\\) and \\(7\\). Found that \\(24 × 7 = 168\\) is a multiple of \\(12\\), but \\(24\\) is itself a multiple of \\(12\\), so the pair agrees with the claim.",
        "misconceptionId": "G6-COUNTEREX:d4-B"
      },
      {
        "text": "\\(4\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 9 = 36\\) and \\(36 ÷ 12 = 3\\), so the product is a multiple of \\(12\\), yet neither \\(4\\) nor \\(9\\) is a multiple of \\(12\\)."
      },
      {
        "text": "\\(6\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(5\\). Saw that neither number is a multiple of \\(12\\) and stopped. The product is \\(6 × 5 = 30\\), which is not a multiple of \\(12\\), so the claim says nothing about this pair.",
        "misconceptionId": "G6-OVERLAP:d4-D"
      }
    ],
    "backward": "Chapter 3 of this grade for multiples and factors; TWM.\\(04\\) applies, one example that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d4-A",
        "description": "Chose \\(5\\) and \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5 + 7 = 12\\) instead of multiplying.",
        "remediation": "The product is \\(5 × 7 = 35\\), which is not a multiple of \\(12\\), so the claim says nothing about this pair."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d4-B",
        "description": "Chose \\(24\\) and \\(7\\)",
        "rootCause": "Claim Accepted Without Checking It — Found that \\(24 × 7 = 168\\) is a multiple of \\(12\\), but \\(24\\) is itself a multiple of \\(12\\), so the pair agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-OVERLAP:d4-D",
        "description": "Chose \\(6\\) and \\(5\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Saw that neither number is a multiple of \\(12\\) and stopped.",
        "remediation": "The product is \\(6 × 5 = 30\\), which is not a multiple of \\(12\\), so the claim says nothing about this pair."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "tier": "H",
    "question": "How many three-digit numbers have digits that add up to \\(9\\) and three different digits? A number cannot start with \\(0\\).",
    "options": [
      {
        "text": "\\(45\\) numbers",
        "correct": false,
        "feedback": "Chose \\(45\\) numbers. Counted every three-digit number with digit sum \\(9\\), \\(9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45\\), and did not remove the numbers with a repeated digit. Those are \\(11\\), so \\(45 − 11 = 34\\), so \\(34\\) numbers.",
        "misconceptionId": "G6-REPEATRULE:d5-A"
      },
      {
        "text": "\\(34\\) numbers",
        "correct": true,
        "feedback": "Correct. Digit sum \\(9\\) by hundreds digit \\(1\\) to \\(9\\) gives \\(9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45\\) numbers. Take away the repeats: \\(900\\); \\(117\\), \\(171\\), \\(711\\); \\(225\\), \\(252\\), \\(522\\); \\(333\\); \\(441\\), \\(414\\), \\(144\\), which is \\(11\\). \\(45 − 11 = 34\\) numbers."
      },
      {
        "text": "\\(11\\) numbers",
        "correct": false,
        "feedback": "Chose \\(11\\) numbers. Counted the numbers with a repeated digit, the complement, and gave them as the answer without taking them from the \\(45\\). \\(45 − 11 = 34\\), so \\(34\\) numbers.",
        "misconceptionId": "G6-REPEATRULE:d5-C"
      },
      {
        "text": "\\(30\\) numbers",
        "correct": false,
        "feedback": "Chose \\(30\\) numbers. Counted each of the \\(5\\) repeated-digit patterns (\\(900\\), \\(117\\), \\(225\\), \\(333\\), \\(441\\)) as \\(3\\) numbers, \\(5 × 3 = 15\\), then \\(45 − 15 = 30\\). The patterns \\(900\\) and \\(333\\) give \\(1\\) number each, so only \\(11\\) go: \\(45 − 11 = 34\\), so \\(34\\) numbers.",
        "misconceptionId": "G6-REPEATRULE:d5-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d5-A",
        "description": "Chose \\(45\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted every three-digit number with digit sum \\(9\\), \\(9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45\\), and did not remove the numbers with a repeated digit.",
        "remediation": "Those are \\(11\\), so \\(45 − 11 = 34\\), so \\(34\\) numbers."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d5-C",
        "description": "Chose \\(11\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted the numbers with a repeated digit, the complement, and gave them as the answer without taking them from the \\(45\\).",
        "remediation": "\\(45 − 11 = 34\\), so \\(34\\) numbers."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d5-D",
        "description": "Chose \\(30\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted each of the \\(5\\) repeated-digit patterns (\\(900\\), \\(117\\), \\(225\\), \\(333\\), \\(441\\)) as \\(3\\) numbers, \\(5 × 3 = 15\\), then \\(45 − 15 = 30\\).",
        "remediation": "The patterns \\(900\\) and \\(333\\) give \\(1\\) number each, so only \\(11\\) go: \\(45 − 11 = 34\\), so \\(34\\) numbers."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "In a group of \\(30\\) pupils, \\(18\\) play football and \\(16\\) play cricket; a pupil may play both or neither. A captain is picked from those who play both and a vice-captain from those who play exactly one of the two. What is the greatest number of different picks (captain, vice-captain) that any possible overlap allows?",
    "options": [
      {
        "text": "\\(140\\) picks",
        "correct": false,
        "feedback": "Chose \\(140\\) picks. Took the middle of the range \\(4\\) to \\(16\\), an overlap of \\(10\\), so \\(10 × 14 = 140\\), and assumed the middle gives the greatest. An overlap of \\(8\\) gives \\(8 × 18 = 144\\) and an overlap of \\(9\\) gives \\(9 × 16 = 144\\), which are larger.",
        "misconceptionId": "G6-BOUNDS:d6-A"
      },
      {
        "text": "\\(32\\) picks",
        "correct": false,
        "feedback": "Chose \\(32\\) picks. Used the greatest possible overlap, \\(16\\) pupils, so \\(16 × 2 = 32\\), and did not test the overlaps in between. Checking them gives \\(8 × 18 = 144\\) and \\(9 × 16 = 144\\), much larger.",
        "misconceptionId": "G6-BOUNDS:d6-B"
      },
      {
        "text": "\\(104\\) picks",
        "correct": false,
        "feedback": "Chose \\(104\\) picks. Used the least possible overlap, \\(4\\) pupils, so \\(4 × 26 = 104\\), as if the least overlap gave the greatest count. Trying more overlaps shows that \\(8 × 18 = 144\\) is larger.",
        "misconceptionId": "G6-BOUNDS:d6-C"
      },
      {
        "text": "\\(144\\) picks",
        "correct": true,
        "feedback": "Correct. The sets add to \\(18 + 16 = 34\\) for \\(30\\) pupils, so at least \\(4\\) play both, and at most \\(16\\). For each overlap, the pupils who play exactly one game are \\(34\\) minus twice the overlap. Overlap \\(7\\) gives \\(7 × 20 = 140\\). Overlap \\(8\\) gives \\(8 × 18 = 144\\). Overlap \\(9\\) gives \\(9 × 16 = 144\\). Overlap \\(10\\) gives \\(10 × 14 = 140\\). The greatest is \\(144\\) picks."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:d6-A",
        "description": "Chose \\(140\\) picks",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the middle of the range \\(4\\) to \\(16\\), an overlap of \\(10\\), so \\(10 × 14 = 140\\), and assumed the middle gives the greatest.",
        "remediation": "An overlap of \\(8\\) gives \\(8 × 18 = 144\\) and an overlap of \\(9\\) gives \\(9 × 16 = 144\\), which are larger."
      },
      {
        "misconceptionId": "G6-BOUNDS:d6-B",
        "description": "Chose \\(32\\) picks",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Used the greatest possible overlap, \\(16\\) pupils, so \\(16 × 2 = 32\\), and did not test the overlaps in between.",
        "remediation": "Checking them gives \\(8 × 18 = 144\\) and \\(9 × 16 = 144\\), much larger."
      },
      {
        "misconceptionId": "G6-BOUNDS:d6-C",
        "description": "Chose \\(104\\) picks",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Used the least possible overlap, \\(4\\) pupils, so \\(4 × 26 = 104\\), as if the least overlap gave the greatest count.",
        "remediation": "Trying more overlaps shows that \\(8 × 18 = 144\\) is larger."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "tier": "H",
    "question": "A courier walks from the start to the finish along grid lines, moving only right or up, and cannot enter either blocked point. Points are written (across, up). How many different paths are there? Grid (\\(3\\) across, \\(3\\) up): start bottom-left, finish top-right; blocked (\\(0\\), \\(2\\)), (\\(1\\), \\(3\\))",
    "options": [
      {
        "text": "\\(14\\) paths",
        "correct": true,
        "feedback": "Correct. Listing all the paths gives \\(20\\). Only UU reaches (\\(0\\), \\(2\\)), and then \\(4\\) ways finish, so \\(4\\) paths use it. Four ways reach (\\(1\\), \\(3\\)) and then only RR finishes, so \\(4\\) paths use it. Two paths use both: UU, then RU or UR, then RR. Blocked paths are \\(4 + 4 − 2 = 6\\), so \\(20 − 6 = 14\\) paths."
      },
      {
        "text": "\\(16\\) paths",
        "correct": false,
        "feedback": "Chose \\(16\\) paths. Removed only the paths through (\\(0\\), \\(2\\)), \\(20 − 4 = 16\\), and left out the second blocked point (\\(1\\), \\(3\\)). Four more paths use (\\(1\\), \\(3\\)), and \\(2\\) of them were already removed, so \\(16 − 2 = 14\\) paths.",
        "misconceptionId": "G6-PATHS:d7-B"
      },
      {
        "text": "\\(12\\) paths",
        "correct": false,
        "feedback": "Chose \\(12\\) paths. Subtracted the \\(4\\) paths through (\\(0\\), \\(2\\)) and the \\(4\\) through (\\(1\\), \\(3\\)) from \\(20\\), \\(20 − 4 − 4 = 12\\), but the \\(2\\) paths that use both points were taken away twice. Adding them back gives \\(12 + 2 = 14\\) paths.",
        "misconceptionId": "G6-OVERLAP:d7-C"
      },
      {
        "text": "\\(18\\) paths",
        "correct": false,
        "feedback": "Chose \\(18\\) paths. Took away only the \\(2\\) paths that use both blocked points, \\(20 − 2 = 18\\), so the paths that use just one of them stayed in. Together the blocked paths are \\(4 + 4 − 2 = 6\\), so \\(20 − 6 = 14\\) paths.",
        "misconceptionId": "G6-OVERLAP:d7-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:d7-B",
        "description": "Chose \\(16\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Removed only the paths through (\\(0\\), \\(2\\)), \\(20 − 4 = 16\\), and left out the second blocked point (\\(1\\), \\(3\\)).",
        "remediation": "Four more paths use (\\(1\\), \\(3\\)), and \\(2\\) of them were already removed, so \\(16 − 2 = 14\\) paths."
      },
      {
        "misconceptionId": "G6-OVERLAP:d7-C",
        "description": "Chose \\(12\\) paths",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the \\(4\\) paths through (\\(0\\), \\(2\\)) and the \\(4\\) through (\\(1\\), \\(3\\)) from \\(20\\), \\(20 − 4 − 4 = 12\\), but the \\(2\\) paths that use both points were taken away twice.",
        "remediation": "Adding them back gives \\(12 + 2 = 14\\) paths."
      },
      {
        "misconceptionId": "G6-OVERLAP:d7-D",
        "description": "Chose \\(18\\) paths",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only the \\(2\\) paths that use both blocked points, \\(20 − 2 = 18\\), so the paths that use just one of them stayed in.",
        "remediation": "Together the blocked paths are \\(4 + 4 − 2 = 6\\), so \\(20 − 6 = 14\\) paths."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "tier": "T",
    "question": "In a class of \\(48\\) pupils, \\(12\\) like both sports. Lines \\(1\\) to \\(4\\) work out how many pupils like exactly one sport. Which line contains the first mistake? Table: Swimming — likes \\(30\\), does not \\(18\\); Running — likes \\(26\\), does not \\(22\\) Line \\(1\\): \\(30 + 26 = 56\\), which counts the \\(12\\) who like both twice. Line \\(2\\): \\(56 − 12 = 44\\), so \\(44\\) like exactly one sport. Line \\(3\\): \\(48 − 44 = 4\\), so \\(4\\) like neither sport. Line \\(4\\): \\(44 + 4 = 48\\), so the counts check.",
    "options": [
      {
        "text": "Line \\(1\\) \\((30 + 26 = 56)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((30 + 26 = 56)\\). Flagged the sum because \\(56\\) is more than the \\(48\\) pupils, but the sum counts the \\(12\\) who like both twice on purpose, so the line is correct and the mistake comes later.",
        "misconceptionId": "G6-OVERLAP:d8-A"
      },
      {
        "text": "Line \\(3\\) \\((48 − 44 = 4)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((48 − 44 = 4)\\). Flagged the \\(4\\) because it looks small, but \\(48 − 44 = 4\\) is a true subtraction and \\(44\\) pupils do like at least one sport, so \\(4\\) like neither is right. The mistake came earlier, in Line \\(2\\).",
        "misconceptionId": "G6-OVERLAP:d8-B"
      },
      {
        "text": "Line \\(2\\) \\((56 − 12 = 44)\\)",
        "correct": true,
        "feedback": "Correct. \\(56 − 12 = 44\\) takes the \\(12\\) off only once, which gives the pupils who like at least one sport. For exactly one the \\(12\\) must come off twice: \\(56 − 12 − 12 = 32\\), so \\(32\\) pupils."
      },
      {
        "text": "Line \\(4\\) \\((44 + 4 = 48)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((44 + 4 = 48)\\). Doubted the check because it never mentions the \\(12\\) who like both, but \\(44 + 4 = 48\\) is a true sum. The first false statement is Line \\(2\\), which takes the \\(12\\) off only once for exactly one.",
        "misconceptionId": "G6-LINEJUDGE:d8-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies to reading exactly one precisely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d8-A",
        "description": "Chose Line \\(1\\) \\((30 + 26 = 56)\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Flagged the sum because \\(56\\) is more than the \\(48\\) pupils, but the sum counts the \\(12\\) who like both twice on purpose, so the line is correct and the mistake comes later.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G6-OVERLAP:d8-B",
        "description": "Chose Line \\(3\\) \\((48 − 44 = 4)\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Flagged the \\(4\\) because it looks small, but \\(48 − 44 = 4\\) is a true subtraction and \\(44\\) pupils do like at least one sport, so \\(4\\) like neither is right.",
        "remediation": "The mistake came earlier, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d8-D",
        "description": "Chose Line \\(4\\) \\((44 + 4 = 48)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the check because it never mentions the \\(12\\) who like both, but \\(44 + 4 = 48\\) is a true sum.",
        "remediation": "The first false statement is Line \\(2\\), which takes the \\(12\\) off only once for exactly one."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "tier": "S",
    "question": "A taxi plate ends with \\(3\\) digits from \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\). Digits may repeat, but the first of the \\(3\\) digits cannot be \\(0\\). How many different plates are possible?",
    "options": [
      {
        "text": "\\(125\\) plates",
        "correct": false,
        "feedback": "Chose \\(125\\) plates. Multiplied \\(5 × 5 × 5\\), letting the first digit be \\(0\\) as well, but the first digit cannot be \\(0\\), so it has \\(4\\) choices: \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G6-CONDITION:d9-A"
      },
      {
        "text": "\\(100\\) plates",
        "correct": true,
        "feedback": "Correct. The first digit has \\(4\\) choices (\\(1\\) to \\(4\\)), and the other two digits have \\(5\\) choices each because repeats are allowed, so \\(4 × 5 × 5 = 100\\) plates."
      },
      {
        "text": "\\(48\\) plates",
        "correct": false,
        "feedback": "Chose \\(48\\) plates. Multiplied \\(4 × 4 × 3\\), taking a digit away at each place as if repeats were not allowed, but repeats are allowed, so the last two places keep all \\(5\\) digits: \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G6-REPEATRULE:d9-C"
      },
      {
        "text": "\\(80\\) plates",
        "correct": false,
        "feedback": "Chose \\(80\\) plates. Multiplied \\(4 × 4 × 5\\), taking one digit away from the second place as if it could not repeat the first, but repeats are allowed, so the second place has all \\(5\\) digits: \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G6-REPEATRULE:d9-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:d9-A",
        "description": "Chose \\(125\\) plates",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 5 × 5\\), letting the first digit be \\(0\\) as well, but the first digit cannot be \\(0\\), so it has \\(4\\) choices: \\(4 × 5 × 5 = 100\\).",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d9-C",
        "description": "Chose \\(48\\) plates",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4 × 3\\), taking a digit away at each place as if repeats were not allowed, but repeats are allowed, so the last two places keep all \\(5\\) digits: \\(4 × 5 × 5 = 100\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d9-D",
        "description": "Chose \\(80\\) plates",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4 × 5\\), taking one digit away from the second place as if it could not repeat the first, but repeats are allowed, so the second place has all \\(5\\) digits: \\(4 × 5 × 5 = 100\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "tier": "C",
    "question": "Divya, Gauri and Farah each won a different one of a cup, a medal and a ribbon. Which list gives each girl's prize? Clues: \\(1\\). Divya did not win the cup. \\(2\\). Farah did not win the medal. \\(3\\). Exactly one of Gauri and Farah won the ribbon. \\(4\\). Gauri did not win the cup.",
    "options": [
      {
        "text": "Divya medal, Gauri ribbon, Farah cup",
        "correct": true,
        "feedback": "Correct. Clue \\(3\\) means Divya did not win the ribbon and clue \\(1\\) means she did not win the cup, so Divya won the medal. Clue \\(4\\) stops Gauri taking the cup, so Gauri won the ribbon and Farah the cup."
      },
      {
        "text": "Divya ribbon, Gauri medal, Farah cup",
        "correct": false,
        "feedback": "Chose Divya ribbon, Gauri medal, Farah cup. Gave the ribbon to Divya, but clue \\(3\\) says the ribbon went to Gauri or Farah. With clue \\(1\\), Divya cannot have the cup or the ribbon, so she won the medal.",
        "misconceptionId": "G6-CLUEREV:d10-B"
      },
      {
        "text": "Divya cup, Gauri medal, Farah ribbon",
        "correct": false,
        "feedback": "Chose Divya cup, Gauri medal, Farah ribbon. Used clues \\(2\\), \\(3\\) and \\(4\\) to place the other two girls and forgot clue \\(1\\), which says Divya did not win the cup. Divya must take the medal.",
        "misconceptionId": "G6-CLUEREV:d10-C"
      },
      {
        "text": "Divya medal, Gauri cup, Farah ribbon",
        "correct": false,
        "feedback": "Chose Divya medal, Gauri cup, Farah ribbon. Placed Divya correctly and then let Farah take the ribbon, which gives Gauri the cup, but clue \\(4\\) says Gauri did not win the cup. Gauri must take the ribbon and Farah the cup.",
        "misconceptionId": "G6-CLUEREV:d10-D"
      }
    ],
    "backward": "No Stage 7 objective covers assigning from clues; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:d10-B",
        "description": "Chose Divya ribbon, Gauri medal, Farah cup",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Gave the ribbon to Divya, but clue \\(3\\) says the ribbon went to Gauri or Farah.",
        "remediation": "With clue \\(1\\), Divya cannot have the cup or the ribbon, so she won the medal."
      },
      {
        "misconceptionId": "G6-CLUEREV:d10-C",
        "description": "Chose Divya cup, Gauri medal, Farah ribbon",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used clues \\(2\\), \\(3\\) and \\(4\\) to place the other two girls and forgot clue \\(1\\), which says Divya did not win the cup.",
        "remediation": "Divya must take the medal."
      },
      {
        "misconceptionId": "G6-CLUEREV:d10-D",
        "description": "Chose Divya medal, Gauri cup, Farah ribbon",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Placed Divya correctly and then let Farah take the ribbon, which gives Gauri the cup, but clue \\(4\\) says Gauri did not win the cup.",
        "remediation": "Gauri must take the ribbon and Farah the cup."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "tier": "T",
    "question": "Five pupils, Tej, Sana, Rohan, Pooja and Anil, stand in a row for a photo, one pupil in each place. Different orders are different ways. In how many ways does at least one pupil stand between Tej and Sana?",
    "options": [
      {
        "text": "\\(96\\) ways",
        "correct": false,
        "feedback": "Chose \\(96\\) ways. Joined Tej and Sana into one block but counted the block in one order only, \\(4 × 3 × 2 × 1 = 24\\), then \\(120 − 24 = 96\\). Tej-first and Sana-first are different, so \\(24 × 2 = 48\\) and \\(120 − 48 = 72\\), so \\(72\\) ways.",
        "misconceptionId": "G6-ORDERMATTERS:d11-A"
      },
      {
        "text": "\\(48\\) ways",
        "correct": false,
        "feedback": "Chose \\(48\\) ways. Counted the orders with Tej and Sana next to each other, \\(24 × 2 = 48\\), the complement, and gave it as the answer without taking it from the \\(120\\) orders. \\(120 − 48 = 72\\), so \\(72\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d11-B"
      },
      {
        "text": "\\(36\\) ways",
        "correct": false,
        "feedback": "Chose \\(36\\) ways. Read at least one pupil between as exactly one pupil between: they take places \\(1\\) and \\(3\\), \\(2\\) and \\(4\\), or \\(3\\) and \\(5\\), \\(3 × 2 = 6\\) ways, and the other three pupils fill the rest in \\(6\\) orders, \\(6 × 6 = 36\\). Two or three pupils between also count: \\(120 − 48 = 72\\), so \\(72\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d11-C"
      },
      {
        "text": "\\(72\\) ways",
        "correct": true,
        "feedback": "Correct. All orders: \\(5 × 4 × 3 × 2 × 1 = 120\\). Tej and Sana next to each other: treat them as one block, \\(4 × 3 × 2 × 1 = 24\\) orders, times \\(2\\) orders inside the block, \\(24 × 2 = 48\\). At least one pupil between them is all minus none: \\(120 − 48 = 72\\) ways."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:d11-A",
        "description": "Chose \\(96\\) ways",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Joined Tej and Sana into one block but counted the block in one order only, \\(4 × 3 × 2 × 1 = 24\\), then \\(120 − 24 = 96\\).",
        "remediation": "Tej-first and Sana-first are different, so \\(24 × 2 = 48\\) and \\(120 − 48 = 72\\), so \\(72\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d11-B",
        "description": "Chose \\(48\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the orders with Tej and Sana next to each other, \\(24 × 2 = 48\\), the complement, and gave it as the answer without taking it from the \\(120\\) orders.",
        "remediation": "\\(120 − 48 = 72\\), so \\(72\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d11-C",
        "description": "Chose \\(36\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Read at least one pupil between as exactly one pupil between: they take places \\(1\\) and \\(3\\), \\(2\\) and \\(4\\), or \\(3\\) and \\(5\\), \\(3 × 2 = 6\\) ways, and the other three pupils fill the rest in \\(6\\) orders, \\(6 × 6 = 36\\).",
        "remediation": "Two or three pupils between also count: \\(120 − 48 = 72\\), so \\(72\\) ways."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A bag holds \\(14\\) beads, each red, blue or green. There are more red beads than blue beads and more red beads than green beads. One bead is picked at random. Which statement must be true?",
    "options": [
      {
        "text": "The probability of red is more than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose The probability of red is more than \\(\\frac{1}{2}\\). Took \"more red than each other colour\" to mean more than half the beads, but red only has to beat each colour separately. With \\(6\\) red, \\(5\\) blue and \\(3\\) green, red is \\(6\\) of \\(14\\) beads, which is less than half.",
        "misconceptionId": "G6-CASEWORK:d12-A"
      },
      {
        "text": "The probability of green is less than \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose The probability of green is less than \\(\\frac{1}{3}\\). Tested one bag only, \\(6\\) red, \\(5\\) blue and \\(3\\) green, where green is \\(\\frac{3}{14}\\), less than \\(\\frac{1}{3}\\), and treated that as always true. The bag \\(6\\) red, \\(3\\) blue and \\(5\\) green fits the clues too, and green is \\(\\frac{5}{14}\\), which is more than \\(\\frac{1}{3}\\).",
        "misconceptionId": "G6-MUSTMAY:d12-B"
      },
      {
        "text": "The probability of red is at least \\(\\frac{3}{7}\\)",
        "correct": true,
        "feedback": "Correct. Suppose red had only \\(5\\) beads: blue and green could each have at most \\(4\\), so \\(5 + 4 + 4 = 13\\), which is less than \\(14\\). So red has at least \\(6\\) beads, and \\(6\\) red, \\(5\\) blue and \\(3\\) green is possible. Hence the probability of red is at least \\(\\frac{6}{14} = \\frac{3}{7}\\)."
      },
      {
        "text": "The probability of red is more than \\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose The probability of red is more than \\(\\frac{3}{7}\\). Found that red must be at least \\(6\\) beads, which is \\(\\frac{6}{14} = \\frac{3}{7}\\), but then wrote \"more than\" for a value red can reach exactly. With \\(6\\) red, \\(5\\) blue and \\(3\\) green the probability is \\(\\frac{3}{7}\\), not more than \\(\\frac{3}{7}\\).",
        "misconceptionId": "G6-ATLEAST:d12-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d12-A",
        "description": "Chose The probability of red is more than \\(\\frac{1}{2}\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took \"more red than each other colour\" to mean more than half the beads, but red only has to beat each colour separately.",
        "remediation": "With \\(6\\) red, \\(5\\) blue and \\(3\\) green, red is \\(6\\) of \\(14\\) beads, which is less than half."
      },
      {
        "misconceptionId": "G6-MUSTMAY:d12-B",
        "description": "Chose The probability of green is less than \\(\\frac{1}{3}\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Tested one bag only, \\(6\\) red, \\(5\\) blue and \\(3\\) green, where green is \\(\\frac{3}{14}\\), less than \\(\\frac{1}{3}\\), and treated that as always true.",
        "remediation": "The bag \\(6\\) red, \\(3\\) blue and \\(5\\) green fits the clues too, and green is \\(\\frac{5}{14}\\), which is more than \\(\\frac{1}{3}\\)."
      },
      {
        "misconceptionId": "G6-ATLEAST:d12-D",
        "description": "Chose The probability of red is more than \\(\\frac{3}{7}\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Found that red must be at least \\(6\\) beads, which is \\(\\frac{6}{14} = \\frac{3}{7}\\), but then wrote \"more than\" for a value red can reach exactly.",
        "remediation": "With \\(6\\) red, \\(5\\) blue and \\(3\\) green the probability is \\(\\frac{3}{7}\\), not more than \\(\\frac{3}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "tier": "T",
    "question": "A coach lists every pair of two different players from A, B, C, D and E, where AB and BA are the same pair. Her list may repeat a pair or miss one. How many different pairs are missing from it? List: AB, AD, BC, BE, CB, CE, DA, DC",
    "options": [
      {
        "text": "\\(2\\) pairs",
        "correct": false,
        "feedback": "Chose \\(2\\) pairs. Subtracted the \\(8\\) entries from the \\(10\\) pairs, \\(10 − 8 = 2\\), which treats every entry as a different pair. CB repeats BC and DA repeats AD, so only \\(6\\) different pairs are listed and \\(10 − 6 = 4\\) are missing.",
        "misconceptionId": "G6-PAIRS:d13-A"
      },
      {
        "text": "\\(5\\) pairs",
        "correct": false,
        "feedback": "Chose \\(5\\) pairs. Crossed out every entry written backwards (CB, DA and DC), leaving \\(5\\) pairs and \\(10 − 5 = 5\\) missing. DC is the only entry for the pair C and D, so crossing it out loses a pair; only CB and DA are repeats, leaving \\(6\\) pairs and \\(4\\) missing.",
        "misconceptionId": "G6-CLUEREV:d13-B"
      },
      {
        "text": "\\(4\\) pairs",
        "correct": true,
        "feedback": "Correct. Five players make \\(4 + 3 + 2 + 1 = 10\\) pairs. CB repeats BC and DA repeats AD, so \\(8 − 2 = 6\\) different pairs are listed, and \\(10 − 6 = 4\\) pairs are missing: AC, AE, BD and DE."
      },
      {
        "text": "\\(6\\) pairs",
        "correct": false,
        "feedback": "Chose \\(6\\) pairs. Counted the different pairs in the list, AB, AD, BC, BE, CE and CD, instead of the pairs missing. The coach needs \\(10\\) pairs, so \\(10 − 6 = 4\\) are missing.",
        "misconceptionId": "G6-COUNT:d13-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:d13-A",
        "description": "Chose \\(2\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Subtracted the \\(8\\) entries from the \\(10\\) pairs, \\(10 − 8 = 2\\), which treats every entry as a different pair.",
        "remediation": "CB repeats BC and DA repeats AD, so only \\(6\\) different pairs are listed and \\(10 − 6 = 4\\) are missing."
      },
      {
        "misconceptionId": "G6-CLUEREV:d13-B",
        "description": "Chose \\(5\\) pairs",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Crossed out every entry written backwards (CB, DA and DC), leaving \\(5\\) pairs and \\(10 − 5 = 5\\) missing.",
        "remediation": "DC is the only entry for the pair C and D, so crossing it out loses a pair; only CB and DA are repeats, leaving \\(6\\) pairs and \\(4\\) missing."
      },
      {
        "misconceptionId": "G6-COUNT:d13-D",
        "description": "Chose \\(6\\) pairs",
        "rootCause": "Counting Off-By-One — Counted the different pairs in the list, AB, AD, BC, BE, CE and CD, instead of the pairs missing.",
        "remediation": "The coach needs \\(10\\) pairs, so \\(10 − 6 = 4\\) are missing."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "tier": "C",
    "question": "A league has \\(50\\) players. \\(34\\) play football in all and \\(29\\) play hockey in all. At least \\(6\\) play neither. Each player plays football, hockey, both or neither. What is the least possible number of players who play both?",
    "options": [
      {
        "text": "\\(19\\) players",
        "correct": true,
        "feedback": "Correct. At least \\(6\\) are in neither, so at most \\(50 − 6 = 44\\) are in a game. The groups hold \\(34 + 29 = 63\\) places, so at least \\(63 − 44 = 19\\) players play both, and \\(19\\) happens when exactly \\(6\\) play neither."
      },
      {
        "text": "\\(7\\) players",
        "correct": false,
        "feedback": "Chose \\(7\\) players. Treated the \\(6\\) who play neither as extra players, \\(50 + 6 = 56\\), and took \\(63 − 56 = 7\\), but those \\(6\\) play nothing, so they take room away from the games: \\(50 − 6 = 44\\), and \\(63 − 44 = 19\\).",
        "misconceptionId": "G6-OVERLAP:d14-B"
      },
      {
        "text": "\\(13\\) players",
        "correct": false,
        "feedback": "Chose \\(13\\) players. Took \\(34 + 29 − 50 = 13\\) with all \\(50\\) players, leaving out the \\(6\\) who play neither, but at least \\(6\\) are in neither, so at most \\(50 − 6 = 44\\) players are in a game.",
        "misconceptionId": "G6-OVERLAP:d14-C"
      },
      {
        "text": "\\(0\\) players",
        "correct": false,
        "feedback": "Chose \\(0\\) players. Set the overlap to \\(0\\), as if the two groups can avoid each other, but \\(34 + 29 = 63\\) is more than the \\(50\\) players, so some play both.",
        "misconceptionId": "G6-BOUNDS:d14-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies to reading at least precisely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d14-B",
        "description": "Chose \\(7\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Treated the \\(6\\) who play neither as extra players, \\(50 + 6 = 56\\), and took \\(63 − 56 = 7\\), but those \\(6\\) play nothing, so they take room away from the games: \\(50 − 6 = 44\\), and \\(63 − 44 = 19\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G6-OVERLAP:d14-C",
        "description": "Chose \\(13\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(34 + 29 − 50 = 13\\) with all \\(50\\) players, leaving out the \\(6\\) who play neither, but at least \\(6\\) are in neither, so at most \\(50 − 6 = 44\\) players are in a game.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G6-BOUNDS:d14-D",
        "description": "Chose \\(0\\) players",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Set the overlap to \\(0\\), as if the two groups can avoid each other, but \\(34 + 29 = 63\\) is more than the \\(50\\) players, so some play both.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "tier": "C",
    "question": "A festival meal has one of \\(2\\) drinks, one of \\(3\\) mains and one sweet, which is either one of \\(4\\) laddus or one of \\(2\\) halwas. How many different meals are possible?",
    "options": [
      {
        "text": "\\(48\\) meals",
        "correct": false,
        "feedback": "Chose \\(48\\) meals. Multiplied the laddus and the halwas as two separate stages, \\(2 × 3 × 4 × 2 = 48\\), but a meal has only one sweet, a laddu or a halwa, so the sweet is one stage with \\(4 + 2 = 6\\) choices.",
        "misconceptionId": "G6-INCOMPLETE:d15-A"
      },
      {
        "text": "\\(24\\) meals",
        "correct": false,
        "feedback": "Chose \\(24\\) meals. Counted only the laddus for the sweet stage, \\(2 × 3 × 4 = 24\\), and left out the \\(2\\) halwas, so the sweet has \\(4 + 2 = 6\\) choices and \\(2 × 3 × 6 = 36\\).",
        "misconceptionId": "G6-COUNT:d15-B"
      },
      {
        "text": "\\(11\\) meals",
        "correct": false,
        "feedback": "Chose \\(11\\) meals. Added every count, \\(2 + 3 + 4 + 2 = 11\\), but the stages multiply: \\(2 × 3 × 6 = 36\\).",
        "misconceptionId": "G6-PRODRULE:d15-C"
      },
      {
        "text": "\\(36\\) meals",
        "correct": true,
        "feedback": "Correct. A meal has three stages: \\(2\\) drinks, \\(3\\) mains, and a sweet with \\(4 + 2 = 6\\) choices, since it is a laddu or a halwa. So \\(2 × 3 × 6 = 36\\) meals."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d15-A",
        "description": "Chose \\(48\\) meals",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the laddus and the halwas as two separate stages, \\(2 × 3 × 4 × 2 = 48\\), but a meal has only one sweet, a laddu or a halwa, so the sweet is one stage with \\(4 + 2 = 6\\) choices.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:d15-B",
        "description": "Chose \\(24\\) meals",
        "rootCause": "Counting Off-By-One — Counted only the laddus for the sweet stage, \\(2 × 3 × 4 = 24\\), and left out the \\(2\\) halwas, so the sweet has \\(4 + 2 = 6\\) choices and \\(2 × 3 × 6 = 36\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-PRODRULE:d15-C",
        "description": "Chose \\(11\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added every count, \\(2 + 3 + 4 + 2 = 11\\), but the stages multiply: \\(2 × 3 × 6 = 36\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "tier": "H",
    "question": "A box held some cards. Kavin took half of them and put back \\(3\\). Lalit then took a third of the cards now in the box and put back \\(2\\). Mohan then took half of the cards now in the box, leaving \\(9\\). How many cards did Lalit take out before putting any back?",
    "options": [
      {
        "text": "\\(14\\) cards",
        "correct": false,
        "feedback": "Chose \\(14\\) cards. Took a third of the \\(42\\) cards the box held at the start, \\(42 ÷ 3 = 14\\), instead of a third of the cards in the box when Lalit's turn came. Lalit's turn came after Kavin's.",
        "misconceptionId": "G6-WORKBACK:d16-A"
      },
      {
        "text": "\\(8\\) cards",
        "correct": true,
        "feedback": "Correct. Mohan left \\(9\\), so the box held \\(9 × 2 = 18\\) before him. Lalit left \\(18\\) after putting \\(2\\) back, so \\(18 − 2 = 16\\) remained, which is two thirds of the box. Before Lalit the box held \\(16 × 3 ÷ 2 = 24\\), and a third of that is \\(24 ÷ 3 = 8\\), so \\(8\\) cards."
      },
      {
        "text": "\\(24\\) cards",
        "correct": false,
        "feedback": "Chose \\(24\\) cards. Worked back only as far as the cards in the box before Lalit's turn and stopped. Lalit took a third of those \\(24\\) cards out of the box.",
        "misconceptionId": "G6-WORKBACK:d16-C"
      },
      {
        "text": "\\(6\\) cards",
        "correct": false,
        "feedback": "Chose \\(6\\) cards. Took a third of the \\(18\\) cards in the box after Lalit's turn, \\(18 ÷ 3 = 6\\), instead of a third of the cards he started with. Lalit took his third before he put \\(2\\) back.",
        "misconceptionId": "G6-WRONGOP:d16-D"
      }
    ],
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d16-A",
        "description": "Chose \\(14\\) cards",
        "rootCause": "Inverse Operation Not Used When Working Back — Took a third of the \\(42\\) cards the box held at the start, \\(42 ÷ 3 = 14\\), instead of a third of the cards in the box when Lalit's turn came.",
        "remediation": "Lalit's turn came after Kavin's."
      },
      {
        "misconceptionId": "G6-WORKBACK:d16-C",
        "description": "Chose \\(24\\) cards",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked back only as far as the cards in the box before Lalit's turn and stopped.",
        "remediation": "Lalit took a third of those \\(24\\) cards out of the box."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-D",
        "description": "Chose \\(6\\) cards",
        "rootCause": "Wrong Operation Substituted — Took a third of the \\(18\\) cards in the box after Lalit's turn, \\(18 ÷ 3 = 6\\), instead of a third of the cards he started with.",
        "remediation": "Lalit took his third before he put \\(2\\) back."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "tier": "H",
    "question": "Two identical counters are placed on two different squares of a \\(3\\) by \\(3\\) board. Two squares touch if they share a side or a corner. In how many ways can the counters be placed so that they do not touch? Swapping the two counters gives the same placement.",
    "options": [
      {
        "text": "\\(16\\) ways",
        "correct": true,
        "feedback": "Correct. Split by the first counter's square. A corner square (\\(4\\) of them) touches \\(3\\) squares, leaving \\(8 − 3 = 5\\), so \\(4 × 5 = 20\\). An edge square (\\(4\\) of them) touches \\(5\\), leaving \\(3\\), so \\(4 × 3 = 12\\). The centre touches all \\(8\\), leaving \\(0\\). That is \\(20 + 12 + 0 = 32\\) with the order counted, and \\(32 ÷ 2 = 16\\) ways."
      },
      {
        "text": "\\(32\\) ways",
        "correct": false,
        "feedback": "Chose \\(32\\) ways. Counted the first counter's square and then the second's, \\(20 + 12 + 0 = 32\\), but each placement is counted twice, once for each counter that could be placed first. \\(32 ÷ 2 = 16\\), so \\(16\\) ways.",
        "misconceptionId": "G6-ORDERMATTERS:d17-B"
      },
      {
        "text": "\\(24\\) ways",
        "correct": false,
        "feedback": "Chose \\(24\\) ways. Counted squares as touching only when they share a side, so \\(36 − 12 = 24\\), and corner touching was ignored. Squares that share a corner touch too: \\(12 + 8 = 20\\) touching placements, and \\(36 − 20 = 16\\), so \\(16\\) ways.",
        "misconceptionId": "G6-CONDITION:d17-C"
      },
      {
        "text": "\\(20\\) ways",
        "correct": false,
        "feedback": "Chose \\(20\\) ways. Counted the placements that do touch, \\(12\\) side pairs and \\(8\\) corner pairs, \\(12 + 8 = 20\\), and gave them as the answer. They are the complement of the \\(36\\) placements in all: \\(36 − 20 = 16\\), so \\(16\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d17-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:d17-B",
        "description": "Chose \\(32\\) ways",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the first counter's square and then the second's, \\(20 + 12 + 0 = 32\\), but each placement is counted twice, once for each counter that could be placed first.",
        "remediation": "\\(32 ÷ 2 = 16\\), so \\(16\\) ways."
      },
      {
        "misconceptionId": "G6-CONDITION:d17-C",
        "description": "Chose \\(24\\) ways",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted squares as touching only when they share a side, so \\(36 − 12 = 24\\), and corner touching was ignored.",
        "remediation": "Squares that share a corner touch too: \\(12 + 8 = 20\\) touching placements, and \\(36 − 20 = 16\\), so \\(16\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d17-D",
        "description": "Chose \\(20\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the placements that do touch, \\(12\\) side pairs and \\(8\\) corner pairs, \\(12 + 8 = 20\\), and gave them as the answer.",
        "remediation": "They are the complement of the \\(36\\) placements in all: \\(36 − 20 = 16\\), so \\(16\\) ways."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A box holds one tile for every code of one letter then one digit, each code once. One tile is picked at random. What is the probability that its code has a consonant, the digit \\(3\\), or both? Clues: \\(1\\). The digits are \\(1\\), \\(2\\) and \\(3\\) only. \\(2\\). There are \\(15\\) tiles in all. \\(3\\). The letters run from A in alphabet order, none missed.",
    "options": [
      {
        "text": "\\(\\frac{13}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{15}\\). Took away only \\(1\\) tile for the overlap, \\(14 − 1 = 13\\), but three tiles, B3, C3 and D3, have both a consonant and the digit \\(3\\). Taking away \\(3\\) gives \\(14 − 3 = 11\\) tiles, so \\(\\frac{11}{15}\\).",
        "misconceptionId": "G6-OVERLAP:d18-A"
      },
      {
        "text": "\\(\\frac{4}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{15}\\). Counted the tiles with neither a consonant nor digit \\(3\\), the vowels A and E with digits \\(1\\) and \\(2\\), \\(2 × 2 = 4\\), as the favourable tiles. Those are the tiles that do not count, so \\(15 − 4 = 11\\) tiles and \\(\\frac{11}{15}\\).",
        "misconceptionId": "G6-OVERLAP:d18-B"
      },
      {
        "text": "\\(\\frac{11}{15}\\)",
        "correct": true,
        "feedback": "Correct. Letters: \\(15 ÷ 3 = 5\\), so A to E, with vowels A and E and consonants B, C and D. Tiles with neither a consonant nor digit \\(3\\), so \\(2\\) vowels with \\(2\\) digits, \\(2 × 2 = 4\\). So tiles with at least one: \\(15 − 4 = 11\\). The probability is \\(\\frac{11}{15}\\), in lowest terms."
      },
      {
        "text": "\\(\\frac{14}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{15}\\). Added the \\(9\\) tiles with a consonant and the \\(5\\) tiles with digit \\(3\\), \\(9 + 5 = 14\\), which counts B3, C3 and D3 twice. Count each once: \\(14 − 3 = 11\\) tiles, so \\(\\frac{11}{15}\\).",
        "misconceptionId": "G6-PRODRULE:d18-D"
      }
    ],
    "backward": "Chapter 12 of this grade found a probability by counting outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d18-A",
        "description": "Chose \\(\\frac{13}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only \\(1\\) tile for the overlap, \\(14 − 1 = 13\\), but three tiles, B3, C3 and D3, have both a consonant and the digit \\(3\\).",
        "remediation": "Taking away \\(3\\) gives \\(14 − 3 = 11\\) tiles, so \\(\\frac{11}{15}\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d18-B",
        "description": "Chose \\(\\frac{4}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted the tiles with neither a consonant nor digit \\(3\\), the vowels A and E with digits \\(1\\) and \\(2\\), \\(2 × 2 = 4\\), as the favourable tiles.",
        "remediation": "Those are the tiles that do not count, so \\(15 − 4 = 11\\) tiles and \\(\\frac{11}{15}\\)."
      },
      {
        "misconceptionId": "G6-PRODRULE:d18-D",
        "description": "Chose \\(\\frac{14}{15}\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(9\\) tiles with a consonant and the \\(5\\) tiles with digit \\(3\\), \\(9 + 5 = 14\\), which counts B3, C3 and D3 twice.",
        "remediation": "Count each once: \\(14 − 3 = 11\\) tiles, so \\(\\frac{11}{15}\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "tier": "H",
    "question": "Kabir lays \\(3\\) different digit cards from \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) in a row. He counts the arrangements whose first card is smaller than the last card. Which statement gives his count with a correct reason?",
    "options": [
      {
        "text": "\\(48\\) arrangements, because the first card can be \\(1\\), \\(2\\), \\(3\\) or \\(4\\) and the last card then has \\(4\\) larger choices, so \\(4 × 4 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(48\\) arrangements, because the first card can be \\(1\\), \\(2\\), \\(3\\) or \\(4\\) and the last card then has \\(4\\) larger choices, so \\(4 × 4 × 3\\). Gave the last card \\(4\\) larger choices for every first card, \\(4 × 4 × 3 = 48\\), but a first card of \\(4\\) leaves only one larger card, so the pairs are \\(4 + 3 + 2 + 1 = 10\\) and \\(10 × 3 = 30\\).",
        "misconceptionId": "G6-COMPARE:d19-A"
      },
      {
        "text": "\\(20\\) arrangements, because a first card is smaller than, equal to or larger than the last card, so a third of the arrangements qualify",
        "correct": false,
        "feedback": "Chose \\(20\\) arrangements, because a first card is smaller than, equal to or larger than the last card, so a third of the arrangements qualify. Divided the \\(60\\) arrangements by \\(3\\), \\(60 ÷ 3 = 20\\), as if equal end cards were a third kind, but the cards are different, so there are only two kinds, equally many: \\(60 ÷ 2 = 30\\).",
        "misconceptionId": "G6-REPEATRULE:d19-B"
      },
      {
        "text": "\\(10\\) arrangements, because only the end cards matter and \\(5 × 4 ÷ 2 = 10\\) pairs of them can be smaller first",
        "correct": false,
        "feedback": "Chose \\(10\\) arrangements, because only the end cards matter and \\(5 × 4 ÷ 2 = 10\\) pairs of them can be smaller first. Counted the pairs of end cards, \\(5 × 4 ÷ 2 = 10\\), and left out the middle card, but each pair of end cards leaves \\(3\\) middle cards, so \\(10 × 3 = 30\\).",
        "misconceptionId": "G6-COUNT:d19-C"
      },
      {
        "text": "\\(30\\) arrangements, because swapping the first and last cards pairs each arrangement that has a smaller first card with one that has a larger first card, so the two kinds are equally many",
        "correct": true,
        "feedback": "Correct. There are \\(5 × 4 × 3 = 60\\) arrangements, and the first and last cards are never equal. Swapping them turns each arrangement with a smaller first card into one with a larger first card, and back, so the two kinds are equal in number: \\(60 ÷ 2 = 30\\) arrangements."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d19-A",
        "description": "Chose \\(48\\) arrangements, because the first card can be \\(1\\), \\(2\\), \\(3\\) or \\(4\\) and the last card then has \\(4\\) larger choices, so \\(4 × 4 × 3\\)",
        "rootCause": "Values Not Actually Compared — Gave the last card \\(4\\) larger choices for every first card, \\(4 × 4 × 3 = 48\\), but a first card of \\(4\\) leaves only one larger card, so the pairs are \\(4 + 3 + 2 + 1 = 10\\) and \\(10 × 3 = 30\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d19-B",
        "description": "Chose \\(20\\) arrangements, because a first card is smaller than, equal to or larger than the last card, so a third of the arrangements qualify",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Divided the \\(60\\) arrangements by \\(3\\), \\(60 ÷ 3 = 20\\), as if equal end cards were a third kind, but the cards are different, so there are only two kinds, equally many: \\(60 ÷ 2 = 30\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-COUNT:d19-C",
        "description": "Chose \\(10\\) arrangements, because only the end cards matter and \\(5 × 4 ÷ 2 = 10\\) pairs of them can be smaller first",
        "rootCause": "Counting Off-By-One — Counted the pairs of end cards, \\(5 × 4 ÷ 2 = 10\\), and left out the middle card, but each pair of end cards leaves \\(3\\) middle cards, so \\(10 × 3 = 30\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "tier": "H",
    "question": "A music class has pupils who learn the flute, the tabla or both. Which statement must be true? Clues: \\(1\\). There are \\(30\\) pupils in the class. \\(2\\). Every pupil learns at least one of the two instruments. \\(3\\). At most \\(12\\) pupils do not learn the flute. \\(4\\). At least \\(16\\) pupils learn the tabla.",
    "options": [
      {
        "text": "At most \\(18\\) pupils learn only one instrument",
        "correct": false,
        "feedback": "Chose At most \\(18\\) pupils learn only one instrument. Used only clue \\(3\\), \\(30 − 12 = 18\\) pupils learn the flute, and gave that number as the most who learn one instrument. Pupils who learn only the tabla also learn one instrument, so more than \\(18\\) is possible.",
        "misconceptionId": "G6-CLUEREV:d20-A"
      },
      {
        "text": "At most \\(26\\) pupils learn only one instrument",
        "correct": true,
        "feedback": "Correct. At most \\(12\\) do not learn the flute, so at least \\(30 − 12 = 18\\) learn the flute. Then \\(18 + 16 = 34\\) counts the pupils who learn both twice, so at least \\(34 − 30 = 4\\) learn both. Only one instrument is learnt by \\(30 − 4 = 26\\) at most."
      },
      {
        "text": "At least \\(26\\) pupils learn only one instrument",
        "correct": false,
        "feedback": "Chose At least \\(26\\) pupils learn only one instrument. Found the \\(26\\) correctly but flipped the direction. A larger overlap leaves fewer pupils learning one instrument, so the number is at most \\(26\\).",
        "misconceptionId": "G6-ATLEAST:d20-C"
      },
      {
        "text": "Exactly \\(26\\) pupils learn only one instrument",
        "correct": false,
        "feedback": "Chose Exactly \\(26\\) pupils learn only one instrument. Read \"at most\" and \"at least\" in the clues as \"exactly\", fixing the overlap at \\(4\\). A larger overlap leaves fewer pupils learning one instrument, so exactly \\(26\\) need not hold.",
        "misconceptionId": "G6-OVERLAP:d20-D"
      }
    ],
    "backward": "No Stage 7 objective covers at least and at most; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:d20-A",
        "description": "Chose At most \\(18\\) pupils learn only one instrument",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only clue \\(3\\), \\(30 − 12 = 18\\) pupils learn the flute, and gave that number as the most who learn one instrument.",
        "remediation": "Pupils who learn only the tabla also learn one instrument, so more than \\(18\\) is possible."
      },
      {
        "misconceptionId": "G6-ATLEAST:d20-C",
        "description": "Chose At least \\(26\\) pupils learn only one instrument",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Found the \\(26\\) correctly but flipped the direction.",
        "remediation": "A larger overlap leaves fewer pupils learning one instrument, so the number is at most \\(26\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-D",
        "description": "Chose Exactly \\(26\\) pupils learn only one instrument",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read \"at most\" and \"at least\" in the clues as \"exactly\", fixing the overlap at \\(4\\).",
        "remediation": "A larger overlap leaves fewer pupils learning one instrument, so exactly \\(26\\) need not hold."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A raffle ticket carries a number made of \\(3\\) different digits from \\(1\\) to \\(6\\), left to right. The number starts with a prime digit and ends with an even digit. How many ticket numbers can be printed?",
    "options": [
      {
        "text": "\\(36\\) tickets",
        "correct": false,
        "feedback": "Chose \\(36\\) tickets. Multiplied \\(3 × 3 × 4\\), giving the last digit the \\(3\\) even digits \\(2\\), \\(4\\), \\(6\\) whichever first digit is used, but if the first digit is \\(2\\) only \\(4\\) and \\(6\\) are left, so the cases differ: \\(24 + 8 = 32\\).",
        "misconceptionId": "G6-CASEWORK:r1-A"
      },
      {
        "text": "\\(8\\) tickets",
        "correct": false,
        "feedback": "Chose \\(8\\) tickets. Counted the pairs of first and last digits, \\(2 + 6 = 8\\), and left out the middle digit, which has \\(4\\) choices: \\(8 × 4 = 32\\).",
        "misconceptionId": "G6-COUNT:r1-B"
      },
      {
        "text": "\\(32\\) tickets",
        "correct": true,
        "feedback": "Correct. Split by the first digit, because the digit \\(2\\) is both prime and even. First digit \\(2\\): the last digit is \\(4\\) or \\(6\\), which is \\(2\\) choices, and the middle digit has \\(4\\), so \\(2 × 4 = 8\\). First digit \\(3\\) or \\(5\\): that is \\(2\\) first digits, the last digit is \\(2\\), \\(4\\) or \\(6\\), which is \\(3\\) choices, and the middle digit has \\(4\\), so \\(2 × 3 × 4 = 24\\). Then \\(8 + 24 = 32\\) tickets."
      },
      {
        "text": "\\(24\\) tickets",
        "correct": false,
        "feedback": "Chose \\(24\\) tickets. Worked out only the first digits \\(3\\) and \\(5\\), \\(2 × 3 × 4 = 24\\), and left out the first digit \\(2\\), which gives \\(2 × 4 = 8\\) more tickets: \\(24 + 8 = 32\\).",
        "misconceptionId": "G6-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a last digit whose choices depend on the first digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:r1-A",
        "description": "Chose \\(36\\) tickets",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(3 × 3 × 4\\), giving the last digit the \\(3\\) even digits \\(2\\), \\(4\\), \\(6\\) whichever first digit is used, but if the first digit is \\(2\\) only \\(4\\) and \\(6\\) are left, so the cases differ: \\(24 + 8 = 32\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-COUNT:r1-B",
        "description": "Chose \\(8\\) tickets",
        "rootCause": "Counting Off-By-One — Counted the pairs of first and last digits, \\(2 + 6 = 8\\), and left out the middle digit, which has \\(4\\) choices: \\(8 × 4 = 32\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-D",
        "description": "Chose \\(24\\) tickets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out only the first digits \\(3\\) and \\(5\\), \\(2 × 3 × 4 = 24\\), and left out the first digit \\(2\\), which gives \\(2 × 4 = 8\\) more tickets: \\(24 + 8 = 32\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Of \\(44\\) children at a fair, \\(25\\) ride the wheel, \\(20\\) ride the swing and \\(8\\) ride both. Lines \\(1\\) to \\(4\\) work out how many ride exactly one of the two and how many ride neither. Which line contains the first mistake? Line \\(1\\): \\(25 − 8 = 17\\), so \\(17\\) ride only the wheel. Line \\(2\\): \\(20 − 8 = 12\\), so \\(12\\) ride only the swing. Line \\(3\\): \\(17 + 12 + 8 = 37\\), so \\(37\\) ride exactly one. Line \\(4\\): \\(44 − 37 = 7\\), so \\(7\\) ride neither.",
    "options": [
      {
        "text": "Line \\(1\\) \\((25 − 8 = 17)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((25 − 8 = 17)\\). Doubted taking the \\(8\\) off the \\(25\\) wheel riders, but the \\(8\\) who ride both also ride the swing, so \\(25 − 8 = 17\\) is the number who ride only the wheel. The line is right.",
        "misconceptionId": "G6-LINEJUDGE:r2-A"
      },
      {
        "text": "Line \\(2\\) \\((20 − 8 = 12)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((20 − 8 = 12)\\). Thought the \\(8\\) had been used in Line \\(1\\) and could not come off again, but each ride loses the \\(8\\) once to find its only part, so \\(20 − 8 = 12\\) ride only the swing. The line is right.",
        "misconceptionId": "G6-WORKBACK:r2-B"
      },
      {
        "text": "Line \\(4\\) \\((44 − 37 = 7)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((44 − 37 = 7)\\). Took \\(7\\) to be wrong because it is smaller than the \\(8\\) who ride both, but a subtraction is judged by its own numbers, and \\(44 − 37 = 7\\) is true. The first false statement is Line \\(3\\), which gives \\(37\\) for exactly one.",
        "misconceptionId": "G6-CASEWORK:r2-C"
      },
      {
        "text": "Line \\(3\\) \\((17 + 12 + 8 = 37)\\)",
        "correct": true,
        "feedback": "Correct. \\(17 + 12 + 8 = 37\\) adds the \\(8\\) who ride both back in, so it counts everyone who rides at least one. Exactly one is \\(17 + 12 = 29\\), so Line \\(3\\) is the first false line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a worked double count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r2-A",
        "description": "Chose Line \\(1\\) \\((25 − 8 = 17)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted taking the \\(8\\) off the \\(25\\) wheel riders, but the \\(8\\) who ride both also ride the swing, so \\(25 − 8 = 17\\) is the number who ride only the wheel.",
        "remediation": "The line is right."
      },
      {
        "misconceptionId": "G6-WORKBACK:r2-B",
        "description": "Chose Line \\(2\\) \\((20 − 8 = 12)\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Thought the \\(8\\) had been used in Line \\(1\\) and could not come off again, but each ride loses the \\(8\\) once to find its only part, so \\(20 − 8 = 12\\) ride only the swing.",
        "remediation": "The line is right."
      },
      {
        "misconceptionId": "G6-CASEWORK:r2-C",
        "description": "Chose Line \\(4\\) \\((44 − 37 = 7)\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took \\(7\\) to be wrong because it is smaller than the \\(8\\) who ride both, but a subtraction is judged by its own numbers, and \\(44 − 37 = 7\\) is true.",
        "remediation": "The first false statement is Line \\(3\\), which gives \\(37\\) for exactly one."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Two boys, Vikram and Varun, and three girls, Lakshmi, Zoya and Nisha, stand in a row, one pupil in each of five places. Different orders are different ways. In how many ways is at least one of the two end places taken by a boy?",
    "options": [
      {
        "text": "\\(84\\) ways",
        "correct": true,
        "feedback": "Correct. All orders: \\(5 × 4 × 3 × 2 × 1 = 120\\). No boy at an end: the left end has \\(3\\) girls, the right end \\(2\\), and the other three places \\(3 × 2 × 1 = 6\\) orders, so \\(3 × 2 × 6 = 36\\). All minus none: \\(120 − 36 = 84\\) ways."
      },
      {
        "text": "\\(66\\) ways",
        "correct": false,
        "feedback": "Chose \\(66\\) ways. Counted girls at both ends as \\(3 × 3 × 6 = 54\\), letting the same girl take both end places, then \\(120 − 54 = 66\\). The second end has only \\(2\\) girls left: \\(3 × 2 × 6 = 36\\), and \\(120 − 36 = 84\\), so \\(84\\) ways.",
        "misconceptionId": "G6-OVERLAP:r3-B"
      },
      {
        "text": "\\(36\\) ways",
        "correct": false,
        "feedback": "Chose \\(36\\) ways. Counted the orders with girls in both end places, \\(3 × 2 × 6 = 36\\), the complement, and gave it as the answer without taking it from the \\(120\\) orders. \\(120 − 36 = 84\\), so \\(84\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:r3-C"
      },
      {
        "text": "\\(96\\) ways",
        "correct": false,
        "feedback": "Chose \\(96\\) ways. Added the orders with a boy at the left end, \\(2 × 24 = 48\\), and with a boy at the right end, \\(2 × 24 = 48\\), so \\(48 + 48 = 96\\). The \\(12\\) orders with a boy at both ends were counted twice: \\(96 − 12 = 84\\), so \\(84\\) ways.",
        "misconceptionId": "G6-ORDERMATTERS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one as all minus none, with a trap in the none case.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r3-B",
        "description": "Chose \\(66\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted girls at both ends as \\(3 × 3 × 6 = 54\\), letting the same girl take both end places, then \\(120 − 54 = 66\\).",
        "remediation": "The second end has only \\(2\\) girls left: \\(3 × 2 × 6 = 36\\), and \\(120 − 36 = 84\\), so \\(84\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r3-C",
        "description": "Chose \\(36\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the orders with girls in both end places, \\(3 × 2 × 6 = 36\\), the complement, and gave it as the answer without taking it from the \\(120\\) orders.",
        "remediation": "\\(120 − 36 = 84\\), so \\(84\\) ways."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:r3-D",
        "description": "Chose \\(96\\) ways",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the orders with a boy at the left end, \\(2 × 24 = 48\\), and with a boy at the right end, \\(2 × 24 = 48\\), so \\(48 + 48 = 96\\).",
        "remediation": "The \\(12\\) orders with a boy at both ends were counted twice: \\(96 − 12 = 84\\), so \\(84\\) ways."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "Four teams A, B, C and D each host every other team once. A pair is a home team then an away team, so AB and BA are different pairs. The log may repeat a pair. How many different pairs are missing from it? List: AC, BC, CA, DA, DC, DC",
    "options": [
      {
        "text": "\\(6\\) pairs",
        "correct": false,
        "feedback": "Chose \\(6\\) pairs. Subtracted the \\(6\\) entries from the \\(12\\) pairs, \\(12 − 6 = 6\\), which treats every entry as a different pair. DC is written twice, so only \\(5\\) different pairs are logged and \\(12 − 5 = 7\\) are missing.",
        "misconceptionId": "G6-PAIRS:r4-A"
      },
      {
        "text": "\\(7\\) pairs",
        "correct": true,
        "feedback": "Correct. Each of \\(4\\) teams hosts \\(3\\) others, so \\(4 × 3 = 12\\) pairs are needed. DC is written twice, so \\(6 − 1 = 5\\) different pairs are logged, and \\(12 − 5 = 7\\) pairs are missing."
      },
      {
        "text": "\\(11\\) pairs",
        "correct": false,
        "feedback": "Chose \\(11\\) pairs. Found the total as \\(4 × 4 = 16\\), which lets a team host itself, so \\(16 − 5 = 11\\). A team does not host itself, so each team hosts \\(3\\) others, \\(4 × 3 = 12\\) pairs, and \\(12 − 5 = 7\\) are missing.",
        "misconceptionId": "G6-PROBTOTAL:r4-C"
      },
      {
        "text": "\\(8\\) pairs",
        "correct": false,
        "feedback": "Chose \\(8\\) pairs. Crossed out CA as a repeat of AC, as if home and away did not matter, and crossed out the second DC, leaving \\(4\\) pairs and \\(12 − 4 = 8\\) missing. CA is a different pair from AC, so only the second DC is a repeat, and \\(12 − 5 = 7\\) are missing.",
        "misconceptionId": "G6-REPEATRULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the pairs missing from a written list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:r4-A",
        "description": "Chose \\(6\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Subtracted the \\(6\\) entries from the \\(12\\) pairs, \\(12 − 6 = 6\\), which treats every entry as a different pair.",
        "remediation": "DC is written twice, so only \\(5\\) different pairs are logged and \\(12 − 5 = 7\\) are missing."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r4-C",
        "description": "Chose \\(11\\) pairs",
        "rootCause": "Probability Not Put Over All the Outcomes — Found the total as \\(4 × 4 = 16\\), which lets a team host itself, so \\(16 − 5 = 11\\).",
        "remediation": "A team does not host itself, so each team hosts \\(3\\) others, \\(4 × 3 = 12\\) pairs, and \\(12 − 5 = 7\\) are missing."
      },
      {
        "misconceptionId": "G6-REPEATRULE:r4-D",
        "description": "Chose \\(8\\) pairs",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Crossed out CA as a repeat of AC, as if home and away did not matter, and crossed out the second DC, leaving \\(4\\) pairs and \\(12 − 4 = 8\\) missing.",
        "remediation": "CA is a different pair from AC, so only the second DC is a repeat, and \\(12 − 5 = 7\\) are missing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A fair has \\(24\\) stalls, and a stall may sell tea, snacks, both or neither. A guide picks one stall that sells exactly one of the two, and an inspector picks one that sells neither. How many different (guide, inspector) picks could there be at most, whichever overlap is true? Table: Tea — sells \\(16\\), not \\(8\\); Snacks — sells \\(10\\), not \\(14\\)",
    "options": [
      {
        "text": "\\(56\\) picks",
        "correct": false,
        "feedback": "Chose \\(56\\) picks. Took the middle overlap, \\(6\\), so \\(14 × 4 = 56\\), and assumed the middle gives the greatest. An overlap of \\(7\\) gives \\(12 × 5 = 60\\) and an overlap of \\(8\\) gives \\(10 × 6 = 60\\), which are larger.",
        "misconceptionId": "G6-BOUNDS:r5-A"
      },
      {
        "text": "\\(17\\) picks",
        "correct": false,
        "feedback": "Chose \\(17\\) picks. Added the \\(12\\) stalls selling exactly one and the \\(5\\) selling neither, \\(12 + 5 = 17\\), instead of multiplying, though each guide choice pairs with each inspector choice. The product is \\(12 × 5 = 60\\) picks.",
        "misconceptionId": "G6-OPSWAP:r5-B"
      },
      {
        "text": "\\(84\\) picks",
        "correct": false,
        "feedback": "Chose \\(84\\) picks. Used the stalls that sell both, not those that sell neither, as the inspector's choices: \\(12 × 7 = 84\\) when \\(7\\) sell both. Neither is \\(7 − 2 = 5\\) stalls, so the product is \\(12 × 5 = 60\\).",
        "misconceptionId": "G6-OVERLAP:r5-C"
      },
      {
        "text": "\\(60\\) picks",
        "correct": true,
        "feedback": "Correct. Tea and snacks add to \\(16 + 10 = 26\\) for \\(24\\) stalls, so at least \\(2\\) sell both, and at most \\(10\\). For each overlap, the stalls selling neither are \\(2\\) fewer than the stalls selling both, and the stalls selling exactly one are \\(26\\) minus twice the overlap. Overlap \\(6\\) gives \\(14 × 4 = 56\\). Overlap \\(7\\) gives \\(12 × 5 = 60\\). Overlap \\(8\\) gives \\(10 × 6 = 60\\). Overlap \\(9\\) gives \\(8 × 7 = 56\\). The greatest is \\(60\\) picks."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the greatest count over every possible overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:r5-A",
        "description": "Chose \\(56\\) picks",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the middle overlap, \\(6\\), so \\(14 × 4 = 56\\), and assumed the middle gives the greatest.",
        "remediation": "An overlap of \\(7\\) gives \\(12 × 5 = 60\\) and an overlap of \\(8\\) gives \\(10 × 6 = 60\\), which are larger."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-B",
        "description": "Chose \\(17\\) picks",
        "rootCause": "Wrong Operation Substituted — Added the \\(12\\) stalls selling exactly one and the \\(5\\) selling neither, \\(12 + 5 = 17\\), instead of multiplying, though each guide choice pairs with each inspector choice.",
        "remediation": "The product is \\(12 × 5 = 60\\) picks."
      },
      {
        "misconceptionId": "G6-OVERLAP:r5-C",
        "description": "Chose \\(84\\) picks",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the stalls that sell both, not those that sell neither, as the inspector's choices: \\(12 × 7 = 84\\) when \\(7\\) sell both.",
        "remediation": "Neither is \\(7 − 2 = 5\\) stalls, so the product is \\(12 × 5 = 60\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A box holds \\(15\\) counters, each yellow, pink or white. There are fewer yellow counters than pink counters and fewer yellow counters than white counters. One counter is picked at random. Which statement must be true?",
    "options": [
      {
        "text": "The probability of yellow is exactly \\(\\frac{4}{15}\\)",
        "correct": false,
        "feedback": "Chose The probability of yellow is exactly \\(\\frac{4}{15}\\). Tried one box, \\(4\\) yellow, \\(5\\) pink and \\(6\\) white, and treated \\(4\\) yellow as the only possibility. A box with \\(3\\) yellow, \\(6\\) pink and \\(6\\) white also fits the clues, and \\(\\frac{3}{15} = \\frac{1}{5}\\) is not \\(\\frac{4}{15}\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-A"
      },
      {
        "text": "The probability of yellow is less than \\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. Suppose yellow had \\(5\\) counters: pink and white would each need at least \\(6\\), so \\(5 + 6 + 6 = 17\\), which is more than \\(15\\). So yellow has at most \\(4\\) counters, and \\(\\frac{4}{15}\\) is less than \\(\\frac{1}{3} = \\frac{5}{15}\\). The probability of yellow is always less than \\(\\frac{1}{3}\\)."
      },
      {
        "text": "The probability of yellow is at least \\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose The probability of yellow is at least \\(\\frac{1}{5}\\). Split the \\(15\\) counters into \\(5\\) equal parts of \\(3\\) and read \"fewest\" as at least \\(3\\) yellow, but yellow can be fewer. A box with \\(2\\) yellow, \\(6\\) pink and \\(7\\) white fits the clues, and \\(\\frac{2}{15}\\) is less than \\(\\frac{1}{5} = \\frac{3}{15}\\).",
        "misconceptionId": "G6-ATLEAST:r6-C"
      },
      {
        "text": "The probability of yellow is less than \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose The probability of yellow is less than \\(\\frac{1}{4}\\). Rounded \\(\\frac{4}{15}\\) down to \\(\\frac{1}{4}\\) as if it were smaller. Over \\(60\\), \\(\\frac{4}{15} = \\frac{16}{60}\\) and \\(\\frac{1}{4} = \\frac{15}{60}\\), so \\(\\frac{4}{15}\\) is more than \\(\\frac{1}{4}\\), and a box with \\(4\\) yellow, \\(5\\) pink and \\(6\\) white breaks this statement.",
        "misconceptionId": "G6-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which statement must be true by testing the extreme case.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r6-A",
        "description": "Chose The probability of yellow is exactly \\(\\frac{4}{15}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried one box, \\(4\\) yellow, \\(5\\) pink and \\(6\\) white, and treated \\(4\\) yellow as the only possibility.",
        "remediation": "A box with \\(3\\) yellow, \\(6\\) pink and \\(6\\) white also fits the clues, and \\(\\frac{3}{15} = \\frac{1}{5}\\) is not \\(\\frac{4}{15}\\)."
      },
      {
        "misconceptionId": "G6-ATLEAST:r6-C",
        "description": "Chose The probability of yellow is at least \\(\\frac{1}{5}\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Split the \\(15\\) counters into \\(5\\) equal parts of \\(3\\) and read \"fewest\" as at least \\(3\\) yellow, but yellow can be fewer.",
        "remediation": "A box with \\(2\\) yellow, \\(6\\) pink and \\(7\\) white fits the clues, and \\(\\frac{2}{15}\\) is less than \\(\\frac{1}{5} = \\frac{3}{15}\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:r6-D",
        "description": "Chose The probability of yellow is less than \\(\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Rounded \\(\\frac{4}{15}\\) down to \\(\\frac{1}{4}\\) as if it were smaller.",
        "remediation": "Over \\(60\\), \\(\\frac{4}{15} = \\frac{16}{60}\\) and \\(\\frac{1}{4} = \\frac{15}{60}\\), so \\(\\frac{4}{15}\\) is more than \\(\\frac{1}{4}\\), and a box with \\(4\\) yellow, \\(5\\) pink and \\(6\\) white breaks this statement."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A library shelf held some books. Reema borrowed a quarter of them, then returned \\(2\\) books to the shelf. Tej then borrowed half of the books on the shelf, then returned \\(1\\) book. Usha then borrowed \\(4\\) books, leaving \\(7\\). How many books were on the shelf at the start?",
    "options": [
      {
        "text": "\\(24\\) books",
        "correct": true,
        "feedback": "Correct. Before Usha there were \\(7 + 4 = 11\\). Before Tej returned \\(1\\) the shelf held \\(11 − 1 = 10\\), which was half, so \\(20\\) before Tej. Before Reema returned \\(2\\) it held \\(20 − 2 = 18\\), which was three quarters, so \\(18 × 4 ÷ 3 = 24\\) at the start."
      },
      {
        "text": "\\(20\\) books",
        "correct": false,
        "feedback": "Chose \\(20\\) books. Worked back to the books on the shelf before Tej's visit and stopped. Reema's visit came before that, so her quarter borrowed and her \\(2\\) books returned must be undone too.",
        "misconceptionId": "G6-WORKBACK:r7-B"
      },
      {
        "text": "\\(36\\) books",
        "correct": false,
        "feedback": "Chose \\(36\\) books. Treated \"a quarter borrowed\" as \"half borrowed\" and doubled the \\(18\\) books left after Reema, \\(18 × 2 = 36\\). Reema borrowed a quarter, so the \\(18\\) books are three quarters of the start.",
        "misconceptionId": "G6-BORROW:r7-C"
      },
      {
        "text": "\\(72\\) books",
        "correct": false,
        "feedback": "Chose \\(72\\) books. Undid \"borrowed a quarter\" by multiplying by \\(4\\), \\(18 × 4 = 72\\), forgetting that three quarters stayed on the shelf. Undoing a quarter borrowed means multiplying by \\(4\\) and dividing by \\(3\\).",
        "misconceptionId": "G6-WORKBACK:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing a chain of events from the end.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:r7-B",
        "description": "Chose \\(20\\) books",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked back to the books on the shelf before Tej's visit and stopped.",
        "remediation": "Reema's visit came before that, so her quarter borrowed and her \\(2\\) books returned must be undone too."
      },
      {
        "misconceptionId": "G6-BORROW:r7-C",
        "description": "Chose \\(36\\) books",
        "rootCause": "Borrowing Error in Subtraction — Treated \"a quarter borrowed\" as \"half borrowed\" and doubled the \\(18\\) books left after Reema, \\(18 × 2 = 36\\).",
        "remediation": "Reema borrowed a quarter, so the \\(18\\) books are three quarters of the start."
      },
      {
        "misconceptionId": "G6-WORKBACK:r7-D",
        "description": "Chose \\(72\\) books",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid \"borrowed a quarter\" by multiplying by \\(4\\), \\(18 × 4 = 72\\), forgetting that three quarters stayed on the shelf.",
        "remediation": "Undoing a quarter borrowed means multiplying by \\(4\\) and dividing by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A hall has \\(2\\) rows of \\(4\\) seats. Two friends take two different seats, and swapping the friends does not make a new way. Two seats touch if they share a side or a corner. In how many ways can they sit with their seats not touching?",
    "options": [
      {
        "text": "\\(24\\) ways",
        "correct": false,
        "feedback": "Chose \\(24\\) ways. Counted the first friend's seat and then the second's, \\(4 × 4 + 4 × 2 = 24\\), but each pair of seats is counted twice, once for each friend who could sit first. \\(24 ÷ 2 = 12\\), so \\(12\\) ways.",
        "misconceptionId": "G6-ORDERMATTERS:r8-A"
      },
      {
        "text": "\\(28\\) ways",
        "correct": false,
        "feedback": "Chose \\(28\\) ways. Counted every pair of different seats, \\(8 × 7 ÷ 2 = 28\\), and never removed the touching pairs. \\(10\\) pairs share a side and \\(6\\) share only a corner, so \\(28 − 16 = 12\\), so \\(12\\) ways.",
        "misconceptionId": "G6-COUNT:r8-B"
      },
      {
        "text": "\\(12\\) ways",
        "correct": true,
        "feedback": "Correct. Split by the first friend's seat. A corner seat (\\(4\\) of them) touches \\(3\\) seats, leaving \\(7 − 3 = 4\\), so \\(4 × 4 = 16\\). A middle seat (\\(4\\) of them) touches \\(5\\), leaving \\(2\\), so \\(4 × 2 = 8\\). That is \\(16 + 8 = 24\\) with the order counted, and \\(24 ÷ 2 = 12\\) ways."
      },
      {
        "text": "\\(8\\) ways",
        "correct": false,
        "feedback": "Chose \\(8\\) ways. Counted the placements with the first friend in a corner seat only, \\(4 × 4 = 16\\), and halved them, \\(16 ÷ 2 = 8\\), so the case of a middle seat was missed. With it, \\(16 + 8 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(12\\) ways.",
        "misconceptionId": "G6-CASEWORK:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for casework by the type of position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:r8-A",
        "description": "Chose \\(24\\) ways",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the first friend's seat and then the second's, \\(4 × 4 + 4 × 2 = 24\\), but each pair of seats is counted twice, once for each friend who could sit first.",
        "remediation": "\\(24 ÷ 2 = 12\\), so \\(12\\) ways."
      },
      {
        "misconceptionId": "G6-COUNT:r8-B",
        "description": "Chose \\(28\\) ways",
        "rootCause": "Counting Off-By-One — Counted every pair of different seats, \\(8 × 7 ÷ 2 = 28\\), and never removed the touching pairs.",
        "remediation": "\\(10\\) pairs share a side and \\(6\\) share only a corner, so \\(28 − 16 = 12\\), so \\(12\\) ways."
      },
      {
        "misconceptionId": "G6-CASEWORK:r8-D",
        "description": "Chose \\(8\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the placements with the first friend in a corner seat only, \\(4 × 4 = 16\\), and halved them, \\(16 ÷ 2 = 8\\), so the case of a middle seat was missed.",
        "remediation": "With it, \\(16 + 8 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(12\\) ways."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Pooja, Harsh, Zoya and Naveen sit on \\(4\\) chairs in a row, one on each. Which statement gives, with a correct reason, the number of seatings in which Harsh is left of Zoya and Zoya is left of Naveen, not necessarily side by side?",
    "options": [
      {
        "text": "\\(12\\) seatings, because swapping Harsh and Zoya pairs each seating with Harsh on the left with one with him on the right, so half of the \\(24\\) seatings qualify",
        "correct": false,
        "feedback": "Chose \\(12\\) seatings, because swapping Harsh and Zoya pairs each seating with Harsh on the left with one with him on the right, so half of the \\(24\\) seatings qualify. Halved the \\(24\\) seatings, \\(24 ÷ 2 = 12\\), using one swap for a rule with three friends, but Zoya must also be left of Naveen, so the seatings split into \\(6\\) equal kinds: \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G6-SWAP:r9-A"
      },
      {
        "text": "\\(4\\) seatings, because Harsh, Zoya and Naveen can stand in \\(3 × 2 × 1 = 6\\) orders, all equally many, and only one order is Harsh, Zoya, Naveen, so \\(24 ÷ 6 = 4\\)",
        "correct": true,
        "feedback": "Correct. There are \\(4 × 3 × 2 × 1 = 24\\) seatings. Harsh, Zoya and Naveen can stand in \\(3 × 2 × 1 = 6\\) orders, each equally many, and only one of them is Harsh, Zoya, Naveen from left to right, so \\(24 ÷ 6 = 4\\) seatings."
      },
      {
        "text": "\\(6\\) seatings, because only the order of Harsh, Zoya and Naveen matters, and there are \\(3 × 2 × 1 = 6\\) orders of them",
        "correct": false,
        "feedback": "Chose \\(6\\) seatings, because only the order of Harsh, Zoya and Naveen matters, and there are \\(3 × 2 × 1 = 6\\) orders of them. Counted the orders of the three friends, \\(3 × 2 × 1 = 6\\), and left Pooja out, but she can stand in any of the places, and only \\(1\\) order in \\(6\\) is the right one: \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G6-COUNT:r9-C"
      },
      {
        "text": "\\(2\\) seatings, because Harsh, Zoya and Naveen stand together in that order, so they and Pooja can be placed in \\(2\\) ways",
        "correct": false,
        "feedback": "Chose \\(2\\) seatings, because Harsh, Zoya and Naveen stand together in that order, so they and Pooja can be placed in \\(2\\) ways. Read left of as directly next to, so the three stand as a block, but the stem allows gaps between them, so there are \\(4\\) seatings: \\(24 ÷ 6 = 4\\).",
        "misconceptionId": "G6-COUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a count by swapping two positions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r9-A",
        "description": "Chose \\(12\\) seatings, because swapping Harsh and Zoya pairs each seating with Harsh on the left with one with him on the right, so half of the \\(24\\) seatings qualify",
        "rootCause": "Values Swapped (Order Confused) — Halved the \\(24\\) seatings, \\(24 ÷ 2 = 12\\), using one swap for a rule with three friends, but Zoya must also be left of Naveen, so the seatings split into \\(6\\) equal kinds: \\(24 ÷ 6 = 4\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-COUNT:r9-C",
        "description": "Chose \\(6\\) seatings, because only the order of Harsh, Zoya and Naveen matters, and there are \\(3 × 2 × 1 = 6\\) orders of them",
        "rootCause": "Counting Off-By-One — Counted the orders of the three friends, \\(3 × 2 × 1 = 6\\), and left Pooja out, but she can stand in any of the places, and only \\(1\\) order in \\(6\\) is the right one: \\(24 ÷ 6 = 4\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNT:r9-D",
        "description": "Chose \\(2\\) seatings, because Harsh, Zoya and Naveen stand together in that order, so they and Pooja can be placed in \\(2\\) ways",
        "rootCause": "Counting Off-By-One — Read left of as directly next to, so the three stand as a block, but the stem allows gaps between them, so there are \\(4\\) seatings: \\(24 ÷ 6 = 4\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A shelf holds \\(28\\) books. Each book is a story book, a puzzle book or both. Which statement must be true? Clues: \\(1\\). At most \\(9\\) books are not story books. \\(2\\). At most \\(11\\) books are not puzzle books.",
    "options": [
      {
        "text": "At most \\(8\\) of the books are both story and puzzle books",
        "correct": false,
        "feedback": "Chose At most \\(8\\) of the books are both story and puzzle books. Found the overlap \\(28 − 9 − 11 = 8\\) and stopped, reading that least overlap as the greatest. The overlap is at least \\(8\\), so it can be larger.",
        "misconceptionId": "G6-BOUNDS:r10-A"
      },
      {
        "text": "At most \\(17\\) books are of one kind only",
        "correct": false,
        "feedback": "Chose At most \\(17\\) books are of one kind only. Used only clue \\(2\\), \\(28 − 11 = 17\\), and ignored the books that are not story books. Both clues limit the books of one kind only.",
        "misconceptionId": "G6-CONDITION:r10-B"
      },
      {
        "text": "At most \\(20\\) books are of one kind only",
        "correct": true,
        "feedback": "Correct. At most \\(9\\) are not story books and at most \\(11\\) are not puzzle books, so at least \\(28 − 9 − 11 = 8\\) are both. Books of one kind only are then at most \\(28 − 8 = 20\\)."
      },
      {
        "text": "Exactly \\(20\\) books are of one kind only",
        "correct": false,
        "feedback": "Chose Exactly \\(20\\) books are of one kind only. Read \"at most\" in the clues as \"exactly\", so \\(9 + 11 = 20\\) books seemed fixed. A larger overlap leaves fewer books of one kind only, so exactly \\(20\\) need not hold.",
        "misconceptionId": "G6-ATLEAST:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading at least and at most through a chain of steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:r10-A",
        "description": "Chose At most \\(8\\) of the books are both story and puzzle books",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Found the overlap \\(28 − 9 − 11 = 8\\) and stopped, reading that least overlap as the greatest.",
        "remediation": "The overlap is at least \\(8\\), so it can be larger."
      },
      {
        "misconceptionId": "G6-CONDITION:r10-B",
        "description": "Chose At most \\(17\\) books are of one kind only",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Used only clue \\(2\\), \\(28 − 11 = 17\\), and ignored the books that are not story books.",
        "remediation": "Both clues limit the books of one kind only."
      },
      {
        "misconceptionId": "G6-ATLEAST:r10-D",
        "description": "Chose Exactly \\(20\\) books are of one kind only",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at most\" in the clues as \"exactly\", so \\(9 + 11 = 20\\) books seemed fixed.",
        "remediation": "A larger overlap leaves fewer books of one kind only, so exactly \\(20\\) need not hold."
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
  title: "Counting and Logic — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every counting and logic cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 35 minutes for them. Some are quick; others take several steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from a result to the start; finding the first mistake in a worked solution; and deciding whether a claim holds in every case. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. Read each question slowly: it says whether order matters and whether something may be used twice. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2100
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
