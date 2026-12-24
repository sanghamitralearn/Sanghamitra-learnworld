// Counting — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-counting-combinatorics-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch19CountingL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-19-counting";
const CHAPTER_NAME = "Counting";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Rule of product",
  "C2": "Arrangements",
  "C3": "Selections",
  "C4": "Casework and complement",
  "C5": "Inclusion-exclusion and pigeonhole",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A flag has \\(4\\) bands, and each band is one of \\(5\\) colours, with a colour allowed to repeat. The first band cannot be white. How many different patterns are possible?",
    "options": [
      {
        "text": "\\(100\\) patterns",
        "correct": false,
        "feedback": "Chose \\(100\\) patterns. Multiplied \\(4 × 5 × 5 = 100\\) and left out one band. All four bands count, so \\(4 × 5 × 5 × 5 = 500\\).",
        "misconceptionId": "G8-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(625\\) patterns",
        "correct": false,
        "feedback": "Chose \\(625\\) patterns. Gave every band \\(5\\) colours, \\(5 × 5 × 5 × 5 = 625\\), and ignored that the first cannot be white. The first band has \\(4\\), so \\(4 × 5 × 5 × 5 = 500\\).",
        "misconceptionId": "G8-CONDITION:w1-B"
      },
      {
        "text": "\\(500\\) patterns",
        "correct": true,
        "feedback": "Correct. The first band has \\(4\\) colours (\\(5\\) less white) and each other band has \\(5\\), so \\(4 × 5 × 5 × 5 = 500\\)."
      },
      {
        "text": "\\(19\\) patterns",
        "correct": false,
        "feedback": "Chose \\(19\\) patterns. Added \\(4 + 5 + 5 + 5\\), which is \\(19\\), instead of multiplying the four bands. The bands multiply, so \\(4 × 5 × 5 × 5 = 500\\).",
        "misconceptionId": "G8-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Count the colours the first band may use, then the colours each other band may use, and join the four counts.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w1-A",
        "description": "Chose \\(100\\) patterns",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4 × 5 × 5 = 100\\) and left out one band.",
        "remediation": "All four bands count, so \\(4 × 5 × 5 × 5 = 500\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:w1-B",
        "description": "Chose \\(625\\) patterns",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave every band \\(5\\) colours, \\(5 × 5 × 5 × 5 = 625\\), and ignored that the first cannot be white.",
        "remediation": "The first band has \\(4\\), so \\(4 × 5 × 5 × 5 = 500\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-D",
        "description": "Chose \\(19\\) patterns",
        "rootCause": "Wrong Operation Substituted — Added \\(4 + 5 + 5 + 5\\), which is \\(19\\), instead of multiplying the four bands.",
        "remediation": "The bands multiply, so \\(4 × 5 × 5 × 5 = 500\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A password has \\(3\\) letters from A to D, and a letter may repeat. How many passwords contain at least one D?",
    "options": [
      {
        "text": "\\(27\\) passwords",
        "correct": false,
        "feedback": "Chose \\(27\\) passwords. Multiplied \\(3 × 3 × 3 = 27\\), the passwords with no D, and stopped there. Those are removed from all \\(64\\), so \\(64 − 27\\), which is \\(37\\).",
        "misconceptionId": "G8-COMPLEMENT:w2-A"
      },
      {
        "text": "\\(63\\) passwords",
        "correct": false,
        "feedback": "Chose \\(63\\) passwords. Subtracted \\(1\\) from all \\(64\\) passwords, \\(64 − 1\\), which is \\(63\\), as if only one password had no D. There are \\(27\\) with no D, so \\(64 − 27\\), which is \\(37\\).",
        "misconceptionId": "G8-COMPLEMENT:w2-B"
      },
      {
        "text": "\\(48\\) passwords",
        "correct": false,
        "feedback": "Chose \\(48\\) passwords. Added the passwords with a D in each place, \\(16 + 16 + 16\\), which is \\(48\\), which counts passwords with several D's more than once. All minus none gives \\(64 − 27\\), which is \\(37\\).",
        "misconceptionId": "G8-COMPLEMENT:w2-C"
      },
      {
        "text": "\\(37\\) passwords",
        "correct": true,
        "feedback": "Correct. All passwords number \\(4 × 4 × 4 = 64\\) and those with no D number \\(3 × 3 × 3 = 27\\), so at least one D gives \\(64 − 27\\), which is \\(37\\)."
      }
    ],
    "retryHint": "Work out how many passwords there are in all, and how many of those avoid the letter D.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:w2-A",
        "description": "Chose \\(27\\) passwords",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(3 × 3 × 3 = 27\\), the passwords with no D, and stopped there.",
        "remediation": "Those are removed from all \\(64\\), so \\(64 − 27\\), which is \\(37\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:w2-B",
        "description": "Chose \\(63\\) passwords",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted \\(1\\) from all \\(64\\) passwords, \\(64 − 1\\), which is \\(63\\), as if only one password had no D.",
        "remediation": "There are \\(27\\) with no D, so \\(64 − 27\\), which is \\(37\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:w2-C",
        "description": "Chose \\(48\\) passwords",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Added the passwords with a D in each place, \\(16 + 16 + 16\\), which is \\(48\\), which counts passwords with several D's more than once.",
        "remediation": "All minus none gives \\(64 − 27\\), which is \\(37\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(5\\) runners race, and gold, silver and bronze go to the first three. How many different rankings of the first three places are there? This is \\(5P3\\).",
    "options": [
      {
        "text": "\\(60\\) rankings",
        "correct": true,
        "feedback": "Correct. Any of \\(5\\) runners can take gold, then \\(4\\) can take silver and \\(3\\) can take bronze, so \\(5 × 4 × 3 = 60\\), which is \\(5P3\\), and gives \\(60\\) rankings."
      },
      {
        "text": "\\(120\\) rankings",
        "correct": false,
        "feedback": "Chose \\(120\\) rankings. Used \\(5\\)! = \\(120\\), arranging all \\(5\\) runners, but only \\(3\\) places are ranked. The product stops after three terms.",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(15\\) rankings",
        "correct": false,
        "feedback": "Chose \\(15\\) rankings. Multiplied \\(5 × 3 = 15\\), the runners times the places, but each medal leaves one fewer runner for the next. The right working is \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G8-REPEATRULE:w3-C"
      },
      {
        "text": "\\(125\\) rankings",
        "correct": false,
        "feedback": "Chose \\(125\\) rankings. Multiplied \\(5 × 5 × 5 = 125\\), as if a runner could win more than one medal, but each runner can take only one place. The right working is \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Count the runners who could take gold, then the runners left for silver, then the runners left for bronze.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose \\(120\\) rankings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(5\\)! = \\(120\\), arranging all \\(5\\) runners, but only \\(3\\) places are ranked.",
        "remediation": "The product stops after three terms."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w3-C",
        "description": "Chose \\(15\\) rankings",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(5 × 3 = 15\\), the runners times the places, but each medal leaves one fewer runner for the next.",
        "remediation": "The right working is \\(5 × 4 × 3 = 60\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-D",
        "description": "Chose \\(125\\) rankings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 5 × 5 = 125\\), as if a runner could win more than one medal, but each runner can take only one place.",
        "remediation": "The right working is \\(5 × 4 × 3 = 60\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "In a squad of \\(36\\) players, \\(15\\) play hockey only, \\(9\\) play tennis only and \\(7\\) play neither sport. Some play both. How many players play tennis in all?",
    "options": [
      {
        "text": "\\(31\\) players",
        "correct": false,
        "feedback": "Chose \\(31\\) players. Added the three named groups, \\(15 + 9 + 7 = 31\\), and gave the sum as the tennis total; those players are not all tennis players, and the \\(5\\) who play both are still unplaced since \\(36 − 31 = 5\\).",
        "misconceptionId": "G8-OVERLAP:w4-A"
      },
      {
        "text": "\\(14\\) players",
        "correct": true,
        "feedback": "Correct. The named groups hold \\(15 + 9 + 7 = 31\\) players, so \\(36 − 31 = 5\\) play both; the tennis players are the \\(9\\) who play tennis only and these \\(5\\), so \\(9 + 5 = 14\\) players."
      },
      {
        "text": "\\(20\\) players",
        "correct": false,
        "feedback": "Chose \\(20\\) players. Added the overlap to the hockey group, \\(15 + 5 = 20\\), which counts the hockey players instead of the tennis players; the tennis total is \\(9 + 5 = 14\\) players.",
        "misconceptionId": "G8-OVERLAP:w4-C"
      },
      {
        "text": "\\(5\\) players",
        "correct": false,
        "feedback": "Chose \\(5\\) players. Found the players left after the three groups, \\(36 − 31 = 5\\), and gave that overlap as the tennis total; the tennis players also include the \\(9\\) who play tennis only, so \\(9 + 5 = 14\\) players.",
        "misconceptionId": "G8-OVERLAP:w4-D"
      }
    ],
    "retryHint": "Sketch two overlapping circles, write in the groups you are told about, and decide which region you still need.",
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to find a hidden region first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w4-A",
        "description": "Chose \\(31\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three named groups, \\(15 + 9 + 7 = 31\\), and gave the sum as the tennis total; those players are not all tennis players, and the \\(5\\) who play both are still unplaced since \\(36 − 31 = 5\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-C",
        "description": "Chose \\(20\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the overlap to the hockey group, \\(15 + 5 = 20\\), which counts the hockey players instead of the tennis players; the tennis total is \\(9 + 5 = 14\\) players.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-D",
        "description": "Chose \\(5\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the players left after the three groups, \\(36 − 31 = 5\\), and gave that overlap as the tennis total; the tennis players also include the \\(9\\) who play tennis only, so \\(9 + 5 = 14\\) players.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A class of \\(7\\) students has every pair of students swap notes once. Then \\(2\\) more students join the class. How many more pairs of students can now swap notes?",
    "options": [
      {
        "text": "\\(36\\) pairs",
        "correct": false,
        "feedback": "Chose \\(36\\) pairs. Counted the pairs for all \\(9\\) students, \\(9 × 8 ÷ 2 = 36\\), and stopped. The pairs among the first \\(7\\) students, \\(7 × 6 ÷ 2 = 21\\), were there already, so only \\(15\\) are new.",
        "misconceptionId": "G8-COUNT:w5-A"
      },
      {
        "text": "\\(30\\) pairs",
        "correct": false,
        "feedback": "Chose \\(30\\) pairs. Took \\(9 × 8 = 72\\) and \\(7 × 6 = 42\\) and found \\(72 − 42\\) gives \\(30\\), counting every pair twice in both counts. Halving each count first gives \\(36\\) and \\(21\\), and the difference is \\(15\\).",
        "misconceptionId": "G8-OVERLAP:w5-B"
      },
      {
        "text": "\\(15\\) pairs",
        "correct": true,
        "feedback": "Correct. Nine students give \\(9 × 8 ÷ 2 = 36\\) pairs and \\(7\\) students give \\(7 × 6 ÷ 2 = 21\\) pairs, and \\(36 − 21\\) gives \\(15\\) new pairs."
      },
      {
        "text": "\\(14\\) pairs",
        "correct": false,
        "feedback": "Chose \\(14\\) pairs. Multiplied \\(2 × 7 = 14\\) for each new student with each old student, and forgot the pair made by the two new students. That one pair is also new, so \\(14\\) and \\(1\\) make \\(15\\).",
        "misconceptionId": "G8-PAIRS:w5-D"
      }
    ],
    "retryHint": "Count the pairs in the class of \\(7\\), then the pairs in the class of \\(9\\), and compare the two counts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w5-A",
        "description": "Chose \\(36\\) pairs",
        "rootCause": "Counting Off-By-One — Counted the pairs for all \\(9\\) students, \\(9 × 8 ÷ 2 = 36\\), and stopped.",
        "remediation": "The pairs among the first \\(7\\) students, \\(7 × 6 ÷ 2 = 21\\), were there already, so only \\(15\\) are new."
      },
      {
        "misconceptionId": "G8-OVERLAP:w5-B",
        "description": "Chose \\(30\\) pairs",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(9 × 8 = 72\\) and \\(7 × 6 = 42\\) and found \\(72 − 42\\) gives \\(30\\), counting every pair twice in both counts.",
        "remediation": "Halving each count first gives \\(36\\) and \\(21\\), and the difference is \\(15\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:w5-D",
        "description": "Chose \\(14\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied \\(2 × 7 = 14\\) for each new student with each old student, and forgot the pair made by the two new students.",
        "remediation": "That one pair is also new, so \\(14\\) and \\(1\\) make \\(15\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "Four people are to be picked from \\(3\\) teachers and \\(5\\) students, with at least \\(3\\) of them students. How many different panels can be formed?",
    "options": [
      {
        "text": "\\(30\\) panels",
        "correct": false,
        "feedback": "Chose \\(30\\) panels. Counted only the panels with exactly \\(3\\) students, \\(5C3\\) = \\(10\\) and \\(3C1\\) = \\(3\\), so \\(10 × 3 = 30\\), and left out the panels of \\(4\\) students. Add them: \\(30\\) plus \\(5\\) is \\(35\\).",
        "misconceptionId": "G8-ATLEAST:w6-A"
      },
      {
        "text": "\\(70\\) panels",
        "correct": false,
        "feedback": "Chose \\(70\\) panels. Counted every panel of \\(4\\) from the \\(8\\) people, \\(8C4\\) = \\(70\\), and ignored the condition on students. Only panels with \\(3\\) or \\(4\\) students count.",
        "misconceptionId": "G8-CONDITION:w6-B"
      },
      {
        "text": "\\(50\\) panels",
        "correct": false,
        "feedback": "Chose \\(50\\) panels. Chose \\(3\\) students in \\(5C3\\) = \\(10\\) ways and then any of the other \\(5\\) people, \\(10 × 5 = 50\\), which counts each panel of \\(4\\) students four times. Separate cases give \\(30\\) plus \\(5\\) is \\(35\\).",
        "misconceptionId": "G8-WRONGOP:w6-C"
      },
      {
        "text": "\\(35\\) panels",
        "correct": true,
        "feedback": "Correct. Exactly \\(3\\) students: \\(5C3\\) = \\(10\\) and \\(3C1\\) = \\(3\\), so \\(10 × 3 = 30\\) panels. All \\(4\\) students: \\(5C4\\) = \\(5\\) panels. The cases are separate, so \\(30\\) plus \\(5\\) is \\(35\\), so \\(35\\) panels."
      }
    ],
    "retryHint": "Sort the panels by how many students they hold, and count each group on its own.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:w6-A",
        "description": "Chose \\(30\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted only the panels with exactly \\(3\\) students, \\(5C3\\) = \\(10\\) and \\(3C1\\) = \\(3\\), so \\(10 × 3 = 30\\), and left out the panels of \\(4\\) students.",
        "remediation": "Add them: \\(30\\) plus \\(5\\) is \\(35\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:w6-B",
        "description": "Chose \\(70\\) panels",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every panel of \\(4\\) from the \\(8\\) people, \\(8C4\\) = \\(70\\), and ignored the condition on students.",
        "remediation": "Only panels with \\(3\\) or \\(4\\) students count."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-C",
        "description": "Chose \\(50\\) panels",
        "rootCause": "Wrong Operation Substituted — Chose \\(3\\) students in \\(5C3\\) = \\(10\\) ways and then any of the other \\(5\\) people, \\(10 × 5 = 50\\), which counts each panel of \\(4\\) students four times.",
        "remediation": "Separate cases give \\(30\\) plus \\(5\\) is \\(35\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A band knows \\(9\\) different songs and plays \\(3\\) of them at a show, in no set order. In how many ways can the \\(3\\) songs be picked?",
    "options": [
      {
        "text": "\\(84\\) selections",
        "correct": true,
        "feedback": "Correct. There are \\(9 × 8 × 7 = 504\\) ordered picks, and each set of \\(3\\) songs is counted \\(3 × 2 × 1 = 6\\) times, so \\(504 ÷ 6 = 84\\)."
      },
      {
        "text": "\\(27\\) selections",
        "correct": false,
        "feedback": "Chose \\(27\\) selections. Multiplied \\(9 × 3 = 27\\), the number of songs by the number played, which does not count sets of songs. The three choices are \\(9\\), \\(8\\) and \\(7\\), and the repeats are removed afterwards: \\(504 ÷ 6 = 84\\).",
        "misconceptionId": "G8-REPEATRULE:w7-B"
      },
      {
        "text": "\\(168\\) selections",
        "correct": false,
        "feedback": "Chose \\(168\\) selections. Divided \\(504 ÷ 3 = 168\\), dividing by the number of songs played only. The \\(3\\) songs can be ordered in \\(3 × 2 × 1 = 6\\) ways, so \\(504 ÷ 6 = 84\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(504\\) selections",
        "correct": false,
        "feedback": "Chose \\(504\\) selections. Multiplied \\(9 × 8 × 7 = 504\\), which counts the same \\(3\\) songs in every order as different picks. Each set of songs is counted \\(3 × 2 × 1 = 6\\) times, so \\(504 ÷ 6 = 84\\).",
        "misconceptionId": "G8-COUNT:w7-D"
      }
    ],
    "retryHint": "Count the ordered picks of \\(3\\) songs first, then think about how many of those picks name the very same songs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:w7-B",
        "description": "Chose \\(27\\) selections",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(9 × 3 = 27\\), the number of songs by the number played, which does not count sets of songs.",
        "remediation": "The three choices are \\(9\\), \\(8\\) and \\(7\\), and the repeats are removed afterwards: \\(504 ÷ 6 = 84\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-C",
        "description": "Chose \\(168\\) selections",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(504 ÷ 3 = 168\\), dividing by the number of songs played only.",
        "remediation": "The \\(3\\) songs can be ordered in \\(3 × 2 × 1 = 6\\) ways, so \\(504 ÷ 6 = 84\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w7-D",
        "description": "Chose \\(504\\) selections",
        "rootCause": "Counting Off-By-One — Multiplied \\(9 × 8 × 7 = 504\\), which counts the same \\(3\\) songs in every order as different picks.",
        "remediation": "Each set of songs is counted \\(3 × 2 × 1 = 6\\) times, so \\(504 ÷ 6 = 84\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "The digits \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\) are each used once to make a \\(6\\)-digit number. How many of these numbers do NOT start with an even digit?",
    "options": [
      {
        "text": "\\(720\\) integers",
        "correct": false,
        "feedback": "Chose \\(720\\) integers. Counted all the numbers, \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\), and did not remove those that start with an even digit. Remove \\(3 × 5 × 4 × 3 × 2 × 1 = 360\\) of them: \\(720\\) minus \\(360\\) is \\(360\\).",
        "misconceptionId": "G8-COUNT:w8-A"
      },
      {
        "text": "\\(360\\) integers",
        "correct": true,
        "feedback": "Correct. All the numbers: \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\). Those starting with \\(2\\), \\(4\\) or \\(6\\): \\(3 × 5 × 4 × 3 × 2 × 1 = 360\\). Those that do not: \\(720\\) minus \\(360\\) is \\(360\\), so \\(360\\) integers."
      },
      {
        "text": "\\(120\\) integers",
        "correct": false,
        "feedback": "Chose \\(120\\) integers. Removed the numbers for one even digit only, \\(5 × 4 × 3 × 2 × 1 = 120\\), and gave that count itself. There are \\(3\\) even digits, so \\(720\\) minus \\(360\\) is \\(360\\) remain.",
        "misconceptionId": "G8-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(1\\,080\\) integers",
        "correct": false,
        "feedback": "Chose \\(1\\,080\\) integers. Added the numbers that start with an even digit to the total, \\(720\\) plus \\(360\\) is \\(1\\,080\\), instead of taking them away. The right step is \\(720\\) minus \\(360\\) is \\(360\\).",
        "misconceptionId": "G8-PROBTOTAL:w8-D"
      }
    ],
    "retryHint": "Work out how many \\(6\\)-digit numbers there are in all, then how many start with \\(2\\), \\(4\\) or \\(6\\).",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w8-A",
        "description": "Chose \\(720\\) integers",
        "rootCause": "Counting Off-By-One — Counted all the numbers, \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\), and did not remove those that start with an even digit.",
        "remediation": "Remove \\(3 × 5 × 4 × 3 × 2 × 1 = 360\\) of them: \\(720\\) minus \\(360\\) is \\(360\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w8-C",
        "description": "Chose \\(120\\) integers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed the numbers for one even digit only, \\(5 × 4 × 3 × 2 × 1 = 120\\), and gave that count itself.",
        "remediation": "There are \\(3\\) even digits, so \\(720\\) minus \\(360\\) is \\(360\\) remain."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:w8-D",
        "description": "Chose \\(1\\,080\\) integers",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the numbers that start with an even digit to the total, \\(720\\) plus \\(360\\) is \\(1\\,080\\), instead of taking them away.",
        "remediation": "The right step is \\(720\\) minus \\(360\\) is \\(360\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A \\(3\\)-digit number is made from the digits \\(0\\) to \\(5\\), with repeats allowed and the first digit not \\(0\\). How many of these numbers are divisible by \\(2\\) or by \\(5\\), or by both?",
    "options": [
      {
        "text": "\\(150\\) numbers",
        "correct": false,
        "feedback": "Chose \\(150\\) numbers. Added the two counts, \\(90 + 60\\), which is \\(150\\), and did not take away the \\(30\\) numbers ending in \\(0\\) that were counted twice. The count is \\(90 + 60 − 30\\), which is \\(120\\).",
        "misconceptionId": "G8-ORDERMATTERS:d1-A"
      },
      {
        "text": "\\(120\\) numbers",
        "correct": true,
        "feedback": "Correct. Even numbers end in \\(0\\), \\(2\\) or \\(4\\): \\(5 × 6 × 3 = 90\\). Multiples of \\(5\\) end in \\(0\\) or \\(5\\): \\(5 × 6 × 2 = 60\\). Ending in \\(0\\) is counted in both: \\(5 × 6 × 1 = 30\\). So \\(90 + 60 − 30\\), which is \\(120\\)."
      },
      {
        "text": "\\(180\\) numbers",
        "correct": false,
        "feedback": "Chose \\(180\\) numbers. Ignored both tests and counted every number, \\(5 × 6 × 6 = 180\\). Only the last digits \\(0\\), \\(2\\), \\(4\\) and \\(5\\) qualify, so the count is \\(5 × 6 × 4 = 120\\).",
        "misconceptionId": "G8-OVERLAP:d1-C"
      },
      {
        "text": "\\(90\\) numbers",
        "correct": false,
        "feedback": "Chose \\(90\\) numbers. Counted only the even numbers, \\(5 × 6 × 3 = 90\\), and left out the multiples of \\(5\\) that end in \\(5\\). The count is \\(90 + 60 − 30\\), which is \\(120\\).",
        "misconceptionId": "G8-COUNT:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d1-A",
        "description": "Chose \\(150\\) numbers",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the two counts, \\(90 + 60\\), which is \\(150\\), and did not take away the \\(30\\) numbers ending in \\(0\\) that were counted twice.",
        "remediation": "The count is \\(90 + 60 − 30\\), which is \\(120\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d1-C",
        "description": "Chose \\(180\\) numbers",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Ignored both tests and counted every number, \\(5 × 6 × 6 = 180\\).",
        "remediation": "Only the last digits \\(0\\), \\(2\\), \\(4\\) and \\(5\\) qualify, so the count is \\(5 × 6 × 4 = 120\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d1-D",
        "description": "Chose \\(90\\) numbers",
        "rootCause": "Counting Off-By-One — Counted only the even numbers, \\(5 × 6 × 3 = 90\\), and left out the multiples of \\(5\\) that end in \\(5\\).",
        "remediation": "The count is \\(90 + 60 − 30\\), which is \\(120\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "Letters are A to E and digits are \\(1\\) to \\(4\\). A password is three different letters, or two letters (repeats allowed) then a digit, or a digit then two different letters. How many passwords are there?",
    "options": [
      {
        "text": "\\(240\\) passwords",
        "correct": true,
        "feedback": "Correct. Three different letters give \\(5P3\\) = \\(60\\). Two letters then a digit give \\(5 × 5 × 4 = 100\\). A digit then two different letters give \\(4 × 5 × 4 = 80\\). The kinds are separate, so \\(60 + 100 + 80\\), which is \\(240\\)."
      },
      {
        "text": "\\(260\\) passwords",
        "correct": false,
        "feedback": "Chose \\(260\\) passwords. Let the two letters after the digit repeat, \\(4 × 5 × 5 = 100\\), instead of requiring them to differ, so \\(60 + 100 + 100\\), which is \\(260\\). Different letters give \\(4 × 5 × 4 = 80\\), so \\(60 + 100 + 80\\), which is \\(240\\).",
        "misconceptionId": "G8-REPEATRULE:d2-B"
      },
      {
        "text": "\\(160\\) passwords",
        "correct": false,
        "feedback": "Chose \\(160\\) passwords. Added only the first two kinds, \\(60 + 100\\), which is \\(160\\), and left out the kind that starts with a digit. That kind gives \\(4 × 5 × 4 = 80\\) more, so \\(160 + 80\\), which is \\(240\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(305\\) passwords",
        "correct": false,
        "feedback": "Chose \\(305\\) passwords. Let the three letters repeat, \\(5 × 5 × 5 = 125\\), instead of arranging three different letters, so \\(125 + 100 + 80\\), which is \\(305\\). Three different letters give \\(5 × 4 × 3 = 60\\), so \\(60 + 100 + 80\\), which is \\(240\\).",
        "misconceptionId": "G8-REPEATRULE:d2-D"
      }
    ],
    "backward": "Earlier in this chapter the rule of product was used for each stage; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d2-B",
        "description": "Chose \\(260\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the two letters after the digit repeat, \\(4 × 5 × 5 = 100\\), instead of requiring them to differ, so \\(60 + 100 + 100\\), which is \\(260\\).",
        "remediation": "Different letters give \\(4 × 5 × 4 = 80\\), so \\(60 + 100 + 80\\), which is \\(240\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-C",
        "description": "Chose \\(160\\) passwords",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first two kinds, \\(60 + 100\\), which is \\(160\\), and left out the kind that starts with a digit.",
        "remediation": "That kind gives \\(4 × 5 × 4 = 80\\) more, so \\(160 + 80\\), which is \\(240\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d2-D",
        "description": "Chose \\(305\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the three letters repeat, \\(5 × 5 × 5 = 125\\), instead of arranging three different letters, so \\(125 + 100 + 80\\), which is \\(305\\).",
        "remediation": "Three different letters give \\(5 × 4 × 3 = 60\\), so \\(60 + 100 + 80\\), which is \\(240\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(6\\) runners finish a race with no ties. A finish is framed if Asha and Ben take first and last place, in either order. How many finishing orders are NOT framed?",
    "options": [
      {
        "text": "\\(696\\) orders",
        "correct": false,
        "feedback": "Chose \\(696\\) orders. Subtracted \\(24\\) from \\(720\\) to get \\(696\\), counting only Asha first and Ben last, but Ben first and Asha last is framed too. There are \\(2 × 24 = 48\\) framed finishes.",
        "misconceptionId": "G8-COUNT:d3-A"
      },
      {
        "text": "\\(718\\) orders",
        "correct": false,
        "feedback": "Chose \\(718\\) orders. Subtracted \\(2\\) from \\(720\\) to get \\(718\\), taking away just \\(2\\) for the two named runners, but each way of placing them leaves \\(4\\) other runners to order. The framed finishes number \\(48\\).",
        "misconceptionId": "G8-OTHER:d3-B"
      },
      {
        "text": "\\(48\\) orders",
        "correct": false,
        "feedback": "Chose \\(48\\) orders. Found \\(2 × 24 = 48\\), the framed finishes, but the question asks for the finishes that are NOT framed, so \\(48\\) must be taken away from \\(720\\).",
        "misconceptionId": "G8-WRONGQ:d3-C"
      },
      {
        "text": "\\(672\\) orders",
        "correct": true,
        "feedback": "Correct. All finishes: \\(6\\)! = \\(720\\). Framed: Asha and Ben take the ends in \\(2\\) ways and the other \\(4\\) runners fill the middle in \\(4\\)! = \\(24\\) ways, so \\(2 × 24 = 48\\). Subtracting \\(48\\) from \\(720\\) leaves \\(672\\), which gives \\(672\\) orders."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d3-A",
        "description": "Chose \\(696\\) orders",
        "rootCause": "Counting Off-By-One — Subtracted \\(24\\) from \\(720\\) to get \\(696\\), counting only Asha first and Ben last, but Ben first and Asha last is framed too.",
        "remediation": "There are \\(2 × 24 = 48\\) framed finishes."
      },
      {
        "misconceptionId": "G8-OTHER:d3-B",
        "description": "Chose \\(718\\) orders",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted \\(2\\) from \\(720\\) to get \\(718\\), taking away just \\(2\\) for the two named runners, but each way of placing them leaves \\(4\\) other runners to order.",
        "remediation": "The framed finishes number \\(48\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d3-C",
        "description": "Chose \\(48\\) orders",
        "rootCause": "Wrong Value Reported — Found \\(2 × 24 = 48\\), the framed finishes, but the question asks for the finishes that are NOT framed, so \\(48\\) must be taken away from \\(720\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A group of \\(52\\) members may join club A, B or C, any number of them or none. Club C has \\(20\\) members in all. How many members join none of the clubs? Venn: only A \\(8\\), only B \\(6\\), only C \\(5\\), A+B \\(4\\), A+C \\(3\\), B+C \\(2\\), all three ☐",
    "options": [
      {
        "text": "\\(24\\) members",
        "correct": false,
        "feedback": "Chose \\(24\\) members. Counted the members in all three clubs as \\(0\\) when finding the union, \\(8 + 6 + 5 + 4 + 3 + 2 = 28\\) and \\(52 − 28 = 24\\); club C's \\(20\\) members need \\(5 + 3 + 2 + 10 = 20\\), so \\(10\\) members are in all three.",
        "misconceptionId": "G8-COUNT:d4-A"
      },
      {
        "text": "\\(38\\) members",
        "correct": false,
        "feedback": "Chose \\(38\\) members. Found the union, \\(28 + 10 = 38\\) members, and gave it as the answer; the question asks for the members in none of the clubs, so take the union from the \\(52\\): \\(52 − 38 = 14\\) members.",
        "misconceptionId": "G8-WRONGQ:d4-B"
      },
      {
        "text": "\\(14\\) members",
        "correct": true,
        "feedback": "Correct. Club C holds the cells only C, A+C, B+C and all three, so \\(5 + 3 + 2 = 10\\) and \\(20 − 10 = 10\\) members are in all three. The union is \\(8 + 6 + 5 + 4 + 3 + 2 + 10 = 38\\), so \\(52 − 38 = 14\\) members join none."
      },
      {
        "text": "\\(34\\) members",
        "correct": false,
        "feedback": "Chose \\(34\\) members. Subtracted the all-three region from the other cells, \\(28 − 10 = 18\\), and then took \\(52 − 18 = 34\\); the members in all three clubs belong to the union and are added, \\(28 + 10 = 38\\), giving \\(52 − 38 = 14\\) members.",
        "misconceptionId": "G8-OVERLAP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to three sets and a missing region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d4-A",
        "description": "Chose \\(24\\) members",
        "rootCause": "Counting Off-By-One — Counted the members in all three clubs as \\(0\\) when finding the union, \\(8 + 6 + 5 + 4 + 3 + 2 = 28\\) and \\(52 − 28 = 24\\); club C's \\(20\\) members need \\(5 + 3 + 2 + 10 = 20\\), so \\(10\\) members are in all three.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-WRONGQ:d4-B",
        "description": "Chose \\(38\\) members",
        "rootCause": "Wrong Value Reported — Found the union, \\(28 + 10 = 38\\) members, and gave it as the answer; the question asks for the members in none of the clubs, so take the union from the \\(52\\): \\(52 − 38 = 14\\) members.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-D",
        "description": "Chose \\(34\\) members",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the all-three region from the other cells, \\(28 − 10 = 18\\), and then took \\(52 − 18 = 34\\); the members in all three clubs belong to the union and are added, \\(28 + 10 = 38\\), giving \\(52 − 38 = 14\\) members.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A shelf holds \\(7\\) different books, \\(3\\) red and \\(4\\) blue. A subset is any selection of the books, and the empty selection counts as a subset. How many subsets contain at least one red book and at least one blue book?",
    "options": [
      {
        "text": "\\(104\\) subsets",
        "correct": false,
        "feedback": "Chose \\(104\\) subsets. Removed the \\(16\\) subsets with no red book and the \\(8\\) with no blue book from \\(128\\), which gives \\(104\\). The empty subset is in both groups, so it was removed twice, and one copy must be put back: \\(104\\) and \\(1\\) make \\(105\\).",
        "misconceptionId": "G8-OVERLAP:d5-A"
      },
      {
        "text": "\\(112\\) subsets",
        "correct": false,
        "feedback": "Chose \\(112\\) subsets. Removed only the \\(16\\) subsets with no red book, \\(128 − 16\\) gives \\(112\\). The \\(8\\) subsets with no blue book, \\(2 × 2 × 2 = 8\\) of them, also fail the rule and must go too, with the empty subset put back once because it is in both groups.",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(105\\) subsets",
        "correct": true,
        "feedback": "Correct. There are \\(2 × 2 × 2 × 2 × 2 × 2 × 2 = 128\\) subsets in all, \\(2 × 2 × 2 × 2 = 16\\) with no red book and \\(2 × 2 × 2 = 8\\) with no blue book. The empty subset is in both groups, so \\(128 − 16 − 8\\) gives \\(104\\) and \\(104 + 1\\) gives \\(105\\)."
      },
      {
        "text": "\\(24\\) subsets",
        "correct": false,
        "feedback": "Chose \\(24\\) subsets. Added \\(16\\) and \\(8\\) to reach \\(24\\), which counts the subsets that lack a colour and not the ones that have both. Those are the ones to remove from \\(128\\), and the empty subset is in both groups.",
        "misconceptionId": "G8-OVERLAP:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d5-A",
        "description": "Chose \\(104\\) subsets",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Removed the \\(16\\) subsets with no red book and the \\(8\\) with no blue book from \\(128\\), which gives \\(104\\).",
        "remediation": "The empty subset is in both groups, so it was removed twice, and one copy must be put back: \\(104\\) and \\(1\\) make \\(105\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose \\(112\\) subsets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed only the \\(16\\) subsets with no red book, \\(128 − 16\\) gives \\(112\\).",
        "remediation": "The \\(8\\) subsets with no blue book, \\(2 × 2 × 2 = 8\\) of them, also fail the rule and must go too, with the empty subset put back once because it is in both groups."
      },
      {
        "misconceptionId": "G8-OVERLAP:d5-D",
        "description": "Chose \\(24\\) subsets",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(16\\) and \\(8\\) to reach \\(24\\), which counts the subsets that lack a colour and not the ones that have both.",
        "remediation": "Those are the ones to remove from \\(128\\), and the empty subset is in both groups."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Four different digits from \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(5\\) make a \\(4\\)-digit number whose leading digit is not \\(0\\). How many of these numbers are even or a multiple of \\(5\\), or both?",
    "options": [
      {
        "text": "\\(60\\) integers",
        "correct": true,
        "feedback": "Correct. Even numbers end in \\(0\\) or \\(2\\): last digit \\(0\\) gives \\(4 × 3 × 2 = 24\\), and last digit \\(2\\) gives \\(3 × 3 × 2 = 18\\), so \\(24\\) plus \\(18\\) is \\(42\\). Multiples of \\(5\\) end in \\(0\\) or \\(5\\): \\(24\\) plus \\(18\\) is \\(42\\). Both even and a multiple of \\(5\\) means ending in \\(0\\): \\(24\\). Then \\(42\\) plus \\(42\\) minus \\(24\\) is \\(60\\), so \\(60\\) integers."
      },
      {
        "text": "\\(48\\) integers",
        "correct": false,
        "feedback": "Chose \\(48\\) integers. Tested the first digit instead of the last, \\(2 × 4 × 3 × 2 = 48\\) for a first digit of \\(2\\) or \\(5\\). Evenness and multiples of \\(5\\) depend on the last digit, which is \\(0\\), \\(2\\) or \\(5\\).",
        "misconceptionId": "G8-WRONGOP:d6-B"
      },
      {
        "text": "\\(36\\) integers",
        "correct": false,
        "feedback": "Chose \\(36\\) integers. Took the overlap away twice, \\(84\\) minus \\(24\\) minus \\(24\\) is \\(36\\), instead of once. Take it away once: \\(84\\) minus \\(24\\) is \\(60\\).",
        "misconceptionId": "G8-OVERLAP:d6-C"
      },
      {
        "text": "\\(84\\) integers",
        "correct": false,
        "feedback": "Chose \\(84\\) integers. Added the even numbers and the multiples of \\(5\\), \\(42\\) plus \\(42\\) is \\(84\\), so the numbers that are both were counted twice. Take the overlap away once: \\(84\\) minus \\(24\\) is \\(60\\).",
        "misconceptionId": "G8-ORDERMATTERS:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d6-B",
        "description": "Chose \\(48\\) integers",
        "rootCause": "Wrong Operation Substituted — Tested the first digit instead of the last, \\(2 × 4 × 3 × 2 = 48\\) for a first digit of \\(2\\) or \\(5\\).",
        "remediation": "Evenness and multiples of \\(5\\) depend on the last digit, which is \\(0\\), \\(2\\) or \\(5\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d6-C",
        "description": "Chose \\(36\\) integers",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the overlap away twice, \\(84\\) minus \\(24\\) minus \\(24\\) is \\(36\\), instead of once.",
        "remediation": "Take it away once: \\(84\\) minus \\(24\\) is \\(60\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d6-D",
        "description": "Chose \\(84\\) integers",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the even numbers and the multiples of \\(5\\), \\(42\\) plus \\(42\\) is \\(84\\), so the numbers that are both were counted twice.",
        "remediation": "Take the overlap away once: \\(84\\) minus \\(24\\) is \\(60\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A robot moves only right or down along the lines of a \\(3\\) by \\(3\\) square grid, from the top left corner point to the bottom right corner point. The point \\(1\\) down, \\(2\\) across from the start is closed. How many paths avoid it?",
    "options": [
      {
        "text": "\\(9\\) paths",
        "correct": false,
        "feedback": "Chose \\(9\\) paths. Counted the paths that go through the closed point, \\(3 × 3 = 9\\), instead of the paths that avoid it. Of the \\(20\\) paths, \\(20 − 9\\), which is \\(11\\), avoid it.",
        "misconceptionId": "G8-PATHS:d7-A"
      },
      {
        "text": "\\(11\\) paths",
        "correct": true,
        "feedback": "Correct. Fill each point with the sum of the point above and the point to its left, with the closed point \\(0\\): the last row reads \\(1\\), \\(4\\), \\(7\\), \\(11\\). Check: of the \\(20\\) paths, the \\(3 × 3 = 9\\) through the closed point are taken away, leaving \\(11\\)."
      },
      {
        "text": "\\(20\\) paths",
        "correct": false,
        "feedback": "Chose \\(20\\) paths. Gave the number of paths with no closed point, \\(20\\), and did not remove the paths through it. Of the \\(20\\) paths, \\(9\\) pass through it, so \\(20 − 9\\), which is \\(11\\).",
        "misconceptionId": "G8-PATHS:d7-C"
      },
      {
        "text": "\\(17\\) paths",
        "correct": false,
        "feedback": "Chose \\(17\\) paths. Took away only the \\(3\\) paths that reach the closed point, \\(20 − 3\\), which is \\(17\\), but each of those carries on to the corner in \\(3\\) ways. The paths through it are \\(3 × 3 = 9\\), so \\(20 − 9\\), which is \\(11\\).",
        "misconceptionId": "G8-PATHS:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d7-A",
        "description": "Chose \\(9\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the paths that go through the closed point, \\(3 × 3 = 9\\), instead of the paths that avoid it.",
        "remediation": "Of the \\(20\\) paths, \\(20 − 9\\), which is \\(11\\), avoid it."
      },
      {
        "misconceptionId": "G8-PATHS:d7-C",
        "description": "Chose \\(20\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Gave the number of paths with no closed point, \\(20\\), and did not remove the paths through it.",
        "remediation": "Of the \\(20\\) paths, \\(9\\) pass through it, so \\(20 − 9\\), which is \\(11\\)."
      },
      {
        "misconceptionId": "G8-PATHS:d7-D",
        "description": "Chose \\(17\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took away only the \\(3\\) paths that reach the closed point, \\(20 − 3\\), which is \\(17\\), but each of those carries on to the corner in \\(3\\) ways.",
        "remediation": "The paths through it are \\(3 × 3 = 9\\), so \\(20 − 9\\), which is \\(11\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A club of \\(8\\) members picks a team of \\(4\\), then names one team member captain. Members P and Q must not both be on the team. How many plans are there?",
    "options": [
      {
        "text": "\\(55\\) plans",
        "correct": false,
        "feedback": "Chose \\(55\\) plans. Counted the allowed teams, \\(70 − 15\\), which is \\(55\\), and stopped before naming a captain. Each team has \\(4\\) possible captains, so \\(55 × 4 = 220\\).",
        "misconceptionId": "G8-REPEATRULE:d8-A"
      },
      {
        "text": "\\(280\\) plans",
        "correct": false,
        "feedback": "Chose \\(280\\) plans. Counted every team, \\(8C4\\) = \\(70\\), and named a captain, \\(70 × 4 = 280\\), ignoring the rule about P and Q. The teams with both must go first, so \\(70 − 15\\), which is \\(55\\), and \\(55 × 4 = 220\\).",
        "misconceptionId": "G8-COUNT:d8-B"
      },
      {
        "text": "\\(60\\) plans",
        "correct": false,
        "feedback": "Chose \\(60\\) plans. Counted the plans where P and Q are both on the team, \\(15 × 4 = 60\\), which is the opposite of what is asked. Those teams are removed first, so \\(70 − 15\\), which is \\(55\\), and \\(55 × 4 = 220\\).",
        "misconceptionId": "G8-OVERLAP:d8-C"
      },
      {
        "text": "\\(220\\) plans",
        "correct": true,
        "feedback": "Correct. All teams number \\(8C4\\) = \\(70\\). Teams with both P and Q need \\(2\\) more members from the other \\(6\\), so \\(6C2\\) = \\(15\\). Teams without both number \\(70 − 15\\), which is \\(55\\), and each has \\(4\\) choices of captain, so \\(55 × 4 = 220\\)."
      }
    ],
    "backward": "Earlier in this chapter selections were counted with nCr; Stage 9 Chapter 12 covers 'not' as an outcome; counting the not-case is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d8-A",
        "description": "Chose \\(55\\) plans",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted the allowed teams, \\(70 − 15\\), which is \\(55\\), and stopped before naming a captain.",
        "remediation": "Each team has \\(4\\) possible captains, so \\(55 × 4 = 220\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d8-B",
        "description": "Chose \\(280\\) plans",
        "rootCause": "Counting Off-By-One — Counted every team, \\(8C4\\) = \\(70\\), and named a captain, \\(70 × 4 = 280\\), ignoring the rule about P and Q.",
        "remediation": "The teams with both must go first, so \\(70 − 15\\), which is \\(55\\), and \\(55 × 4 = 220\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d8-C",
        "description": "Chose \\(60\\) plans",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted the plans where P and Q are both on the team, \\(15 × 4 = 60\\), which is the opposite of what is asked.",
        "remediation": "Those teams are removed first, so \\(70 − 15\\), which is \\(55\\), and \\(55 × 4 = 220\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "Which line contains the first mistake? A learner counts the shelf arrangements of \\(6\\) different books when P must be first and Q and R must stay together. Line \\(1\\): P first leaves \\(5\\) of the \\(6\\) books to arrange Line \\(2\\): The block QR and the other \\(3\\) books make \\(3\\) objects, so \\(3\\)! = \\(6\\) Line \\(3\\): Q and R swap inside the block in \\(2\\)! = \\(2\\) ways Line \\(4\\): Total \\(6 × 2 = 12\\)",
    "options": [
      {
        "text": "Line \\(1\\) (P first leaves \\(5\\) of the \\(6\\) books to arrange)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (P first leaves \\(5\\) of the \\(6\\) books to arrange). Checked it: with P fixed first, \\(5\\) books are left to arrange, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-OTHER:d9-A"
      },
      {
        "text": "Line \\(3\\) (Q and R swap inside the block in \\(2\\)! = \\(2\\) ways)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Q and R swap inside the block in \\(2\\)! = \\(2\\) ways). Checked it: two books in a block can be ordered in \\(2 × 1 = 2\\) ways whatever the outside count is, so Line \\(3\\) is correct.",
        "misconceptionId": "G8-OVERLAP:d9-B"
      },
      {
        "text": "Line \\(4\\) (Total \\(6 × 2 = 12\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Total \\(6 × 2 = 12\\)). Placed the mistake one line late: \\(6 × 2 = 12\\) is a correct product of Lines \\(2\\) and \\(3\\), so the slip was already made in Line \\(2\\).",
        "misconceptionId": "G8-ARITH:d9-C"
      },
      {
        "text": "Line \\(2\\) (The block QR and the other \\(3\\) books make \\(3\\) objects, so \\(3\\)! = \\(6\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) counts the block and the other \\(3\\) books as \\(3\\) objects, but the block is \\(1\\) object and the other \\(3\\) books are \\(3\\) more, so there are \\(4\\) objects, and \\(4\\)! = \\(24\\). Line \\(2\\) is the first mistake, and the total should be \\(24 × 2 = 48\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d9-A",
        "description": "Chose Line \\(1\\) (P first leaves \\(5\\) of the \\(6\\) books to arrange)",
        "rootCause": "Not Yet Grouped (Grade 8) — Checked it: with P fixed first, \\(5\\) books are left to arrange, so Line \\(1\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OVERLAP:d9-B",
        "description": "Chose Line \\(3\\) (Q and R swap inside the block in \\(2\\)! = \\(2\\) ways)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Checked it: two books in a block can be ordered in \\(2 × 1 = 2\\) ways whatever the outside count is, so Line \\(3\\) is correct.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-ARITH:d9-C",
        "description": "Chose Line \\(4\\) (Total \\(6 × 2 = 12\\))",
        "rootCause": "Computation Error — Placed the mistake one line late: \\(6 × 2 = 12\\) is a correct product of Lines \\(2\\) and \\(3\\), so the slip was already made in Line \\(2\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A club has \\(4\\) members. On each of \\(9\\) days, \\(3\\) members are chosen to tidy the hall, and the same \\(3\\) may be chosen on more than one day. Which ONE statement must be true?",
    "options": [
      {
        "text": "Some group of \\(3\\) was chosen on at least \\(4\\) days",
        "correct": false,
        "feedback": "Chose Some group of \\(3\\) was chosen on at least \\(4\\) days. Added one more to the forced share; \\(4 × 2 + 1 = 9\\) days put one group on \\(3\\) days, and the split \\(3 + 2 + 2 + 2 = 9\\) has no group chosen on more than \\(3\\) days, so \\(4\\) is not forced.",
        "misconceptionId": "G8-SPLIT:d10-A"
      },
      {
        "text": "Every possible group of \\(3\\) was chosen on at least \\(1\\) day",
        "correct": false,
        "feedback": "Chose Every possible group of \\(3\\) was chosen on at least \\(1\\) day. Assumed that \\(9\\) days are enough to use all \\(4\\) groups; the same group can be chosen every day, \\(9 + 0 + 0 + 0 = 9\\), leaving \\(3\\) groups unused, so this is only possible.",
        "misconceptionId": "G8-INCOMPLETE:d10-B"
      },
      {
        "text": "Some group of \\(3\\) was chosen on at least \\(3\\) days",
        "correct": true,
        "feedback": "Correct. Choosing \\(3\\) of \\(4\\) members leaves out one, so \\(4C3\\) = \\(4\\) groups. If no group had more than \\(2\\) days, there would be at most \\(4 × 2 = 8\\) days, but there are \\(9\\), so some group is chosen on at least \\(3\\) days."
      },
      {
        "text": "Some group of \\(3\\) was chosen on exactly \\(3\\) days",
        "correct": false,
        "feedback": "Chose Some group of \\(3\\) was chosen on exactly \\(3\\) days. Accepted a statement that fits the split \\(3 + 3 + 3 + 0 = 9\\); it fails for \\(9 + 0 + 0 + 0 = 9\\), where no group is chosen on exactly \\(3\\) days, so it is not forced.",
        "misconceptionId": "G8-ALWAYSTRUE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SPLIT:d10-A",
        "description": "Chose Some group of \\(3\\) was chosen on at least \\(4\\) days",
        "rootCause": "Partial Product Missed or Misplaced — Added one more to the forced share; \\(4 × 2 + 1 = 9\\) days put one group on \\(3\\) days, and the split \\(3 + 2 + 2 + 2 = 9\\) has no group chosen on more than \\(3\\) days, so \\(4\\) is not forced.",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d10-B",
        "description": "Chose Every possible group of \\(3\\) was chosen on at least \\(1\\) day",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Assumed that \\(9\\) days are enough to use all \\(4\\) groups; the same group can be chosen every day, \\(9 + 0 + 0 + 0 = 9\\), leaving \\(3\\) groups unused, so this is only possible.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d10-D",
        "description": "Chose Some group of \\(3\\) was chosen on exactly \\(3\\) days",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted a statement that fits the split \\(3 + 3 + 3 + 0 = 9\\); it fails for \\(9 + 0 + 0 + 0 = 9\\), where no group is chosen on exactly \\(3\\) days, so it is not forced.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A team of \\(4\\) is chosen from \\(3\\) teachers, \\(4\\) parents and \\(5\\) students, and it must have at least one from each group. How many different teams are there?",
    "options": [
      {
        "text": "\\(270\\) teams",
        "correct": true,
        "feedback": "Correct. One from each group fills \\(3\\) places, and the extra member decides the case. Two teachers: \\(3C2\\) = \\(3\\), so \\(3 × 4 × 5 = 60\\). Two parents: \\(4C2\\) = \\(6\\), so \\(3 × 6 × 5 = 90\\). Two students: \\(5C2\\) = \\(10\\), so \\(3 × 4 × 10 = 120\\). The cases are separate, so \\(60\\), \\(90\\) and \\(120\\) make \\(270\\)."
      },
      {
        "text": "\\(540\\) teams",
        "correct": false,
        "feedback": "Chose \\(540\\) teams. Multiplied \\(3 × 4 × 5 = 60\\) for one from each group and then \\(60 × 9 = 540\\) for anyone as the fourth member. Each team is reached twice that way, since either of its two same-group members could be the extra one, so \\(540 ÷ 2 = 270\\).",
        "misconceptionId": "G8-MUSTMAY:d11-B"
      },
      {
        "text": "\\(495\\) teams",
        "correct": false,
        "feedback": "Chose \\(495\\) teams. Chose any \\(4\\) of the \\(12\\) people, \\(12C4\\) = \\(495\\), and ignored the rule about each group. Teams that miss a group break the rule, so only the cases with one from each group count.",
        "misconceptionId": "G8-CONDITION:d11-C"
      },
      {
        "text": "\\(120\\) teams",
        "correct": false,
        "feedback": "Chose \\(120\\) teams. Counted only the case with two students, \\(3 × 4 × 10 = 120\\), and left out the cases with two teachers and two parents. Each of the three cases counts, so \\(60\\), \\(90\\) and \\(120\\) are added.",
        "misconceptionId": "G8-CASEWORK:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MUSTMAY:d11-B",
        "description": "Chose \\(540\\) teams",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Multiplied \\(3 × 4 × 5 = 60\\) for one from each group and then \\(60 × 9 = 540\\) for anyone as the fourth member.",
        "remediation": "Each team is reached twice that way, since either of its two same-group members could be the extra one, so \\(540 ÷ 2 = 270\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d11-C",
        "description": "Chose \\(495\\) teams",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Chose any \\(4\\) of the \\(12\\) people, \\(12C4\\) = \\(495\\), and ignored the rule about each group.",
        "remediation": "Teams that miss a group break the rule, so only the cases with one from each group count."
      },
      {
        "misconceptionId": "G8-CASEWORK:d11-D",
        "description": "Chose \\(120\\) teams",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the case with two students, \\(3 × 4 × 10 = 120\\), and left out the cases with two teachers and two parents.",
        "remediation": "Each of the three cases counts, so \\(60\\), \\(90\\) and \\(120\\) are added."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A quiz panel of \\(4\\) is chosen from \\(6\\) teachers and \\(4\\) pupils. It must have at least \\(2\\) pupils. How many panels are possible?",
    "options": [
      {
        "text": "\\(130\\) panels",
        "correct": false,
        "feedback": "Chose \\(130\\) panels. Took away only the panels with exactly \\(1\\) pupil, \\(210\\) minus \\(80\\) is \\(130\\), and forgot the panels with no pupil. Take away both: \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\).",
        "misconceptionId": "G8-ATLEAST:d12-A"
      },
      {
        "text": "\\(115\\) panels",
        "correct": true,
        "feedback": "Correct. All the panels: \\(10C4\\) = \\(210\\). No pupil: \\(6C4\\) = \\(15\\). Exactly \\(1\\) pupil: \\(4C1\\) = \\(4\\) and \\(6C3\\) = \\(20\\), so \\(4 × 20 = 80\\). At least \\(2\\) pupils is everything else: \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\), so \\(115\\) panels."
      },
      {
        "text": "\\(168\\) panels",
        "correct": false,
        "feedback": "Chose \\(168\\) panels. Chose \\(2\\) pupils in \\(4C2\\) = \\(6\\) ways and then any \\(2\\) of the other \\(8\\) people, \\(8C2\\) = \\(28\\), so \\(6 × 28 = 168\\). A panel with \\(3\\) or \\(4\\) pupils is counted more than once. The complement gives \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\).",
        "misconceptionId": "G8-COMPLEMENT:d12-C"
      },
      {
        "text": "\\(195\\) panels",
        "correct": false,
        "feedback": "Chose \\(195\\) panels. Took away only the panels with no pupil, \\(210\\) minus \\(15\\) is \\(195\\), and forgot the panels with exactly \\(1\\) pupil. Take away both: \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\).",
        "misconceptionId": "G8-ATLEAST:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d12-A",
        "description": "Chose \\(130\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took away only the panels with exactly \\(1\\) pupil, \\(210\\) minus \\(80\\) is \\(130\\), and forgot the panels with no pupil.",
        "remediation": "Take away both: \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d12-C",
        "description": "Chose \\(168\\) panels",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose \\(2\\) pupils in \\(4C2\\) = \\(6\\) ways and then any \\(2\\) of the other \\(8\\) people, \\(8C2\\) = \\(28\\), so \\(6 × 28 = 168\\).",
        "remediation": "A panel with \\(3\\) or \\(4\\) pupils is counted more than once. The complement gives \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d12-D",
        "description": "Chose \\(195\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took away only the panels with no pupil, \\(210\\) minus \\(15\\) is \\(195\\), and forgot the panels with exactly \\(1\\) pupil.",
        "remediation": "Take away both: \\(210\\) minus \\(15\\) minus \\(80\\) is \\(115\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A meal is a main and then side dishes. There are \\(3\\) fish mains and \\(2\\) veg mains. A fish main comes with \\(2\\) sides chosen from \\(5\\), and a veg main with \\(3\\) sides chosen from \\(4\\). How many different meals are there?",
    "options": [
      {
        "text": "\\(30\\) meals",
        "correct": false,
        "feedback": "Chose \\(30\\) meals. Counted only the fish case, \\(3 × 10 = 30\\), and left out the veg mains. The veg case adds \\(2 × 4 = 8\\), so the total is \\(30 + 8\\), which is \\(38\\).",
        "misconceptionId": "G8-CASEWORK:d13-A"
      },
      {
        "text": "\\(14\\) meals",
        "correct": false,
        "feedback": "Chose \\(14\\) meals. Added the two side counts, \\(10 + 4\\), which is \\(14\\), and forgot to multiply each by its number of mains. The cases are \\(3 × 10 = 30\\) and \\(2 × 4 = 8\\), so \\(38\\).",
        "misconceptionId": "G8-PRODRULE:d13-B"
      },
      {
        "text": "\\(38\\) meals",
        "correct": true,
        "feedback": "Correct. Fish: \\(5C2\\) = \\(10\\) side choices, so \\(3 × 10 = 30\\). Veg: \\(4C3\\) = \\(4\\) side choices, so \\(2 × 4 = 8\\). Then \\(30 + 8\\), which is \\(38\\)."
      },
      {
        "text": "\\(50\\) meals",
        "correct": false,
        "feedback": "Chose \\(50\\) meals. Gave all \\(5\\) mains \\((3 + 2)\\) the fish side count, \\(5 × 10 = 50\\), as if every main had the same number of side choices. A veg main has only \\(4\\), so \\(3 × 10 + 2 × 4\\), which is \\(38\\).",
        "misconceptionId": "G8-INCOMPLETE:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d13-A",
        "description": "Chose \\(30\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the fish case, \\(3 × 10 = 30\\), and left out the veg mains.",
        "remediation": "The veg case adds \\(2 × 4 = 8\\), so the total is \\(30 + 8\\), which is \\(38\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:d13-B",
        "description": "Chose \\(14\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the two side counts, \\(10 + 4\\), which is \\(14\\), and forgot to multiply each by its number of mains.",
        "remediation": "The cases are \\(3 × 10 = 30\\) and \\(2 × 4 = 8\\), so \\(38\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d13-D",
        "description": "Chose \\(50\\) meals",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave all \\(5\\) mains \\((3 + 2)\\) the fish side count, \\(5 × 10 = 50\\), as if every main had the same number of side choices.",
        "remediation": "A veg main has only \\(4\\), so \\(3 × 10 + 2 × 4\\), which is \\(38\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A \\(1\\) by \\(8\\) strip is tiled with identical \\(1\\) by \\(1\\) and identical \\(1\\) by \\(2\\) tiles, and no tile may cross the line between cell \\(3\\) and cell \\(4\\). Tilings differ if the arrangement differs. How many tilings are there?",
    "options": [
      {
        "text": "\\(34\\) tilings",
        "correct": false,
        "feedback": "Chose \\(34\\) tilings. Counted every tiling of the whole \\(1\\) by \\(8\\) strip, \\(13 + 21\\), which is \\(34\\), and ignored the line that no tile may cross. The line splits the strip into \\(1\\) by \\(3\\) and \\(1\\) by \\(5\\) parts, so \\(3 × 8 = 24\\).",
        "misconceptionId": "G8-CONDITION:d14-A"
      },
      {
        "text": "\\(24\\) tilings",
        "correct": true,
        "feedback": "Correct. A \\(1\\) by \\(1\\) strip has \\(1\\) tiling and a \\(1\\) by \\(2\\) strip has \\(2\\), and each next count is the sum of the two before it: \\(1 + 2\\), which is \\(3\\), \\(2 + 3\\), which is \\(5\\), \\(3 + 5\\), which is \\(8\\). The \\(1\\) by \\(3\\) part has \\(3\\) tilings, the \\(1\\) by \\(5\\) part has \\(8\\), and the parts are independent, so \\(3 × 8 = 24\\)."
      },
      {
        "text": "\\(11\\) tilings",
        "correct": false,
        "feedback": "Chose \\(11\\) tilings. Added the counts of the two parts, \\(3 + 8\\), which is \\(11\\), instead of multiplying. Each tiling of the left part goes with each tiling of the right part, so \\(3 × 8 = 24\\).",
        "misconceptionId": "G8-OPSWAP:d14-C"
      },
      {
        "text": "\\(15\\) tilings",
        "correct": false,
        "feedback": "Chose \\(15\\) tilings. Took the right part as a \\(1\\) by \\(4\\) strip with \\(5\\) tilings, so \\(3 × 5 = 15\\), one cell short. The right part runs from cell \\(4\\) to cell \\(8\\), so it is \\(5\\) cells long with \\(8\\) tilings, so \\(3 × 8 = 24\\).",
        "misconceptionId": "G8-OTHER:d14-D"
      }
    ],
    "backward": "Earlier in this chapter the rule of product was used for independent stages; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d14-A",
        "description": "Chose \\(34\\) tilings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every tiling of the whole \\(1\\) by \\(8\\) strip, \\(13 + 21\\), which is \\(34\\), and ignored the line that no tile may cross.",
        "remediation": "The line splits the strip into \\(1\\) by \\(3\\) and \\(1\\) by \\(5\\) parts, so \\(3 × 8 = 24\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d14-C",
        "description": "Chose \\(11\\) tilings",
        "rootCause": "Wrong Operation Substituted — Added the counts of the two parts, \\(3 + 8\\), which is \\(11\\), instead of multiplying.",
        "remediation": "Each tiling of the left part goes with each tiling of the right part, so \\(3 × 8 = 24\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d14-D",
        "description": "Chose \\(15\\) tilings",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the right part as a \\(1\\) by \\(4\\) strip with \\(5\\) tilings, so \\(3 × 5 = 15\\), one cell short.",
        "remediation": "The right part runs from cell \\(4\\) to cell \\(8\\), so it is \\(5\\) cells long with \\(8\\) tilings, so \\(3 × 8 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "The digits \\(1\\), \\(1\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) are each used once to make a \\(7\\)-digit number. How many different arrangements of these digits give an even number?",
    "options": [
      {
        "text": "\\(240\\) arrangements",
        "correct": true,
        "feedback": "Correct. An even number ends in \\(2\\) or \\(4\\), so there are \\(2\\) choices for the last digit. The other \\(6\\) digits include three 1s, so \\(6\\)! = \\(720\\) and \\(720 ÷ 6 = 120\\) arrangements for each ending. Then \\(2 × 120 = 240\\), which gives \\(240\\) arrangements."
      },
      {
        "text": "\\(840\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(840\\) arrangements. Divided \\(7\\)! = \\(5\\,040\\) by \\(3\\)! = \\(6\\) to get \\(840\\), handling the three 1s correctly but ignoring that an even number must end in \\(2\\) or \\(4\\).",
        "misconceptionId": "G8-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(120\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(120\\) arrangements. Counted one even ending only, \\(720 ÷ 6 = 120\\), but the number may end in \\(2\\) or \\(4\\), so there are \\(2\\) cases. The right working is \\(2 × 120 = 240\\).",
        "misconceptionId": "G8-CASEWORK:d15-C"
      },
      {
        "text": "\\(1\\,440\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(1\\,440\\) arrangements. Multiplied \\(2 × 720 = 1\\,440\\) for the two endings, but did not divide by \\(3\\)! = \\(6\\) for the three identical 1s. The right working is \\(2 × 120 = 240\\).",
        "misconceptionId": "G8-OTHER:d15-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1 covers divisibility tests, so an even number ends in an even digit; counting the arrangements is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d15-B",
        "description": "Chose \\(840\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(7\\)! = \\(5\\,040\\) by \\(3\\)! = \\(6\\) to get \\(840\\), handling the three 1s correctly but ignoring that an even number must end in \\(2\\) or \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-CASEWORK:d15-C",
        "description": "Chose \\(120\\) arrangements",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted one even ending only, \\(720 ÷ 6 = 120\\), but the number may end in \\(2\\) or \\(4\\), so there are \\(2\\) cases.",
        "remediation": "The right working is \\(2 × 120 = 240\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d15-D",
        "description": "Chose \\(1\\,440\\) arrangements",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(2 × 720 = 1\\,440\\) for the two endings, but did not divide by \\(3\\)! = \\(6\\) for the three identical 1s.",
        "remediation": "The right working is \\(2 × 120 = 240\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Each of \\(22\\) pupils picks a favourite team of \\(3\\) players chosen from \\(4\\) players, and any team may be picked by any number of pupils. What is the largest possible number of pupils who pick the least popular team?",
    "options": [
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Divided \\(22\\) by the \\(4\\) possible teams and rounded up, since \\(4 × 5 + 2 = 22\\); the least popular team cannot have the rounded-up share, because \\(4\\) teams of \\(6\\) pupils would need \\(4 × 6 = 24\\) pupils, more than \\(22\\).",
        "misconceptionId": "G8-COMPARE:d16-A"
      },
      {
        "text": "\\(7\\) pupils",
        "correct": false,
        "feedback": "Chose \\(7\\) pupils. Divided \\(22\\) by the \\(3\\) players in a team, \\(3 × 7 + 1 = 22\\), instead of by the number of possible teams; choosing \\(3\\) of \\(4\\) players gives \\(4C3\\) = \\(4\\) teams, so \\(4 × 5 + 2 = 22\\) and the least popular team has at most \\(5\\).",
        "misconceptionId": "G8-ATLEAST:d16-B"
      },
      {
        "text": "\\(2\\) pupils",
        "correct": false,
        "feedback": "Chose \\(2\\) pupils. Took the remainder \\(2\\) from \\(4 × 5 + 2 = 22\\) as the answer; the remainder only says how many teams can have an extra pupil, and every team can have \\(5\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(5\\) pupils",
        "correct": true,
        "feedback": "Correct. Choosing \\(3\\) of \\(4\\) players leaves one out, so \\(4C3\\) = \\(4\\) teams. Sharing the pupils as evenly as possible gives \\(4 × 5 + 2 = 22\\), so the least popular team has at most \\(5\\) pupils; for example \\(5\\), \\(5\\), \\(6\\) and \\(6\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d16-A",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Values Not Actually Compared — Divided \\(22\\) by the \\(4\\) possible teams and rounded up, since \\(4 × 5 + 2 = 22\\); the least popular team cannot have the rounded-up share, because \\(4\\) teams of \\(6\\) pupils would need \\(4 × 6 = 24\\) pupils, more than \\(22\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-ATLEAST:d16-B",
        "description": "Chose \\(7\\) pupils",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Divided \\(22\\) by the \\(3\\) players in a team, \\(3 × 7 + 1 = 22\\), instead of by the number of possible teams; choosing \\(3\\) of \\(4\\) players gives \\(4C3\\) = \\(4\\) teams, so \\(4 × 5 + 2 = 22\\) and the least popular team has at most \\(5\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-C",
        "description": "Chose \\(2\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the remainder \\(2\\) from \\(4 × 5 + 2 = 22\\) as the answer; the remainder only says how many teams can have an extra pupil, and every team can have \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A team of \\(3\\) is chosen from \\(5\\) girls and \\(4\\) boys, and it must have at least one boy. A worked count uses the complement. Which line contains the first mistake? Line \\(1\\): All teams: \\(9C3\\) = \\(84\\) Line \\(2\\): Teams with no boy: \\(5 × 4 × 3 = 60\\) Line \\(3\\): Teams with a boy: \\(84 − 60\\) gives \\(24\\) Line \\(4\\): So there are \\(24\\) teams",
    "options": [
      {
        "text": "Line \\(2\\) (Teams with no boy: \\(5 × 4 × 3 = 60\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) multiplies \\(5 × 4 × 3 = 60\\), which counts ordered picks, but a team has no order. The teams with no boy are \\(5C3\\) = \\(10\\), so Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(1\\) (All teams: \\(9C3\\) = \\(84\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (All teams: \\(9C3\\) = \\(84\\)). Rechecked \\(9 × 8 × 7 = 504\\) and \\(504 ÷ 6 = 84\\), so Line \\(1\\) is right. The first mistake comes later, in how the teams with no boy are counted.",
        "misconceptionId": "G8-STEP:d17-B"
      },
      {
        "text": "Line \\(3\\) (Teams with a boy: \\(84 − 60\\) gives \\(24\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Teams with a boy: \\(84 − 60\\) gives \\(24\\)). Rechecked the subtraction, which is right for the \\(60\\) above it. The slip is one line earlier, since \\(60\\) should be \\(10\\) and the later lines only carry that slip forward.",
        "misconceptionId": "G8-WORKBACK:d17-C"
      },
      {
        "text": "Line \\(4\\) (So there are \\(24\\) teams)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So there are \\(24\\) teams). Checked that Line \\(4\\) repeats the \\(24\\) from Line \\(3\\), which it does. The first wrong value is the \\(60\\) in Line \\(2\\), so Line \\(4\\) is not the first mistake.",
        "misconceptionId": "G8-REPEATRULE:d17-D"
      }
    ],
    "backward": "Earlier in this chapter order was divided out of ordered picks; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d17-B",
        "description": "Chose Line \\(1\\) (All teams: \\(9C3\\) = \\(84\\))",
        "rootCause": "Error Location Misidentified — Rechecked \\(9 × 8 × 7 = 504\\) and \\(504 ÷ 6 = 84\\), so Line \\(1\\) is right.",
        "remediation": "The first mistake comes later, in how the teams with no boy are counted."
      },
      {
        "misconceptionId": "G8-WORKBACK:d17-C",
        "description": "Chose Line \\(3\\) (Teams with a boy: \\(84 − 60\\) gives \\(24\\))",
        "rootCause": "Inverse Operation Not Used When Working Back — Rechecked the subtraction, which is right for the \\(60\\) above it.",
        "remediation": "The slip is one line earlier, since \\(60\\) should be \\(10\\) and the later lines only carry that slip forward."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d17-D",
        "description": "Chose Line \\(4\\) (So there are \\(24\\) teams)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Checked that Line \\(4\\) repeats the \\(24\\) from Line \\(3\\), which it does.",
        "remediation": "The first wrong value is the \\(60\\) in Line \\(2\\), so Line \\(4\\) is not the first mistake."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which line contains the first mistake? How many \\(3\\)-digit numbers from the digits \\(1\\) to \\(6\\), with no digit repeated, are NOT multiples of \\(5\\)? Line \\(1\\): All numbers: \\(6 × 5 × 4 = 120\\). Line \\(2\\): Multiples of \\(5\\) end in \\(5\\), so \\(6 × 5 × 1 = 30\\). Line \\(3\\): Not multiples of \\(5\\): \\(120\\) minus \\(30\\) is \\(90\\). Line \\(4\\): Check: \\(90\\) plus \\(30\\) is \\(120\\).",
    "options": [
      {
        "text": "Line \\(1\\) (All numbers: \\(6 × 5 × 4 = 120\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (All numbers: \\(6 × 5 × 4 = 120\\)). Checked the total, and \\(6 × 5 × 4 = 120\\) is correct for \\(3\\) places with no repeat, so Line \\(1\\) is right and the mistake comes later.",
        "misconceptionId": "G8-REPEATRULE:d18-A"
      },
      {
        "text": "Line \\(3\\) (Not multiples of \\(5\\): \\(120\\) minus \\(30\\) is \\(90\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Not multiples of \\(5\\): \\(120\\) minus \\(30\\) is \\(90\\)). Placed the mistake one line late. \\(120\\) minus \\(30\\) is \\(90\\) follows correctly from Line \\(2\\), so the error is already in Line \\(2\\).",
        "misconceptionId": "G8-REPEATRULE:d18-B"
      },
      {
        "text": "Line \\(4\\) (Check: \\(90\\) plus \\(30\\) is \\(120\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Check: \\(90\\) plus \\(30\\) is \\(120\\)). Trusted the check because \\(90\\) plus \\(30\\) is \\(120\\) is true, but the check only adds back the numbers from Line \\(2\\), so it cannot find the error in Line \\(2\\).",
        "misconceptionId": "G8-ALWAYSTRUE:d18-C"
      },
      {
        "text": "Line \\(2\\) (Multiples of \\(5\\) end in \\(5\\), so \\(6 × 5 × 1 = 30\\))",
        "correct": true,
        "feedback": "Correct. The last place is fixed as \\(5\\), so the first two places use the \\(5\\) remaining digits: \\(5 × 4 × 1 = 20\\), not \\(6 × 5 × 1 = 30\\). Line \\(2\\) lets the \\(5\\) be used again. Then \\(120\\) minus \\(20\\) is \\(100\\), so \\(100\\) numbers are not multiples of \\(5\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d18-A",
        "description": "Chose Line \\(1\\) (All numbers: \\(6 × 5 × 4 = 120\\))",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Checked the total, and \\(6 × 5 × 4 = 120\\) is correct for \\(3\\) places with no repeat, so Line \\(1\\) is right and the mistake comes later.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d18-B",
        "description": "Chose Line \\(3\\) (Not multiples of \\(5\\): \\(120\\) minus \\(30\\) is \\(90\\))",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Placed the mistake one line late.",
        "remediation": "\\(120\\) minus \\(30\\) is \\(90\\) follows correctly from Line \\(2\\), so the error is already in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d18-C",
        "description": "Chose Line \\(4\\) (Check: \\(90\\) plus \\(30\\) is \\(120\\))",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the check because \\(90\\) plus \\(30\\) is \\(120\\) is true, but the check only adds back the numbers from Line \\(2\\), so it cannot find the error in Line \\(2\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "Four different digits from \\(1\\) to \\(6\\) make a \\(4\\)-digit number that is divisible by \\(5\\). In how many of these numbers do the digits \\(1\\) and \\(2\\) sit next to each other?",
    "options": [
      {
        "text": "\\(18\\) numbers",
        "correct": false,
        "feedback": "Chose \\(18\\) numbers. Let the pair start in \\(3\\) places, \\(3 × 2 × 3 = 18\\), though one start would cover the last place, which must hold \\(5\\). Only \\(2\\) starts fit, so \\(2 × 2 × 3 = 12\\).",
        "misconceptionId": "G8-PROBTOTAL:d19-A"
      },
      {
        "text": "\\(12\\) numbers",
        "correct": true,
        "feedback": "Correct. Divisible by \\(5\\) means the last digit is \\(5\\). The pair \\(1\\), \\(2\\) can start in \\(2\\) of the first \\(3\\) places and be ordered \\(2\\) ways. The last free place takes \\(3\\) of the digits left, so \\(2 × 2 × 3 = 12\\)."
      },
      {
        "text": "\\(72\\) numbers",
        "correct": false,
        "feedback": "Chose \\(72\\) numbers. Ignored the divisibility test and counted every number with \\(1\\) and \\(2\\) together, \\(3 × 2 × 4 × 3 = 72\\). The last digit must be \\(5\\), so \\(2 × 2 × 3 = 12\\).",
        "misconceptionId": "G8-CONDITION:d19-C"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted the pair in one order only, \\(2 × 3 = 6\\), and forgot that it can be \\(12\\) or \\(21\\). With \\(2\\) orders the count is \\(2 × 2 × 3 = 12\\).",
        "misconceptionId": "G8-ORDERMATTERS:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:d19-A",
        "description": "Chose \\(18\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Let the pair start in \\(3\\) places, \\(3 × 2 × 3 = 18\\), though one start would cover the last place, which must hold \\(5\\).",
        "remediation": "Only \\(2\\) starts fit, so \\(2 × 2 × 3 = 12\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d19-C",
        "description": "Chose \\(72\\) numbers",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the divisibility test and counted every number with \\(1\\) and \\(2\\) together, \\(3 × 2 × 4 × 3 = 72\\).",
        "remediation": "The last digit must be \\(5\\), so \\(2 × 2 × 3 = 12\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d19-D",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the pair in one order only, \\(2 × 3 = 6\\), and forgot that it can be \\(12\\) or \\(21\\).",
        "remediation": "With \\(2\\) orders the count is \\(2 × 2 × 3 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "\\(6\\) different cards are put into a red box and a blue box, and each box gets at least \\(2\\) cards. How many plans are there?",
    "options": [
      {
        "text": "\\(64\\) plans",
        "correct": false,
        "feedback": "Chose \\(64\\) plans. Put each of the \\(6\\) cards in either box, \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\), and ignored that every box needs at least \\(2\\) cards. The red box holds \\(2\\), \\(3\\) or \\(4\\) cards, so \\(15 + 20 + 15\\), which is \\(50\\).",
        "misconceptionId": "G8-CONDITION:d20-A"
      },
      {
        "text": "\\(25\\) plans",
        "correct": false,
        "feedback": "Chose \\(25\\) plans. Divided the \\(50\\) plans by \\(2\\), \\(50 ÷ 2 = 25\\), as though swapping the two boxes gave the same plan. The boxes have different colours, so swapping them is a new plan and \\(15 + 20 + 15\\), which is \\(50\\).",
        "misconceptionId": "G8-SWAP:d20-B"
      },
      {
        "text": "\\(50\\) plans",
        "correct": true,
        "feedback": "Correct. The red box holds \\(2\\), \\(3\\) or \\(4\\) cards and the blue box gets the rest. Choosing the red cards gives \\(6C2\\) = \\(15\\), \\(6C3\\) = \\(20\\) and \\(6C4\\) = \\(15\\). The cases are separate, so \\(15 + 20 + 15\\), which is \\(50\\)."
      },
      {
        "text": "\\(35\\) plans",
        "correct": false,
        "feedback": "Chose \\(35\\) plans. Added the cases with \\(2\\) and \\(3\\) red cards, \\(15 + 20\\), which is \\(35\\), and left out the case with \\(4\\) red cards. Red with \\(4\\) cards leaves \\(2\\) for blue and gives \\(6C4\\) = \\(15\\), so \\(15 + 20 + 15\\), which is \\(50\\).",
        "misconceptionId": "G8-CASEWORK:d20-D"
      }
    ],
    "backward": "Earlier in this chapter selections were counted with nCr; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d20-A",
        "description": "Chose \\(64\\) plans",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Put each of the \\(6\\) cards in either box, \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\), and ignored that every box needs at least \\(2\\) cards.",
        "remediation": "The red box holds \\(2\\), \\(3\\) or \\(4\\) cards, so \\(15 + 20 + 15\\), which is \\(50\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d20-B",
        "description": "Chose \\(25\\) plans",
        "rootCause": "Values Swapped (Order Confused) — Divided the \\(50\\) plans by \\(2\\), \\(50 ÷ 2 = 25\\), as though swapping the two boxes gave the same plan.",
        "remediation": "The boxes have different colours, so swapping them is a new plan and \\(15 + 20 + 15\\), which is \\(50\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d20-D",
        "description": "Chose \\(35\\) plans",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the cases with \\(2\\) and \\(3\\) red cards, \\(15 + 20\\), which is \\(35\\), and left out the case with \\(4\\) red cards.",
        "remediation": "Red with \\(4\\) cards leaves \\(2\\) for blue and gives \\(6C4\\) = \\(15\\), so \\(15 + 20 + 15\\), which is \\(50\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A coach picks \\(5\\) of \\(7\\) players to stand in a row for a photo. Asha and Ben are both picked, and they must NOT stand next to each other. How many different photos are possible?",
    "options": [
      {
        "text": "\\(480\\) photos",
        "correct": false,
        "feedback": "Chose \\(480\\) photos. Multiplied \\(10 × 48 = 480\\), using the photos with Asha and Ben together, but they must NOT be together, so \\(48\\) is taken away from \\(120\\) first.",
        "misconceptionId": "G8-OTHER:d21-A"
      },
      {
        "text": "\\(720\\) photos",
        "correct": true,
        "feedback": "Correct. Asha and Ben are picked, so \\(3\\) more players are chosen from the other \\(5\\): \\(5C3\\) = \\(10\\) ways. The \\(5\\) picked players stand in \\(5\\)! = \\(120\\) ways; with Asha and Ben together there are \\(4\\)! × \\(2 = 48\\). Taking \\(48\\) from \\(120\\) leaves \\(72\\), so \\(10 × 72 = 720\\), which gives \\(720\\) photos."
      },
      {
        "text": "\\(960\\) photos",
        "correct": false,
        "feedback": "Chose \\(960\\) photos. Took the block count \\(24\\) from \\(120\\) to get \\(96\\) and then \\(10 × 96 = 960\\), but Asha and Ben can swap inside the block, so the together count is \\(24 × 2 = 48\\).",
        "misconceptionId": "G8-SWAP:d21-C"
      },
      {
        "text": "\\(1\\,200\\) photos",
        "correct": false,
        "feedback": "Chose \\(1\\,200\\) photos. Multiplied \\(10 × 120 = 1\\,200\\), ignoring that Asha and Ben must not stand next to each other.",
        "misconceptionId": "G8-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d21-A",
        "description": "Chose \\(480\\) photos",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(10 × 48 = 480\\), using the photos with Asha and Ben together, but they must NOT be together, so \\(48\\) is taken away from \\(120\\) first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-SWAP:d21-C",
        "description": "Chose \\(960\\) photos",
        "rootCause": "Values Swapped (Order Confused) — Took the block count \\(24\\) from \\(120\\) to get \\(96\\) and then \\(10 × 96 = 960\\), but Asha and Ben can swap inside the block, so the together count is \\(24 × 2 = 48\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d21-D",
        "description": "Chose \\(1\\,200\\) photos",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(10 × 120 = 1\\,200\\), ignoring that Asha and Ben must not stand next to each other.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "How many whole numbers from \\(10\\) to \\(99\\) are multiples of \\(4\\), of \\(6\\), or of both, and have an even tens digit?",
    "options": [
      {
        "text": "\\(14\\) multiples",
        "correct": true,
        "feedback": "Correct. An even tens digit means the numbers \\(20\\) to \\(29\\), \\(40\\) to \\(49\\), \\(60\\) to \\(69\\) and \\(80\\) to \\(89\\). Multiples of \\(4\\) there: \\(20\\), \\(24\\), \\(28\\), \\(40\\), \\(44\\), \\(48\\), \\(60\\), \\(64\\), \\(68\\), \\(80\\), \\(84\\), \\(88\\), which is \\(12\\). Multiples of \\(6\\): \\(24\\), \\(42\\), \\(48\\), \\(60\\), \\(66\\), \\(84\\), which is \\(6\\). In both: \\(24\\), \\(48\\), \\(60\\), \\(84\\), which is \\(4\\). So \\(12 + 6 − 4 = 14\\) multiples."
      },
      {
        "text": "\\(18\\) multiples",
        "correct": false,
        "feedback": "Chose \\(18\\) multiples. Added the multiples of \\(4\\) and of \\(6\\) that have an even tens digit, \\(12 + 6 = 18\\), without removing those counted twice; \\(24\\), \\(48\\), \\(60\\) and \\(84\\) are in both lists, so \\(18 − 4 = 14\\) multiples.",
        "misconceptionId": "G8-ORDERMATTERS:d22-B"
      },
      {
        "text": "\\(16\\) multiples",
        "correct": false,
        "feedback": "Chose \\(16\\) multiples. Multiplied \\(4 × 6 = 24\\) for the common multiples and kept only \\(24\\) and \\(48\\), \\(12 + 6 − 2 = 16\\); the numbers divisible by both are the multiples of \\(12\\), namely \\(24\\), \\(48\\), \\(60\\) and \\(84\\), so \\(12 + 6 − 4 = 14\\).",
        "misconceptionId": "G8-OVERLAP:d22-C"
      },
      {
        "text": "\\(29\\) multiples",
        "correct": false,
        "feedback": "Chose \\(29\\) multiples. Dropped the digit condition and counted every \\(2\\)-digit multiple of \\(4\\) or of \\(6\\), \\(22 + 15 − 8 = 29\\); the even tens digit keeps only \\(20\\) to \\(29\\), \\(40\\) to \\(49\\), \\(60\\) to \\(69\\) and \\(80\\) to \\(89\\), which leaves \\(14\\) multiples.",
        "misconceptionId": "G8-COUNT:d22-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to count multiples of two numbers that meet a digit condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d22-B",
        "description": "Chose \\(18\\) multiples",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the multiples of \\(4\\) and of \\(6\\) that have an even tens digit, \\(12 + 6 = 18\\), without removing those counted twice; \\(24\\), \\(48\\), \\(60\\) and \\(84\\) are in both lists, so \\(18 − 4 = 14\\) multiples.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-OVERLAP:d22-C",
        "description": "Chose \\(16\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(4 × 6 = 24\\) for the common multiples and kept only \\(24\\) and \\(48\\), \\(12 + 6 − 2 = 16\\); the numbers divisible by both are the multiples of \\(12\\), namely \\(24\\), \\(48\\), \\(60\\) and \\(84\\), so \\(12 + 6 − 4 = 14\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-COUNT:d22-D",
        "description": "Chose \\(29\\) multiples",
        "rootCause": "Counting Off-By-One — Dropped the digit condition and counted every \\(2\\)-digit multiple of \\(4\\) or of \\(6\\), \\(22 + 15 − 8 = 29\\); the even tens digit keeps only \\(20\\) to \\(29\\), \\(40\\) to \\(49\\), \\(60\\) to \\(69\\) and \\(80\\) to \\(89\\), which leaves \\(14\\) multiples.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Two boys are chosen from \\(5\\) boys and two girls from \\(4\\) girls. The four chosen children then stand in a row. How many different choices of children and row are there?",
    "options": [
      {
        "text": "\\(60\\) choices",
        "correct": false,
        "feedback": "Chose \\(60\\) choices. Multiplied \\(10 × 6 = 60\\) for the boys and the girls and stopped before the row. The \\(4\\) chosen children can stand in \\(4 × 3 × 2 × 1 = 24\\) orders, so \\(60 × 24 = 1\\,440\\).",
        "misconceptionId": "G8-OTHER:d23-A"
      },
      {
        "text": "\\(240\\) choices",
        "correct": false,
        "feedback": "Chose \\(240\\) choices. Counted the boys as \\(5P2\\) = \\(20\\) and the girls as \\(4P2\\) = \\(12\\), so \\(20 × 12 = 240\\), putting order into the choosing and never arranging the row. The choice of children ignores order, and the row is counted once, as \\(4\\)! = \\(24\\).",
        "misconceptionId": "G8-COUNT:d23-B"
      },
      {
        "text": "\\(1\\,440\\) choices",
        "correct": true,
        "feedback": "Correct. Boys: \\(5C2\\) = \\(10\\). Girls: \\(4C2\\) = \\(6\\). So there are \\(10 × 6 = 60\\) groups of children. The \\(4\\) chosen children stand in \\(4\\)! = \\(24\\) orders, and \\(60 × 24 = 1\\,440\\)."
      },
      {
        "text": "\\(2\\,880\\) choices",
        "correct": false,
        "feedback": "Chose \\(2\\,880\\) choices. Multiplied \\(20 × 6 × 24 = 2\\,880\\), using \\(5P2\\) = \\(20\\) for the boys, which counts the two boys in order, and then arranging the row as well. The boys are chosen without order, \\(5C2\\) = \\(10\\), so \\(10 × 6 × 24 = 1\\,440\\).",
        "misconceptionId": "G8-ORDERMATTERS:d23-D"
      }
    ],
    "backward": "Earlier in this chapter arrangements of chosen objects were counted with \\(n\\)!; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d23-A",
        "description": "Chose \\(60\\) choices",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(10 × 6 = 60\\) for the boys and the girls and stopped before the row.",
        "remediation": "The \\(4\\) chosen children can stand in \\(4 × 3 × 2 × 1 = 24\\) orders, so \\(60 × 24 = 1\\,440\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d23-B",
        "description": "Chose \\(240\\) choices",
        "rootCause": "Counting Off-By-One — Counted the boys as \\(5P2\\) = \\(20\\) and the girls as \\(4P2\\) = \\(12\\), so \\(20 × 12 = 240\\), putting order into the choosing and never arranging the row.",
        "remediation": "The choice of children ignores order, and the row is counted once, as \\(4\\)! = \\(24\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d23-D",
        "description": "Chose \\(2\\,880\\) choices",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(20 × 6 × 24 = 2\\,880\\), using \\(5P2\\) = \\(20\\) for the boys, which counts the two boys in order, and then arranging the row as well.",
        "remediation": "The boys are chosen without order, \\(5C2\\) = \\(10\\), so \\(10 × 6 × 24 = 1\\,440\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many different powers of \\(3\\) (\\(3\\), \\(9\\), \\(27\\), and so on) divide \\(14\\)!?",
    "options": [
      {
        "text": "\\(4\\) powers",
        "correct": false,
        "feedback": "Chose \\(4\\) powers. Counted only the multiples of \\(3\\) up to \\(14\\), which are \\(3\\), \\(6\\), \\(9\\), \\(12\\), so \\(4\\), and gave one factor \\(3\\) to each. But \\(9\\) holds two factors \\(3\\). Add the extra one: \\(4\\) plus \\(1\\) is \\(5\\).",
        "misconceptionId": "G8-COUNT:d24-A"
      },
      {
        "text": "\\(6\\) powers",
        "correct": false,
        "feedback": "Chose \\(6\\) powers. Added the \\(4\\) multiples of \\(3\\) and the \\(2\\) powers \\(3\\) and \\(9\\) that are at most \\(14\\), \\(4\\) plus \\(2\\) is \\(6\\), which counts factors twice. The multiples give \\(4\\) and the second factor in \\(9\\) gives \\(1\\): \\(4\\) plus \\(1\\) is \\(5\\).",
        "misconceptionId": "G8-PRODRULE:d24-B"
      },
      {
        "text": "\\(2\\) powers",
        "correct": false,
        "feedback": "Chose \\(2\\) powers. Counted the powers of \\(3\\) that are at most \\(14\\), which are \\(3\\) and \\(9\\), instead of the powers that divide \\(14\\)!. The product \\(14\\)! holds more factors \\(3\\) than the number \\(14\\) does: \\(4\\) plus \\(1\\) is \\(5\\).",
        "misconceptionId": "G8-ATLEAST:d24-C"
      },
      {
        "text": "\\(5\\) powers",
        "correct": true,
        "feedback": "Correct. Each multiple of \\(3\\) up to \\(14\\) gives a factor \\(3\\): \\(3\\), \\(6\\), \\(9\\), \\(12\\), so \\(4\\) factors. The multiple \\(9\\) gives a second factor \\(3\\): \\(1\\) more. The next power, \\(27\\), is more than \\(14\\), so it adds none. In all \\(4\\) plus \\(1\\) is \\(5\\) factors \\(3\\), so the powers \\(3\\), \\(9\\), \\(27\\), \\(81\\) and \\(243\\) divide \\(14\\)!: \\(5\\) powers."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting the prime factors of \\(n\\)!",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d24-A",
        "description": "Chose \\(4\\) powers",
        "rootCause": "Counting Off-By-One — Counted only the multiples of \\(3\\) up to \\(14\\), which are \\(3\\), \\(6\\), \\(9\\), \\(12\\), so \\(4\\), and gave one factor \\(3\\) to each.",
        "remediation": "But \\(9\\) holds two factors \\(3\\). Add the extra one: \\(4\\) plus \\(1\\) is \\(5\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:d24-B",
        "description": "Chose \\(6\\) powers",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) multiples of \\(3\\) and the \\(2\\) powers \\(3\\) and \\(9\\) that are at most \\(14\\), \\(4\\) plus \\(2\\) is \\(6\\), which counts factors twice.",
        "remediation": "The multiples give \\(4\\) and the second factor in \\(9\\) gives \\(1\\): \\(4\\) plus \\(1\\) is \\(5\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d24-C",
        "description": "Chose \\(2\\) powers",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted the powers of \\(3\\) that are at most \\(14\\), which are \\(3\\) and \\(9\\), instead of the powers that divide \\(14\\)!.",
        "remediation": "The product \\(14\\)! holds more factors \\(3\\) than the number \\(14\\) does: \\(4\\) plus \\(1\\) is \\(5\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A shop has \\(2\\) cats, \\(3\\) dogs and \\(4\\) rabbits. One pet is picked and given toys: a cat gets \\(2\\) chosen from \\(4\\), a dog \\(1\\) chosen from \\(6\\), a rabbit \\(3\\) chosen from \\(5\\). How many different pet-and-toy combinations are there?",
    "options": [
      {
        "text": "\\(54\\) combinations",
        "correct": false,
        "feedback": "Chose \\(54\\) combinations. Gave all \\(9\\) pets \\((2 + 3 + 4)\\) the same \\(6\\) toy choices, \\(9 × 6 = 54\\), as if every pet had the same number of ways. The cases are \\(12\\), \\(18\\) and \\(40\\), so \\(70\\).",
        "misconceptionId": "G8-CASEWORK:r1-A"
      },
      {
        "text": "\\(19\\) combinations",
        "correct": false,
        "feedback": "Chose \\(19\\) combinations. Used the number of toys given, not the number of ways to pick them: \\(2 × 2 + 3 × 1 + 4 × 3\\), which is \\(19\\). The ways to pick are \\(6\\), \\(6\\) and \\(10\\), so \\(12 + 18 + 40\\), which is \\(70\\).",
        "misconceptionId": "G8-WRONGQ:r1-B"
      },
      {
        "text": "\\(282\\) combinations",
        "correct": false,
        "feedback": "Chose \\(282\\) combinations. Counted the toys as ordered picks, \\(4 × 3 = 12\\) for a cat and \\(5 × 4 × 3 = 60\\) for a rabbit, so \\(24 + 18 + 240\\), which is \\(282\\). The order of toys does not matter, so the ways are \\(6\\), \\(6\\) and \\(10\\), giving \\(70\\).",
        "misconceptionId": "G8-COUNT:r1-C"
      },
      {
        "text": "\\(70\\) combinations",
        "correct": true,
        "feedback": "Correct. Cats: \\(4C2\\) = \\(6\\), so \\(2 × 6 = 12\\). Dogs: \\(6\\) ways, so \\(3 × 6 = 18\\). Rabbits: \\(5C3\\) = \\(10\\), so \\(4 × 10 = 40\\). Then \\(12 + 18 + 40\\), which is \\(70\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a dependent stage as cases whose parts are selections.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r1-A",
        "description": "Chose \\(54\\) combinations",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave all \\(9\\) pets \\((2 + 3 + 4)\\) the same \\(6\\) toy choices, \\(9 × 6 = 54\\), as if every pet had the same number of ways.",
        "remediation": "The cases are \\(12\\), \\(18\\) and \\(40\\), so \\(70\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:r1-B",
        "description": "Chose \\(19\\) combinations",
        "rootCause": "Wrong Value Reported — Used the number of toys given, not the number of ways to pick them: \\(2 × 2 + 3 × 1 + 4 × 3\\), which is \\(19\\).",
        "remediation": "The ways to pick are \\(6\\), \\(6\\) and \\(10\\), so \\(12 + 18 + 40\\), which is \\(70\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r1-C",
        "description": "Chose \\(282\\) combinations",
        "rootCause": "Counting Off-By-One — Counted the toys as ordered picks, \\(4 × 3 = 12\\) for a cat and \\(5 × 4 × 3 = 60\\) for a rabbit, so \\(24 + 18 + 240\\), which is \\(282\\).",
        "remediation": "The order of toys does not matter, so the ways are \\(6\\), \\(6\\) and \\(10\\), giving \\(70\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "\\(7\\) different pupils are split into a morning group and an afternoon group. Every pupil is in one group, the afternoon group is not empty, and the morning group is larger. How many schedules are there?",
    "options": [
      {
        "text": "\\(259\\) schedules",
        "correct": false,
        "feedback": "Chose \\(259\\) schedules. Picked the afternoon pupils in order, \\(7P1\\) = \\(7\\), \\(7P2\\) = \\(42\\) and \\(7P3\\) = \\(210\\), so \\(7 + 42 + 210\\), which is \\(259\\). The order of pupils inside a group does not matter, so \\(7C1\\) = \\(7\\), \\(7C2\\) = \\(21\\), \\(7C3\\) = \\(35\\) and \\(7 + 21 + 35\\), which is \\(63\\).",
        "misconceptionId": "G8-ORDERMATTERS:r2-A"
      },
      {
        "text": "\\(63\\) schedules",
        "correct": true,
        "feedback": "Correct. The morning group is larger, so the afternoon group has \\(1\\), \\(2\\) or \\(3\\) pupils. Choosing them gives \\(7C1\\) = \\(7\\), \\(7C2\\) = \\(21\\) and \\(7C3\\) = \\(35\\). The cases are separate, so \\(7 + 21 + 35\\), which is \\(63\\)."
      },
      {
        "text": "\\(6\\) schedules",
        "correct": false,
        "feedback": "Chose \\(6\\) schedules. Counted one schedule for each afternoon size, \\(1 + 2 + 3\\), which is \\(6\\), as if a size fixed the group. Each size can be filled by many different groups of pupils, so \\(7 + 21 + 35\\), which is \\(63\\).",
        "misconceptionId": "G8-COUNT:r2-C"
      },
      {
        "text": "\\(49\\) schedules",
        "correct": false,
        "feedback": "Chose \\(49\\) schedules. Multiplied \\(7 × 7 = 49\\), as if every pupil chose one of \\(7\\) places. A schedule is a set of afternoon pupils, so the sizes \\(1\\), \\(2\\) and \\(3\\) give \\(7 + 21 + 35\\), which is \\(63\\).",
        "misconceptionId": "G8-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for casework on the size of one group with a selection in each case.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:r2-A",
        "description": "Chose \\(259\\) schedules",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Picked the afternoon pupils in order, \\(7P1\\) = \\(7\\), \\(7P2\\) = \\(42\\) and \\(7P3\\) = \\(210\\), so \\(7 + 42 + 210\\), which is \\(259\\).",
        "remediation": "The order of pupils inside a group does not matter, so \\(7C1\\) = \\(7\\), \\(7C2\\) = \\(21\\), \\(7C3\\) = \\(35\\) and \\(7 + 21 + 35\\), which is \\(63\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r2-C",
        "description": "Chose \\(6\\) schedules",
        "rootCause": "Counting Off-By-One — Counted one schedule for each afternoon size, \\(1 + 2 + 3\\), which is \\(6\\), as if a size fixed the group.",
        "remediation": "Each size can be filled by many different groups of pupils, so \\(7 + 21 + 35\\), which is \\(63\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r2-D",
        "description": "Chose \\(49\\) schedules",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(7 × 7 = 49\\), as if every pupil chose one of \\(7\\) places.",
        "remediation": "A schedule is a set of afternoon pupils, so the sizes \\(1\\), \\(2\\) and \\(3\\) give \\(7 + 21 + 35\\), which is \\(63\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "Which line contains the first mistake? A learner counts the queues of \\(7\\) people when Zed must stand last and Ana and Bo must stand side by side. Line \\(1\\): Zed is fixed last, so the other \\(6\\) people fill places \\(1\\) to \\(6\\) Line \\(2\\): Ana and Bo can swap inside their pair in \\(2\\) ways Line \\(3\\): The pair and the \\(4\\) others are \\(6\\) units to order, in \\(6\\)! = \\(720\\) ways Line \\(4\\): Multiplying the two counts gives \\(720 × 2 = 1\\,440\\) queues",
    "options": [
      {
        "text": "Line \\(4\\) (Multiplying the two counts gives \\(720 × 2 = 1\\,440\\) queues)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Multiplying the two counts gives \\(720 × 2 = 1\\,440\\) queues). Blamed the last line, but \\(720 × 2 = 1\\,440\\) is a correct product of the counts in Lines \\(2\\) and \\(3\\), so the slip was already made in Line \\(3\\).",
        "misconceptionId": "G8-ARITH:r3-A"
      },
      {
        "text": "Line \\(1\\) (Zed is fixed last, so the other \\(6\\) people fill places \\(1\\) to \\(6\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Zed is fixed last, so the other \\(6\\) people fill places \\(1\\) to \\(6\\)). Counted the places: with Zed at the end, \\(6\\) places are left for \\(6\\) people, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-COUNT:r3-B"
      },
      {
        "text": "Line \\(3\\) (The pair and the \\(4\\) others are \\(6\\) units to order, in \\(6\\)! = \\(720\\) ways)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) counts \\(6\\) units, but the pair is \\(1\\) unit and the \\(4\\) others are \\(4\\) more, so there are \\(5\\) units and \\(5\\)! = \\(120\\). Line \\(3\\) is the first mistake, and the total should be \\(120 × 2 = 240\\)."
      },
      {
        "text": "Line \\(2\\) (Ana and Bo can swap inside their pair in \\(2\\) ways)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Ana and Bo can swap inside their pair in \\(2\\) ways). Tested the swap: two people side by side have Ana first or Bo first, which is \\(2\\) ways, so Line \\(2\\) is correct.",
        "misconceptionId": "G8-SWAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked arrangement count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ARITH:r3-A",
        "description": "Chose Line \\(4\\) (Multiplying the two counts gives \\(720 × 2 = 1\\,440\\) queues)",
        "rootCause": "Computation Error — Blamed the last line, but \\(720 × 2 = 1\\,440\\) is a correct product of the counts in Lines \\(2\\) and \\(3\\), so the slip was already made in Line \\(3\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G8-COUNT:r3-B",
        "description": "Chose Line \\(1\\) (Zed is fixed last, so the other \\(6\\) people fill places \\(1\\) to \\(6\\))",
        "rootCause": "Counting Off-By-One — Counted the places: with Zed at the end, \\(6\\) places are left for \\(6\\) people, so Line \\(1\\) is correct.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-SWAP:r3-D",
        "description": "Chose Line \\(2\\) (Ana and Bo can swap inside their pair in \\(2\\) ways)",
        "rootCause": "Values Swapped (Order Confused) — Tested the swap: two people side by side have Ana first or Bo first, which is \\(2\\) ways, so Line \\(2\\) is correct.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A pupil picks \\(2\\) of \\(3\\) fruits, and the order of the \\(2\\) does not matter. \\(11\\) pupils each pick, and several may pick the same \\(2\\). Which ONE statement cannot be true?",
    "options": [
      {
        "text": "No pair of fruits was picked by more than \\(3\\) pupils",
        "correct": true,
        "feedback": "Correct. Choosing \\(2\\) of \\(3\\) fruits gives \\(3C2\\) = \\(3\\) pairs. If no pair had more than \\(3\\) pupils, there would be at most \\(3 × 3 = 9\\) pupils, but there are \\(11\\), so some pair has \\(4\\) or more pupils and the statement cannot be true."
      },
      {
        "text": "One pair of fruits was picked by \\(7\\) pupils",
        "correct": false,
        "feedback": "Chose One pair of fruits was picked by \\(7\\) pupils. Rejected \\(7\\) as too many for \\(3\\) pairs, but the split \\(7 + 2 + 2 = 11\\) is allowed, so it can be true.",
        "misconceptionId": "G8-REPEATRULE:r4-B"
      },
      {
        "text": "Every pair of fruits was picked by at least \\(3\\) pupils",
        "correct": false,
        "feedback": "Chose Every pair of fruits was picked by at least \\(3\\) pupils. Rejected it because \\(3 × 3 = 9\\) looked too close to \\(11\\), but the split \\(4 + 4 + 3 = 11\\) gives every pair at least \\(3\\) pupils, so it can be true.",
        "misconceptionId": "G8-ATLEAST:r4-C"
      },
      {
        "text": "One pair of fruits was picked by no pupil",
        "correct": false,
        "feedback": "Chose One pair of fruits was picked by no pupil. Assumed that \\(11\\) pupils must use all \\(3\\) pairs; the split \\(6 + 5 + 0 = 11\\) leaves one pair unpicked, so it can be true.",
        "misconceptionId": "G8-SPLIT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for what a selection count forces in a pigeonhole claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r4-B",
        "description": "Chose One pair of fruits was picked by \\(7\\) pupils",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Rejected \\(7\\) as too many for \\(3\\) pairs, but the split \\(7 + 2 + 2 = 11\\) is allowed, so it can be true.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-ATLEAST:r4-C",
        "description": "Chose Every pair of fruits was picked by at least \\(3\\) pupils",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Rejected it because \\(3 × 3 = 9\\) looked too close to \\(11\\), but the split \\(4 + 4 + 3 = 11\\) gives every pair at least \\(3\\) pupils, so it can be true.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-SPLIT:r4-D",
        "description": "Chose One pair of fruits was picked by no pupil",
        "rootCause": "Partial Product Missed or Misplaced — Assumed that \\(11\\) pupils must use all \\(3\\) pairs; the split \\(6 + 5 + 0 = 11\\) leaves one pair unpicked, so it can be true.",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A tray of \\(3\\) pieces of fruit is picked from \\(6\\) different apples and \\(4\\) different pears, with at least one pear. A worked count by exclusion is given. Which line contains the first mistake? Line \\(1\\): A tray with no pear holds only apples Line \\(2\\): Apple-only trays: \\(4 × 3 × 2 ÷ 6 = 4\\) Line \\(3\\): Trays of any kind: \\(10 × 9 × 8 ÷ 6 = 120\\) Line \\(4\\): Trays with a pear: \\(120\\) take away \\(4\\) gives \\(116\\)",
    "options": [
      {
        "text": "Line \\(2\\) (Apple-only trays: \\(4 × 3 × 2 ÷ 6 = 4\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) uses \\(4\\), the number of pears, but apple-only trays are chosen from the \\(6\\) apples, so the count is \\(6 × 5 × 4 ÷ 6 = 20\\) trays."
      },
      {
        "text": "Line \\(1\\) (A tray with no pear holds only apples)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (A tray with no pear holds only apples). Read the sentence against the rule of at least one pear, and it is true: a tray with no pear can only hold apples. The first mistake comes later, in how those trays are counted.",
        "misconceptionId": "G8-OVERLAP:r5-B"
      },
      {
        "text": "Line \\(3\\) (Trays of any kind: \\(10 × 9 × 8 ÷ 6 = 120\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Trays of any kind: \\(10 × 9 × 8 ÷ 6 = 120\\)). Rechecked the product, \\(10 × 9 × 8 = 720\\), and \\(720 ÷ 6 = 120\\), so Line \\(3\\) is right. The slip is one line earlier, in the count of apple-only trays.",
        "misconceptionId": "G8-INCOMPLETE:r5-C"
      },
      {
        "text": "Line \\(4\\) (Trays with a pear: \\(120\\) take away \\(4\\) gives \\(116\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Trays with a pear: \\(120\\) take away \\(4\\) gives \\(116\\)). Checked that taking \\(4\\) from \\(120\\) gives \\(116\\), which is right for the \\(4\\) above it. The last line only carries forward the slip made in Line \\(2\\).",
        "misconceptionId": "G8-WORKBACK:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked selection count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r5-B",
        "description": "Chose Line \\(1\\) (A tray with no pear holds only apples)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the sentence against the rule of at least one pear, and it is true: a tray with no pear can only hold apples.",
        "remediation": "The first mistake comes later, in how those trays are counted."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-C",
        "description": "Chose Line \\(3\\) (Trays of any kind: \\(10 × 9 × 8 ÷ 6 = 120\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rechecked the product, \\(10 × 9 × 8 = 720\\), and \\(720 ÷ 6 = 120\\), so Line \\(3\\) is right.",
        "remediation": "The slip is one line earlier, in the count of apple-only trays."
      },
      {
        "misconceptionId": "G8-WORKBACK:r5-D",
        "description": "Chose Line \\(4\\) (Trays with a pear: \\(120\\) take away \\(4\\) gives \\(116\\))",
        "rootCause": "Inverse Operation Not Used When Working Back — Checked that taking \\(4\\) from \\(120\\) gives \\(116\\), which is right for the \\(4\\) above it.",
        "remediation": "The last line only carries forward the slip made in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which line contains the first mistake? How many \\(4\\)-letter words from the letters A to F, with no letter repeated, start with A but do NOT end with E? Line \\(1\\): Words that start with A: \\(1 × 6 × 5 × 4 = 120\\). Line \\(2\\): Words that start with A and end with E: \\(1 × 4 × 3 × 1 = 12\\). Line \\(3\\): Start with A but not end with E: \\(120\\) minus \\(12\\) is \\(108\\). Line \\(4\\): Check: \\(108\\) plus \\(12\\) is \\(120\\).",
    "options": [
      {
        "text": "Line \\(3\\) (Start with A but not end with E: \\(120\\) minus \\(12\\) is \\(108\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Start with A but not end with E: \\(120\\) minus \\(12\\) is \\(108\\)). Doubted the subtraction, thinking the words that do not end with E should come from adding \\(120\\) and \\(12\\). Removing the words that end with E is a subtraction, so Line \\(3\\) is right given Line \\(1\\).",
        "misconceptionId": "G8-SIGN:r6-A"
      },
      {
        "text": "Line \\(1\\) (Words that start with A: \\(1 × 6 × 5 × 4 = 120\\))",
        "correct": true,
        "feedback": "Correct. A is fixed first, so the other three places use the \\(5\\) remaining letters: \\(1 × 5 × 4 × 3 = 60\\), not \\(1 × 6 × 5 × 4 = 120\\), which lets A be used again. Then \\(60\\) minus \\(12\\) is \\(48\\) words."
      },
      {
        "text": "Line \\(4\\) (Check: \\(108\\) plus \\(12\\) is \\(120\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Check: \\(108\\) plus \\(12\\) is \\(120\\)). Expected the check to give back \\(108\\), the answer, and judged \\(120\\) wrong. The check adds the \\(12\\) back to \\(108\\) and returns the Line \\(1\\) count, so it agrees with the lines before it.",
        "misconceptionId": "G8-WORKBACK:r6-C"
      },
      {
        "text": "Line \\(2\\) (Words that start with A and end with E: \\(1 × 4 × 3 × 1 = 12\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Words that start with A and end with E: \\(1 × 4 × 3 × 1 = 12\\)). Doubted the middle places, thinking they use \\(6\\) letters, but A and E are both used, so \\(4\\) letters remain and \\(4 × 3 = 12\\) is right.",
        "misconceptionId": "G8-OVERLAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked chain of arrangements and a complement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r6-A",
        "description": "Chose Line \\(3\\) (Start with A but not end with E: \\(120\\) minus \\(12\\) is \\(108\\))",
        "rootCause": "Sign Error (Negative Numbers) — Doubted the subtraction, thinking the words that do not end with E should come from adding \\(120\\) and \\(12\\).",
        "remediation": "Removing the words that end with E is a subtraction, so Line \\(3\\) is right given Line \\(1\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r6-C",
        "description": "Chose Line \\(4\\) (Check: \\(108\\) plus \\(12\\) is \\(120\\))",
        "rootCause": "Inverse Operation Not Used When Working Back — Expected the check to give back \\(108\\), the answer, and judged \\(120\\) wrong.",
        "remediation": "The check adds the \\(12\\) back to \\(108\\) and returns the Line \\(1\\) count, so it agrees with the lines before it."
      },
      {
        "misconceptionId": "G8-OVERLAP:r6-D",
        "description": "Chose Line \\(2\\) (Words that start with A and end with E: \\(1 × 4 × 3 × 1 = 12\\))",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Doubted the middle places, thinking they use \\(6\\) letters, but A and E are both used, so \\(4\\) letters remain and \\(4 × 3 = 12\\) is right.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A child starts on the ground, stair \\(0\\), and climbs to stair \\(8\\), taking \\(1\\) or \\(2\\) stairs at a time. Stair \\(3\\) is broken and cannot be stood on, but can be stepped over. In how many ways can the child reach stair \\(8\\)?",
    "options": [
      {
        "text": "\\(34\\) ways",
        "correct": false,
        "feedback": "Chose \\(34\\) ways. Ignored the broken stair and added the two stairs before each one all the way, which gives \\(34\\). With stair \\(3\\) set to \\(0\\) the count becomes \\(10\\).",
        "misconceptionId": "G8-CONDITION:r7-A"
      },
      {
        "text": "\\(6\\) ways",
        "correct": false,
        "feedback": "Chose \\(6\\) ways. Stopped the table at stair \\(7\\), which has \\(6\\) ways, and read it as the answer. Stair \\(8\\) is one more step, \\(6 + 4\\), which is \\(10\\).",
        "misconceptionId": "G8-MULTIPLES:r7-B"
      },
      {
        "text": "\\(10\\) ways",
        "correct": true,
        "feedback": "Correct. Ways to each stair, with stair \\(3\\) set to \\(0\\): \\(1\\), \\(1\\), \\(2\\), \\(0\\), \\(2\\), \\(2\\), \\(4\\), \\(6\\), \\(10\\). So stair \\(8\\) is reached in \\(10\\) ways."
      },
      {
        "text": "\\(5\\) ways",
        "correct": false,
        "feedback": "Chose \\(5\\) ways. Started the table with only \\(1\\) way to reach stair \\(2\\), when there are \\(2\\) (\\(1 + 1\\) or \\(2\\)), so every later entry came out too small and stair \\(8\\) gave \\(5\\). The correct table gives \\(10\\).",
        "misconceptionId": "G8-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting paths by recursion with one point closed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:r7-A",
        "description": "Chose \\(34\\) ways",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the broken stair and added the two stairs before each one all the way, which gives \\(34\\).",
        "remediation": "With stair \\(3\\) set to \\(0\\) the count becomes \\(10\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r7-B",
        "description": "Chose \\(6\\) ways",
        "rootCause": "Multiple Missed When Counting in a Table — Stopped the table at stair \\(7\\), which has \\(6\\) ways, and read it as the answer.",
        "remediation": "Stair \\(8\\) is one more step, \\(6 + 4\\), which is \\(10\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-D",
        "description": "Chose \\(5\\) ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Started the table with only \\(1\\) way to reach stair \\(2\\), when there are \\(2\\) (\\(1 + 1\\) or \\(2\\)), so every later entry came out too small and stair \\(8\\) gave \\(5\\).",
        "remediation": "The correct table gives \\(10\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "Cell \\(5\\) of a \\(1\\) by \\(8\\) strip must hold a \\(1\\) by \\(1\\) tile, and the rest is filled with identical \\(1\\) by \\(1\\) and identical \\(1\\) by \\(2\\) tiles. Different arrangements are different tilings. How many tilings are there?",
    "options": [
      {
        "text": "\\(34\\) tilings",
        "correct": false,
        "feedback": "Chose \\(34\\) tilings. Counted every tiling of the \\(1\\) by \\(8\\) strip, \\(13 + 21\\), which is \\(34\\), and ignored the forced \\(1\\) by \\(1\\) tile. With cell \\(5\\) covered alone, the strip splits into a \\(1\\) by \\(4\\) part and a \\(1\\) by \\(3\\) part, so \\(5 × 3 = 15\\).",
        "misconceptionId": "G8-CONDITION:r8-A"
      },
      {
        "text": "\\(10\\) tilings",
        "correct": false,
        "feedback": "Chose \\(10\\) tilings. Used a right part of \\(2\\) cells, \\(5 × 2 = 10\\), as if the forced tile covered cells \\(5\\) and \\(6\\). A \\(1\\) by \\(1\\) tile covers cell \\(5\\) only, so cells \\(6\\) to \\(8\\) are \\(3\\) cells with \\(3\\) tilings, and \\(5 × 3 = 15\\).",
        "misconceptionId": "G8-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(21\\) tilings",
        "correct": false,
        "feedback": "Chose \\(21\\) tilings. Took out cell \\(5\\) and counted the other \\(7\\) cells as one strip, \\(13 + 8\\), which is \\(21\\), but no tile can jump over cell \\(5\\). The left and right parts are separate strips, so \\(5 × 3 = 15\\).",
        "misconceptionId": "G8-COUNT:r8-C"
      },
      {
        "text": "\\(15\\) tilings",
        "correct": true,
        "feedback": "Correct. The forced tile splits the strip into cells \\(1\\) to \\(4\\) and cells \\(6\\) to \\(8\\). Strips of \\(1\\) to \\(4\\) cells have \\(1\\), \\(2\\), \\(3\\), \\(5\\) tilings, since \\(1 + 2\\), which is \\(3\\), and \\(2 + 3\\), which is \\(5\\). The \\(1\\) by \\(4\\) part has \\(5\\) tilings, the \\(1\\) by \\(3\\) part has \\(3\\), and the parts are independent, so \\(5 × 3 = 15\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for tiling a strip split into independent parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:r8-A",
        "description": "Chose \\(34\\) tilings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every tiling of the \\(1\\) by \\(8\\) strip, \\(13 + 21\\), which is \\(34\\), and ignored the forced \\(1\\) by \\(1\\) tile.",
        "remediation": "With cell \\(5\\) covered alone, the strip splits into a \\(1\\) by \\(4\\) part and a \\(1\\) by \\(3\\) part, so \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-B",
        "description": "Chose \\(10\\) tilings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used a right part of \\(2\\) cells, \\(5 × 2 = 10\\), as if the forced tile covered cells \\(5\\) and \\(6\\).",
        "remediation": "A \\(1\\) by \\(1\\) tile covers cell \\(5\\) only, so cells \\(6\\) to \\(8\\) are \\(3\\) cells with \\(3\\) tilings, and \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r8-C",
        "description": "Chose \\(21\\) tilings",
        "rootCause": "Counting Off-By-One — Took out cell \\(5\\) and counted the other \\(7\\) cells as one strip, \\(13 + 8\\), which is \\(21\\), but no tile can jump over cell \\(5\\).",
        "remediation": "The left and right parts are separate strips, so \\(5 × 3 = 15\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(6\\) of \\(7\\) students sit in a row of \\(6\\) seats. Kim and Lee both sit, but they refuse to take neighbouring seats. How many different seatings are possible?",
    "options": [
      {
        "text": "\\(2\\,400\\) seatings",
        "correct": true,
        "feedback": "Correct. Kim and Lee sit, so \\(4\\) more students are chosen from the other \\(5\\): \\(5C4\\) = \\(5\\) ways. The \\(6\\) sitters can sit in \\(6\\)! = \\(720\\) ways; with Kim and Lee together there are \\(5\\)! × \\(2 = 240\\). Taking \\(240\\) from \\(720\\) leaves \\(480\\), so \\(5 × 480 = 2\\,400\\), which gives \\(2\\,400\\) seatings."
      },
      {
        "text": "\\(485\\) seatings",
        "correct": false,
        "feedback": "Chose \\(485\\) seatings. Added \\(5\\) and \\(480\\) to get \\(485\\), joining the choosing stage and the seating stage by addition, but the two stages multiply.",
        "misconceptionId": "G8-PRODRULE:r9-B"
      },
      {
        "text": "\\(4\\,800\\) seatings",
        "correct": false,
        "feedback": "Chose \\(4\\,800\\) seatings. Chose the other students with \\(5C2\\) = \\(10\\), picking \\(2\\) more instead of \\(4\\), and then \\(10 × 480 = 4\\,800\\). Six seats need \\(4\\) more students besides Kim and Lee, so the choice is \\(5C4\\) = \\(5\\).",
        "misconceptionId": "G8-WRONGOP:r9-C"
      },
      {
        "text": "\\(1\\,200\\) seatings",
        "correct": false,
        "feedback": "Chose \\(1\\,200\\) seatings. Multiplied \\(5 × 240 = 1\\,200\\), using the seatings with Kim and Lee together, but they must NOT be together, so \\(240\\) is taken away from \\(720\\) first.",
        "misconceptionId": "G8-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for keeping two named people apart in a row after choosing who stands.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRODRULE:r9-B",
        "description": "Chose \\(485\\) seatings",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added \\(5\\) and \\(480\\) to get \\(485\\), joining the choosing stage and the seating stage by addition, but the two stages multiply.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G8-WRONGOP:r9-C",
        "description": "Chose \\(4\\,800\\) seatings",
        "rootCause": "Wrong Operation Substituted — Chose the other students with \\(5C2\\) = \\(10\\), picking \\(2\\) more instead of \\(4\\), and then \\(10 × 480 = 4\\,800\\).",
        "remediation": "Six seats need \\(4\\) more students besides Kim and Lee, so the choice is \\(5C4\\) = \\(5\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r9-D",
        "description": "Chose \\(1\\,200\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(5 × 240 = 1\\,200\\), using the seatings with Kim and Lee together, but they must NOT be together, so \\(240\\) is taken away from \\(720\\) first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Each of \\(26\\) cards is marked with two different colours from red, blue and green, the order not mattering, and a pair may mark any number of cards. What is the largest possible number of cards marked with the least used pair?",
    "options": [
      {
        "text": "\\(4\\) cards",
        "correct": false,
        "feedback": "Chose \\(4\\) cards. Counted ordered pairs, \\(3P2\\) = \\(6\\), as the boxes, and shared \\(6 × 4 + 2 = 26\\) cards; the order of the \\(2\\) colours does not matter, so there are \\(3C2\\) = \\(3\\) pairs, and \\(3 × 8 + 2 = 26\\) gives \\(8\\).",
        "misconceptionId": "G8-COUNT:r10-A"
      },
      {
        "text": "\\(13\\) cards",
        "correct": false,
        "feedback": "Chose \\(13\\) cards. Divided \\(26\\) by the \\(2\\) colours in a pair, \\(2 × 13 = 26\\), instead of by the number of possible pairs; \\(3C2\\) = \\(3\\) pairs are the boxes, so \\(3 × 8 + 2 = 26\\) and the least used pair has at most \\(8\\).",
        "misconceptionId": "G8-ATLEAST:r10-B"
      },
      {
        "text": "\\(8\\) cards",
        "correct": true,
        "feedback": "Correct. Choosing \\(2\\) of \\(3\\) colours gives \\(3C2\\) = \\(3\\) pairs. Sharing the cards as evenly as possible gives \\(3 × 8 + 2 = 26\\), so each pair can have \\(8\\) cards with \\(2\\) spare cards for other pairs, and the least used pair has at most \\(8\\) cards; for example \\(8\\), \\(9\\) and \\(9\\)."
      },
      {
        "text": "\\(10\\) cards",
        "correct": false,
        "feedback": "Chose \\(10\\) cards. Added the quotient and the remainder, \\(8 + 2 = 10\\), as if both spare cards had to go to the least used pair; the spare cards go to other pairs, so the least used pair has at most \\(8\\).",
        "misconceptionId": "G8-OVERLAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the extreme share of objects when a selection count gives the boxes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r10-A",
        "description": "Chose \\(4\\) cards",
        "rootCause": "Counting Off-By-One — Counted ordered pairs, \\(3P2\\) = \\(6\\), as the boxes, and shared \\(6 × 4 + 2 = 26\\) cards; the order of the \\(2\\) colours does not matter, so there are \\(3C2\\) = \\(3\\) pairs, and \\(3 × 8 + 2 = 26\\) gives \\(8\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-ATLEAST:r10-B",
        "description": "Chose \\(13\\) cards",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Divided \\(26\\) by the \\(2\\) colours in a pair, \\(2 × 13 = 26\\), instead of by the number of possible pairs; \\(3C2\\) = \\(3\\) pairs are the boxes, so \\(3 × 8 + 2 = 26\\) and the least used pair has at most \\(8\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-OVERLAP:r10-D",
        "description": "Chose \\(10\\) cards",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the quotient and the remainder, \\(8 + 2 = 10\\), as if both spare cards had to go to the least used pair; the spare cards go to other pairs, so the least used pair has at most \\(8\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A hand of \\(4\\) cards is dealt from \\(8\\) different cards: \\(2\\) red, \\(3\\) blue and \\(3\\) green, and it must hold at least one card of each colour. How many different hands are there?",
    "options": [
      {
        "text": "\\(70\\) hands",
        "correct": false,
        "feedback": "Chose \\(70\\) hands. Chose any \\(4\\) of the \\(8\\) cards, \\(8C4\\) = \\(70\\), and ignored the rule about colours. Hands that miss a colour break the rule and must not be counted.",
        "misconceptionId": "G8-CONDITION:r11-A"
      },
      {
        "text": "\\(45\\) hands",
        "correct": true,
        "feedback": "Correct. One card of each colour fills \\(3\\) places, and the fourth card decides the case. Two red: \\(1 × 3 × 3 = 9\\). Two blue: \\(3C2\\) = \\(3\\), so \\(2 × 3 × 3 = 18\\). Two green: \\(3C2\\) = \\(3\\), so \\(2 × 3 × 3 = 18\\). The cases are separate, so \\(9\\), \\(18\\) and \\(18\\) make \\(45\\)."
      },
      {
        "text": "\\(18\\) hands",
        "correct": false,
        "feedback": "Chose \\(18\\) hands. Multiplied \\(2 × 3 × 3 = 18\\) for one card of each colour and stopped, leaving the fourth card out. The fourth card is a second card of one colour, so there are three cases to count.",
        "misconceptionId": "G8-CASEWORK:r11-C"
      },
      {
        "text": "\\(2\\,916\\) hands",
        "correct": false,
        "feedback": "Chose \\(2\\,916\\) hands. Multiplied the three case counts, \\(9 × 18 × 18 = 2\\,916\\), when a hand lies in only one case. Separate cases are added, so \\(9\\), \\(18\\) and \\(18\\) make \\(45\\).",
        "misconceptionId": "G8-CASEWORK:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a team with a minimum from each of three groups.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:r11-A",
        "description": "Chose \\(70\\) hands",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Chose any \\(4\\) of the \\(8\\) cards, \\(8C4\\) = \\(70\\), and ignored the rule about colours.",
        "remediation": "Hands that miss a colour break the rule and must not be counted."
      },
      {
        "misconceptionId": "G8-CASEWORK:r11-C",
        "description": "Chose \\(18\\) hands",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(2 × 3 × 3 = 18\\) for one card of each colour and stopped, leaving the fourth card out.",
        "remediation": "The fourth card is a second card of one colour, so there are three cases to count."
      },
      {
        "misconceptionId": "G8-CASEWORK:r11-D",
        "description": "Chose \\(2\\,916\\) hands",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the three case counts, \\(9 × 18 × 18 = 2\\,916\\), when a hand lies in only one case.",
        "remediation": "Separate cases are added, so \\(9\\), \\(18\\) and \\(18\\) make \\(45\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Rani keeps dividing \\(12\\)! by \\(2\\) while the result stays a whole number, and stops when it is odd. How many factors of \\(2\\) does she take out in all? Count each factor \\(2\\) as one power.",
    "options": [
      {
        "text": "\\(11\\) powers",
        "correct": false,
        "feedback": "Chose \\(11\\) powers. Rounded the last level up, taking \\(12\\) divided by \\(8\\) as \\(2\\) instead of \\(1\\), so \\(6\\) plus \\(3\\) plus \\(2\\) is \\(11\\). Only whole multiples count, and \\(8\\) is the only multiple of \\(8\\) up to \\(12\\): \\(6\\) plus \\(3\\) plus \\(1\\) is \\(10\\).",
        "misconceptionId": "G8-WRONGOP:r12-A"
      },
      {
        "text": "\\(18\\) powers",
        "correct": false,
        "feedback": "Chose \\(18\\) powers. Multiplied the counts of the three levels, \\(6 × 3 × 1 = 18\\), instead of adding them. The factors found at each level are separate, so add: \\(6\\) plus \\(3\\) plus \\(1\\) is \\(10\\).",
        "misconceptionId": "G8-OPSWAP:r12-B"
      },
      {
        "text": "\\(12\\) powers",
        "correct": false,
        "feedback": "Chose \\(12\\) powers. Took the number \\(12\\) itself as the count of factors \\(2\\). The count comes from the multiples of \\(2\\), \\(4\\) and \\(8\\) up to \\(12\\), not from \\(12\\) alone.",
        "misconceptionId": "G8-FACTORS:r12-C"
      },
      {
        "text": "\\(10\\) powers",
        "correct": true,
        "feedback": "Correct. Each multiple of \\(2\\) up to \\(12\\) gives a factor \\(2\\): \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\), \\(12\\), so \\(6\\) factors. Each multiple of \\(4\\) gives a second: \\(4\\), \\(8\\), \\(12\\), so \\(3\\) more. The multiple \\(8\\) gives a third: \\(1\\) more. \\(16\\) is more than \\(12\\). In all \\(6\\) plus \\(3\\) plus \\(1\\) is \\(10\\) factors \\(2\\), so she takes out \\(10\\) powers."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the powers of a prime that divide \\(n\\)!",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r12-A",
        "description": "Chose \\(11\\) powers",
        "rootCause": "Wrong Operation Substituted — Rounded the last level up, taking \\(12\\) divided by \\(8\\) as \\(2\\) instead of \\(1\\), so \\(6\\) plus \\(3\\) plus \\(2\\) is \\(11\\).",
        "remediation": "Only whole multiples count, and \\(8\\) is the only multiple of \\(8\\) up to \\(12\\): \\(6\\) plus \\(3\\) plus \\(1\\) is \\(10\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r12-B",
        "description": "Chose \\(18\\) powers",
        "rootCause": "Wrong Operation Substituted — Multiplied the counts of the three levels, \\(6 × 3 × 1 = 18\\), instead of adding them.",
        "remediation": "The factors found at each level are separate, so add: \\(6\\) plus \\(3\\) plus \\(1\\) is \\(10\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:r12-C",
        "description": "Chose \\(12\\) powers",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Took the number \\(12\\) itself as the count of factors \\(2\\).",
        "remediation": "The count comes from the multiples of \\(2\\), \\(4\\) and \\(8\\) up to \\(12\\), not from \\(12\\) alone."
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
  title: "Counting — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "The rule of product, arrangements, selections, casework and complement, inclusion-exclusion and pigeonhole, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked count; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. n! means n × (n − 1) × ... × 1; nPr is the number of ways to arrange r of n objects in order; nCr is the number of ways to choose r of n objects when order does not matter. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 5,040. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
