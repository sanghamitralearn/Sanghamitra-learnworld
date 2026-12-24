// Counting — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-counting-combinatorics-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch19CountingL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-19-counting";
const CHAPTER_NAME = "Counting";
const LEVEL = 4;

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
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "H",
    "question": "A door code has \\(3\\) digits from \\(0\\) to \\(6\\), a digit may repeat, and the first digit is not \\(0\\). How many codes are divisible by \\(2\\) or by \\(5\\), or by both?",
    "options": [
      {
        "text": "\\(210\\) codes",
        "correct": true,
        "feedback": "Correct. Even: \\(6 × 7 × 4 = 168\\). Multiples of \\(5\\): \\(6 × 7 × 2 = 84\\). Ending in \\(0\\) is in both: \\(6 × 7 × 1 = 42\\). So \\(168 + 84 − 42\\), which is \\(210\\)."
      },
      {
        "text": "\\(168\\) codes",
        "correct": false,
        "feedback": "Chose \\(168\\) codes. Counted only the even codes, \\(6 × 7 × 4 = 168\\), and left out the multiples of \\(5\\) that end in \\(5\\). The count is \\(168 + 84 − 42\\), which is \\(210\\).",
        "misconceptionId": "G8-COUNT:w1-B"
      },
      {
        "text": "\\(294\\) codes",
        "correct": false,
        "feedback": "Chose \\(294\\) codes. Counted every code, \\(6 × 7 × 7 = 294\\), and ignored both tests. Only the last digits \\(0\\), \\(2\\), \\(4\\), \\(5\\) and \\(6\\) qualify, so \\(6 × 7 × 5 = 210\\).",
        "misconceptionId": "G8-OVERLAP:w1-C"
      },
      {
        "text": "\\(252\\) codes",
        "correct": false,
        "feedback": "Chose \\(252\\) codes. Added \\(168 + 84\\), which is \\(252\\), and did not take away the \\(42\\) codes ending in \\(0\\) that were counted twice. The count is \\(168 + 84 − 42\\), which is \\(210\\).",
        "misconceptionId": "G8-ORDERMATTERS:w1-D"
      }
    ],
    "retryHint": "Work out how many codes are even, how many are multiples of \\(5\\), and how many are both, then combine the three counts.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w1-B",
        "description": "Chose \\(168\\) codes",
        "rootCause": "Counting Off-By-One — Counted only the even codes, \\(6 × 7 × 4 = 168\\), and left out the multiples of \\(5\\) that end in \\(5\\).",
        "remediation": "The count is \\(168 + 84 − 42\\), which is \\(210\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:w1-C",
        "description": "Chose \\(294\\) codes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted every code, \\(6 × 7 × 7 = 294\\), and ignored both tests.",
        "remediation": "Only the last digits \\(0\\), \\(2\\), \\(4\\), \\(5\\) and \\(6\\) qualify, so \\(6 × 7 × 5 = 210\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:w1-D",
        "description": "Chose \\(252\\) codes",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added \\(168 + 84\\), which is \\(252\\), and did not take away the \\(42\\) codes ending in \\(0\\) that were counted twice.",
        "remediation": "The count is \\(168 + 84 − 42\\), which is \\(210\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "H",
    "question": "Passwords of length \\(3\\) use the digits \\(1\\) to \\(4\\) and the letters P and Q. Kind one is two different digits then P or Q. Kind two is P or Q then two digits that may repeat. Find the total number of passwords.",
    "options": [
      {
        "text": "\\(24\\) passwords",
        "correct": false,
        "feedback": "Chose \\(24\\) passwords. Found \\(4 × 3 × 2 = 24\\) for kind one and left out kind two. Kind two adds \\(2 × 4 × 4 = 32\\), so \\(24 + 32\\), which is \\(56\\).",
        "misconceptionId": "G8-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(56\\) passwords",
        "correct": true,
        "feedback": "Correct. Two different digits then a letter give \\(4 × 3 × 2 = 24\\). A letter then two digits that may repeat give \\(2 × 4 × 4 = 32\\). The kinds are separate, so \\(24 + 32\\), which is \\(56\\)."
      },
      {
        "text": "\\(48\\) passwords",
        "correct": false,
        "feedback": "Chose \\(48\\) passwords. Made the digits differ in kind two, \\(2 × 4 × 3 = 24\\), which gives \\(24 + 24\\), which is \\(48\\). In kind two the digits may repeat, so \\(2 × 4 × 4 = 32\\) and \\(24 + 32\\), which is \\(56\\).",
        "misconceptionId": "G8-REPEATRULE:w2-C"
      },
      {
        "text": "\\(28\\) passwords",
        "correct": false,
        "feedback": "Chose \\(28\\) passwords. Left the letter out of each kind, \\(4 × 3 = 12\\) and \\(4 × 4 = 16\\), so \\(12 + 16\\), which is \\(28\\). Each kind has a letter place with \\(2\\) choices, so \\(24 + 32\\), which is \\(56\\).",
        "misconceptionId": "G8-OTHER:w2-D"
      }
    ],
    "retryHint": "Take each kind of password on its own, fill its three places one at a time, and watch which places may repeat.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w2-A",
        "description": "Chose \\(24\\) passwords",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(4 × 3 × 2 = 24\\) for kind one and left out kind two.",
        "remediation": "Kind two adds \\(2 × 4 × 4 = 32\\), so \\(24 + 32\\), which is \\(56\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w2-C",
        "description": "Chose \\(48\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Made the digits differ in kind two, \\(2 × 4 × 3 = 24\\), which gives \\(24 + 24\\), which is \\(48\\).",
        "remediation": "In kind two the digits may repeat, so \\(2 × 4 × 4 = 32\\) and \\(24 + 32\\), which is \\(56\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w2-D",
        "description": "Chose \\(28\\) passwords",
        "rootCause": "Not Yet Grouped (Grade 8) — Left the letter out of each kind, \\(4 × 3 = 12\\) and \\(4 × 4 = 16\\), so \\(12 + 16\\), which is \\(28\\).",
        "remediation": "Each kind has a letter place with \\(2\\) choices, so \\(24 + 32\\), which is \\(56\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "H",
    "question": "\\(5\\) different flags hang on a pole. A hanging is framed if the red and blue flags take the top and bottom places, in either order. How many hangings are NOT framed?",
    "options": [
      {
        "text": "\\(114\\) sequences",
        "correct": false,
        "feedback": "Chose \\(114\\) sequences. Subtracted \\(6\\) from \\(120\\) to get \\(114\\), counting only red on top and blue at the bottom, but blue on top and red at the bottom is framed too. There are \\(2 × 6 = 12\\) framed hangings.",
        "misconceptionId": "G8-COUNT:w3-A"
      },
      {
        "text": "\\(12\\) sequences",
        "correct": false,
        "feedback": "Chose \\(12\\) sequences. Found \\(2 × 3\\)! = \\(12\\), the framed hangings, but the question asks for the hangings that are NOT framed, so \\(12\\) must be taken away from \\(120\\).",
        "misconceptionId": "G8-WRONGQ:w3-B"
      },
      {
        "text": "\\(108\\) sequences",
        "correct": true,
        "feedback": "Correct. All hangings: \\(5\\)! = \\(120\\). Framed: red and blue take the top and bottom in \\(2\\) ways and the other \\(3\\) flags fill the middle in \\(3\\)! = \\(6\\) ways, so \\(2 × 6 = 12\\). Subtracting \\(12\\) from \\(120\\) leaves \\(108\\), which gives \\(108\\) sequences."
      },
      {
        "text": "\\(118\\) sequences",
        "correct": false,
        "feedback": "Chose \\(118\\) sequences. Subtracted \\(2\\) from \\(120\\) to get \\(118\\), taking away just \\(2\\) for the two named flags, but each way of placing them leaves \\(3\\) other flags to order.",
        "misconceptionId": "G8-OTHER:w3-D"
      }
    ],
    "retryHint": "Count every hanging first, then count the framed ones, remembering that red and blue can take the two ends in two orders.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w3-A",
        "description": "Chose \\(114\\) sequences",
        "rootCause": "Counting Off-By-One — Subtracted \\(6\\) from \\(120\\) to get \\(114\\), counting only red on top and blue at the bottom, but blue on top and red at the bottom is framed too.",
        "remediation": "There are \\(2 × 6 = 12\\) framed hangings."
      },
      {
        "misconceptionId": "G8-WRONGQ:w3-B",
        "description": "Chose \\(12\\) sequences",
        "rootCause": "Wrong Value Reported — Found \\(2 × 3\\)! = \\(12\\), the framed hangings, but the question asks for the hangings that are NOT framed, so \\(12\\) must be taken away from \\(120\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-OTHER:w3-D",
        "description": "Chose \\(118\\) sequences",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted \\(2\\) from \\(120\\) to get \\(118\\), taking away just \\(2\\) for the two named flags, but each way of placing them leaves \\(3\\) other flags to order.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "H",
    "question": "A group of \\(53\\) pupils may play chess, draughts or darts. \\(10\\) play only chess, \\(8\\) only draughts, \\(5\\) only darts, \\(6\\) chess and draughts only, \\(3\\) chess and darts only and \\(2\\) draughts and darts only. Darts has \\(14\\) players in all. How many pupils play none of the three?",
    "options": [
      {
        "text": "\\(19\\) pupils",
        "correct": false,
        "feedback": "Chose \\(19\\) pupils. Counted the pupils who play all three as \\(0\\) when finding the union, \\(10 + 8 + 5 + 6 + 3 + 2 = 34\\) and \\(53 − 34 = 19\\); darts has \\(14\\) players, and \\(5 + 3 + 2 + 4 = 14\\), so \\(4\\) pupils play all three.",
        "misconceptionId": "G8-COUNT:w4-A"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": false,
        "feedback": "Chose \\(4\\) pupils. Found the pupils who play all three, \\(14 − 10 = 4\\), and stopped; they are only one region of the union, and the pupils who play none are \\(53 − 38 = 15\\).",
        "misconceptionId": "G8-COMPLEMENT:w4-B"
      },
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Found the union, \\(34 + 4 = 38\\) pupils, and gave it as the answer; the question asks for the pupils who play none, so take the union from the \\(53\\): \\(53 − 38 = 15\\).",
        "misconceptionId": "G8-WRONGQ:w4-C"
      },
      {
        "text": "\\(15\\) pupils",
        "correct": true,
        "feedback": "Correct. Darts holds \\(5 + 3 + 2 = 10\\) players outside the all-three group, so \\(14 − 10 = 4\\) play all three. The union is \\(34 + 4 = 38\\), so \\(53 − 38 = 15\\) pupils play none."
      }
    ],
    "retryHint": "List the seven regions of three overlapping circles with the number in each, then find which region is still unknown.",
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to three sets and a hidden region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w4-A",
        "description": "Chose \\(19\\) pupils",
        "rootCause": "Counting Off-By-One — Counted the pupils who play all three as \\(0\\) when finding the union, \\(10 + 8 + 5 + 6 + 3 + 2 = 34\\) and \\(53 − 34 = 19\\); darts has \\(14\\) players, and \\(5 + 3 + 2 + 4 = 14\\), so \\(4\\) pupils play all three.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:w4-B",
        "description": "Chose \\(4\\) pupils",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Found the pupils who play all three, \\(14 − 10 = 4\\), and stopped; they are only one region of the union, and the pupils who play none are \\(53 − 38 = 15\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-WRONGQ:w4-C",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Wrong Value Reported — Found the union, \\(34 + 4 = 38\\) pupils, and gave it as the answer; the question asks for the pupils who play none, so take the union from the \\(53\\): \\(53 − 38 = 15\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "H",
    "question": "A drawer holds \\(6\\) different scarves, \\(2\\) wool and \\(4\\) cotton. A subset is any selection of the scarves, and the empty selection counts as a subset. How many subsets contain at least one wool scarf and at least one cotton scarf?",
    "options": [
      {
        "text": "\\(44\\) subsets",
        "correct": false,
        "feedback": "Chose \\(44\\) subsets. Took \\(64\\) subsets in all and removed the \\(16\\) with no wool and the \\(4\\) with no cotton to get \\(44\\), but the empty subset is in both groups and was removed twice. One must be put back, so \\(44\\) and \\(1\\) make \\(45\\).",
        "misconceptionId": "G8-OVERLAP:w5-A"
      },
      {
        "text": "\\(60\\) subsets",
        "correct": false,
        "feedback": "Chose \\(60\\) subsets. Removed only the \\(4\\) subsets with no cotton, \\(64 − 4\\) gives \\(60\\). The \\(16\\) subsets with no wool also lack a colour and must be taken out too.",
        "misconceptionId": "G8-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(48\\) subsets",
        "correct": false,
        "feedback": "Chose \\(48\\) subsets. Removed only the \\(16\\) subsets with no wool, \\(64 − 16\\) gives \\(48\\). The subsets with no cotton, \\(4\\) of them, lack a colour as well and must also be taken out.",
        "misconceptionId": "G8-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(45\\) subsets",
        "correct": true,
        "feedback": "Correct. There are \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\) subsets in all, \\(2 × 2 × 2 × 2 = 16\\) with no wool and \\(2 × 2 = 4\\) with no cotton. The empty subset is in both groups, so \\(64 − 16 − 4\\) gives \\(44\\) and \\(44 + 1\\) gives \\(45\\)."
      }
    ],
    "retryHint": "Count all the subsets first, then the subsets that lack one colour, and ask what happens to the empty subset.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w5-A",
        "description": "Chose \\(44\\) subsets",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(64\\) subsets in all and removed the \\(16\\) with no wool and the \\(4\\) with no cotton to get \\(44\\), but the empty subset is in both groups and was removed twice.",
        "remediation": "One must be put back, so \\(44\\) and \\(1\\) make \\(45\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-B",
        "description": "Chose \\(60\\) subsets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed only the \\(4\\) subsets with no cotton, \\(64 − 4\\) gives \\(60\\).",
        "remediation": "The \\(16\\) subsets with no wool also lack a colour and must be taken out too."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-C",
        "description": "Chose \\(48\\) subsets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed only the \\(16\\) subsets with no wool, \\(64 − 16\\) gives \\(48\\).",
        "remediation": "The subsets with no cotton, \\(4\\) of them, lack a colour as well and must also be taken out."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "H",
    "question": "Three different digits from \\(0\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) make a \\(3\\)-digit number whose leading digit is not \\(0\\). How many of these numbers are even or a multiple of \\(5\\), or both?",
    "options": [
      {
        "text": "\\(51\\) integers",
        "correct": false,
        "feedback": "Chose \\(51\\) integers. Added the even numbers and the multiples of \\(5\\), \\(30\\) plus \\(21\\) is \\(51\\), so the numbers that are both were counted twice. Take the overlap away once: \\(51\\) minus \\(12\\) is \\(39\\).",
        "misconceptionId": "G8-ORDERMATTERS:w6-A"
      },
      {
        "text": "\\(39\\) integers",
        "correct": true,
        "feedback": "Correct. Even numbers end in \\(0\\), \\(2\\) or \\(4\\): \\(4 × 3 = 12\\), then \\(3 × 3 = 9\\), then \\(3 × 3 = 9\\), so \\(12\\) plus \\(9\\) plus \\(9\\) is \\(30\\). Multiples of \\(5\\) end in \\(0\\) or \\(5\\): \\(12\\) plus \\(9\\) is \\(21\\). Both end in \\(0\\): \\(12\\). Then \\(30\\) plus \\(21\\) minus \\(12\\) is \\(39\\), so \\(39\\) integers."
      },
      {
        "text": "\\(27\\) integers",
        "correct": false,
        "feedback": "Chose \\(27\\) integers. Took the overlap away twice, \\(51\\) minus \\(12\\) minus \\(12\\) is \\(27\\), instead of once. Take it away once: \\(51\\) minus \\(12\\) is \\(39\\).",
        "misconceptionId": "G8-OVERLAP:w6-C"
      },
      {
        "text": "\\(36\\) integers",
        "correct": false,
        "feedback": "Chose \\(36\\) integers. Tested the first digit instead of the last, \\(3 × 4 × 3 = 36\\) for a first digit of \\(2\\), \\(4\\) or \\(5\\). Evenness and multiples of \\(5\\) depend on the last digit.",
        "misconceptionId": "G8-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Sort the numbers by their last digit, and count each last digit separately.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:w6-A",
        "description": "Chose \\(51\\) integers",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the even numbers and the multiples of \\(5\\), \\(30\\) plus \\(21\\) is \\(51\\), so the numbers that are both were counted twice.",
        "remediation": "Take the overlap away once: \\(51\\) minus \\(12\\) is \\(39\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:w6-C",
        "description": "Chose \\(27\\) integers",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the overlap away twice, \\(51\\) minus \\(12\\) minus \\(12\\) is \\(27\\), instead of once.",
        "remediation": "Take it away once: \\(51\\) minus \\(12\\) is \\(39\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-D",
        "description": "Chose \\(36\\) integers",
        "rootCause": "Wrong Operation Substituted — Tested the first digit instead of the last, \\(3 × 4 × 3 = 36\\) for a first digit of \\(2\\), \\(4\\) or \\(5\\).",
        "remediation": "Evenness and multiples of \\(5\\) depend on the last digit."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "H",
    "question": "A \\(4\\)-letter code uses letters from A to G, and no letter is used twice. How many codes have A and B next to each other?",
    "options": [
      {
        "text": "\\(120\\) codes",
        "correct": true,
        "feedback": "Correct. The pair can start in \\(3\\) places and be ordered \\(2\\) ways. The other two places take \\(5 × 4 = 20\\) choices, so \\(3 × 2 × 20 = 120\\)."
      },
      {
        "text": "\\(840\\) codes",
        "correct": false,
        "feedback": "Chose \\(840\\) codes. Ignored the condition and counted every code, \\(7 × 6 × 5 × 4 = 840\\). Only those with A and B together count, which is \\(3 × 2 × 20 = 120\\).",
        "misconceptionId": "G8-CONDITION:w7-B"
      },
      {
        "text": "\\(60\\) codes",
        "correct": false,
        "feedback": "Chose \\(60\\) codes. Counted the pair in one order only, \\(3 × 20 = 60\\), and forgot that it can be AB or BA. With \\(2\\) orders the count is \\(3 × 2 × 20 = 120\\).",
        "misconceptionId": "G8-ORDERMATTERS:w7-C"
      },
      {
        "text": "\\(294\\) codes",
        "correct": false,
        "feedback": "Chose \\(294\\) codes. Let the other two letters repeat, \\(3 × 2 × 7 × 7 = 294\\), though no letter is used twice. They take \\(5 × 4 = 20\\) choices, so \\(3 × 2 × 20 = 120\\).",
        "misconceptionId": "G8-REPEATRULE:w7-D"
      }
    ],
    "retryHint": "Count the places the pair can start, the orders of the pair, and the letters for the other two places.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:w7-B",
        "description": "Chose \\(840\\) codes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the condition and counted every code, \\(7 × 6 × 5 × 4 = 840\\).",
        "remediation": "Only those with A and B together count, which is \\(3 × 2 × 20 = 120\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:w7-C",
        "description": "Chose \\(60\\) codes",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the pair in one order only, \\(3 × 20 = 60\\), and forgot that it can be AB or BA.",
        "remediation": "With \\(2\\) orders the count is \\(3 × 2 × 20 = 120\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w7-D",
        "description": "Chose \\(294\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the other two letters repeat, \\(3 × 2 × 7 × 7 = 294\\), though no letter is used twice.",
        "remediation": "They take \\(5 × 4 = 20\\) choices, so \\(3 × 2 × 20 = 120\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "H",
    "question": "A panel of \\(5\\) is chosen from \\(5\\) boys and \\(5\\) girls. It must have at least \\(2\\) girls. How many panels are possible?",
    "options": [
      {
        "text": "\\(227\\) panels",
        "correct": false,
        "feedback": "Chose \\(227\\) panels. Took away only the panels with exactly \\(1\\) girl, \\(252\\) minus \\(25\\) is \\(227\\), and forgot the panel with no girl. Take away both: \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\).",
        "misconceptionId": "G8-ATLEAST:w8-A"
      },
      {
        "text": "\\(251\\) panels",
        "correct": false,
        "feedback": "Chose \\(251\\) panels. Took away only the panel with no girl, \\(252\\) minus \\(1\\) is \\(251\\), and forgot the panels with exactly \\(1\\) girl. Take away both: \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\).",
        "misconceptionId": "G8-ATLEAST:w8-B"
      },
      {
        "text": "\\(226\\) panels",
        "correct": true,
        "feedback": "Correct. All the panels: \\(10C5\\) = \\(252\\). No girl: \\(5C5\\) = \\(1\\). Exactly \\(1\\) girl: \\(5C1\\) = \\(5\\) and \\(5C4\\) = \\(5\\), so \\(5 × 5 = 25\\). At least \\(2\\) girls is everything else: \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\), so \\(226\\) panels."
      },
      {
        "text": "\\(560\\) panels",
        "correct": false,
        "feedback": "Chose \\(560\\) panels. Chose \\(2\\) girls in \\(5C2\\) = \\(10\\) ways and then any \\(3\\) of the other \\(8\\) people, \\(8C3\\) = \\(56\\), so \\(10 × 56 = 560\\). A panel with more girls is counted more than once. The complement gives \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\).",
        "misconceptionId": "G8-COMPLEMENT:w8-D"
      }
    ],
    "retryHint": "Count all the teams, then count the teams with no girl and with exactly \\(1\\) girl.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:w8-A",
        "description": "Chose \\(227\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took away only the panels with exactly \\(1\\) girl, \\(252\\) minus \\(25\\) is \\(227\\), and forgot the panel with no girl.",
        "remediation": "Take away both: \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:w8-B",
        "description": "Chose \\(251\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took away only the panel with no girl, \\(252\\) minus \\(1\\) is \\(251\\), and forgot the panels with exactly \\(1\\) girl.",
        "remediation": "Take away both: \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:w8-D",
        "description": "Chose \\(560\\) panels",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose \\(2\\) girls in \\(5C2\\) = \\(10\\) ways and then any \\(3\\) of the other \\(8\\) people, \\(8C3\\) = \\(56\\), so \\(10 × 56 = 560\\).",
        "remediation": "A panel with more girls is counted more than once. The complement gives \\(252\\) minus \\(1\\) minus \\(25\\) is \\(226\\)."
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
    "tier": "S",
    "question": "A PIN has \\(4\\) digits chosen from \\(1\\) to \\(8\\), and no digit is used twice. How many different \\(4\\)-digit numbers are possible?",
    "options": [
      {
        "text": "\\(26\\) numbers",
        "correct": false,
        "feedback": "Chose \\(26\\) numbers. Added \\(8 + 7 + 6 + 5\\), which is \\(26\\), instead of multiplying the four stages. The stages multiply, so \\(8 × 7 × 6 × 5 = 1\\,680\\).",
        "misconceptionId": "G8-OPSWAP:d1-A"
      },
      {
        "text": "\\(4\\,096\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\,096\\) numbers. Let the digits repeat, \\(8 × 8 × 8 × 8 = 4\\,096\\), though no digit may be used twice. Each later place has one fewer choice, so \\(8 × 7 × 6 × 5 = 1\\,680\\).",
        "misconceptionId": "G8-REPEATRULE:d1-B"
      },
      {
        "text": "\\(336\\) numbers",
        "correct": false,
        "feedback": "Chose \\(336\\) numbers. Multiplied \\(8 × 7 × 6 = 336\\) and left out the fourth place. All four places count, so \\(8 × 7 × 6 × 5 = 1\\,680\\).",
        "misconceptionId": "G8-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(1\\,680\\) numbers",
        "correct": true,
        "feedback": "Correct. Each place has one fewer choice: \\(8 × 7 × 6 × 5 = 1\\,680\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d1-A",
        "description": "Chose \\(26\\) numbers",
        "rootCause": "Wrong Operation Substituted — Added \\(8 + 7 + 6 + 5\\), which is \\(26\\), instead of multiplying the four stages.",
        "remediation": "The stages multiply, so \\(8 × 7 × 6 × 5 = 1\\,680\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d1-B",
        "description": "Chose \\(4\\,096\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the digits repeat, \\(8 × 8 × 8 × 8 = 4\\,096\\), though no digit may be used twice.",
        "remediation": "Each later place has one fewer choice, so \\(8 × 7 × 6 × 5 = 1\\,680\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-C",
        "description": "Chose \\(336\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(8 × 7 × 6 = 336\\) and left out the fourth place.",
        "remediation": "All four places count, so \\(8 × 7 × 6 × 5 = 1\\,680\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "C",
    "question": "A weekly plan gives each of \\(4\\) days one of \\(5\\) activities, and an activity may repeat. How many plans include activity A on at least one day?",
    "options": [
      {
        "text": "\\(369\\) plans",
        "correct": true,
        "feedback": "Correct. All plans number \\(5 × 5 × 5 × 5 = 625\\) and the plans with no A number \\(4 × 4 × 4 × 4 = 256\\), so at least one A gives \\(625 − 256\\), which is \\(369\\)."
      },
      {
        "text": "\\(256\\) plans",
        "correct": false,
        "feedback": "Chose \\(256\\) plans. Multiplied \\(4 × 4 × 4 × 4 = 256\\), the plans with no activity A, and stopped there. Those are removed from all \\(625\\), so \\(625 − 256\\), which is \\(369\\).",
        "misconceptionId": "G8-COMPLEMENT:d2-B"
      },
      {
        "text": "\\(624\\) plans",
        "correct": false,
        "feedback": "Chose \\(624\\) plans. Subtracted \\(1\\) from all \\(625\\) plans, \\(625 − 1\\), which is \\(624\\), as if only one plan had no A. The plans with no A number \\(256\\), so \\(625 − 256\\), which is \\(369\\).",
        "misconceptionId": "G8-COMPLEMENT:d2-C"
      },
      {
        "text": "\\(500\\) plans",
        "correct": false,
        "feedback": "Chose \\(500\\) plans. Counted the plans with A on one given day, \\(5 × 5 × 5 = 125\\), and added over the \\(4\\) days, \\(4 × 125 = 500\\), which counts plans with several A's more than once. All minus none gives \\(625 − 256\\), which is \\(369\\).",
        "misconceptionId": "G8-PROBTOTAL:d2-D"
      }
    ],
    "backward": "Stage 9 Chapter 12 covers 'not' as an outcome; counting the not-case is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d2-B",
        "description": "Chose \\(256\\) plans",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(4 × 4 × 4 × 4 = 256\\), the plans with no activity A, and stopped there.",
        "remediation": "Those are removed from all \\(625\\), so \\(625 − 256\\), which is \\(369\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d2-C",
        "description": "Chose \\(624\\) plans",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted \\(1\\) from all \\(625\\) plans, \\(625 − 1\\), which is \\(624\\), as if only one plan had no A.",
        "remediation": "The plans with no A number \\(256\\), so \\(625 − 256\\), which is \\(369\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d2-D",
        "description": "Chose \\(500\\) plans",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the plans with A on one given day, \\(5 × 5 × 5 = 125\\), and added over the \\(4\\) days, \\(4 × 125 = 500\\), which counts plans with several A's more than once.",
        "remediation": "All minus none gives \\(625 − 256\\), which is \\(369\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "S",
    "question": "\\(6\\) different cards are laid in a row. How many orders are possible?",
    "options": [
      {
        "text": "\\(120\\) orders",
        "correct": false,
        "feedback": "Chose \\(120\\) orders. Multiplied three terms, \\(6 × 5 × 4 = 120\\), and stopped, but all \\(6\\) places are filled. The right working is \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\).",
        "misconceptionId": "G8-OTHER:d3-A"
      },
      {
        "text": "\\(720\\) orders",
        "correct": true,
        "feedback": "Correct. The places have \\(6\\), then \\(5\\), then \\(4\\), then \\(3\\), then \\(2\\), then \\(1\\) cards to choose from, so \\(6\\)! = \\(720\\) because \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\), which gives \\(720\\) orders."
      },
      {
        "text": "\\(36\\) orders",
        "correct": false,
        "feedback": "Chose \\(36\\) orders. Multiplied \\(6 × 6 = 36\\), as if every place could use all \\(6\\) cards, but a card already laid cannot be used again. Each place has one fewer choice.",
        "misconceptionId": "G8-REPEATRULE:d3-C"
      },
      {
        "text": "\\(21\\) orders",
        "correct": false,
        "feedback": "Chose \\(21\\) orders. Added \\(6\\), \\(5\\), \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to get \\(21\\) instead of multiplying, but the choices for the places multiply.",
        "misconceptionId": "G8-OPSWAP:d3-D"
      }
    ],
    "backward": "Grade \\(6\\) Chapter 3 covers a product of consecutive whole numbers; counting arrangements with \\(n\\)! is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d3-A",
        "description": "Chose \\(120\\) orders",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied three terms, \\(6 × 5 × 4 = 120\\), and stopped, but all \\(6\\) places are filled.",
        "remediation": "The right working is \\(6 × 5 × 4 × 3 × 2 × 1 = 720\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d3-C",
        "description": "Chose \\(36\\) orders",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(6 × 6 = 36\\), as if every place could use all \\(6\\) cards, but a card already laid cannot be used again.",
        "remediation": "Each place has one fewer choice."
      },
      {
        "misconceptionId": "G8-OPSWAP:d3-D",
        "description": "Chose \\(21\\) orders",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\), \\(5\\), \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to get \\(21\\) instead of multiplying, but the choices for the places multiply.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "S",
    "question": "A language club has \\(90\\) pupils. Each pupil studies French, Spanish, both or neither. How many pupils study both? Venn: only French \\(34\\), both ☐, only Spanish \\(29\\), neither \\(9\\)",
    "options": [
      {
        "text": "\\(27\\) pupils",
        "correct": false,
        "feedback": "Chose \\(27\\) pupils. Subtracted only the two 'only' cells from \\(90\\), \\(90 − 34 − 29 = 27\\), and left the \\(9\\) 'neither' pupils in the count; they are outside the overlap as well, so \\(27 − 9 = 18\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-A"
      },
      {
        "text": "\\(63\\) pupils",
        "correct": false,
        "feedback": "Chose \\(63\\) pupils. Added the two 'only' cells, \\(34 + 29 = 63\\), and gave that sum as the overlap; the overlap is what remains of the \\(90\\) after every other cell, \\(90 − 72 = 18\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-B"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": true,
        "feedback": "Correct. The known cells hold \\(34 + 29 + 9 = 72\\) pupils, so the overlap is \\(90 − 72 = 18\\) pupils."
      },
      {
        "text": "\\(72\\) pupils",
        "correct": false,
        "feedback": "Chose \\(72\\) pupils. Added the three known cells, \\(34 + 29 + 9 = 72\\), and stopped; those pupils are outside the overlap, so the overlap is \\(90 − 72 = 18\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to find a missing region by counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d4-A",
        "description": "Chose \\(27\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted only the two 'only' cells from \\(90\\), \\(90 − 34 − 29 = 27\\), and left the \\(9\\) 'neither' pupils in the count; they are outside the overlap as well, so \\(27 − 9 = 18\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-B",
        "description": "Chose \\(63\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two 'only' cells, \\(34 + 29 = 63\\), and gave that sum as the overlap; the overlap is what remains of the \\(90\\) after every other cell, \\(90 − 72 = 18\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-D",
        "description": "Chose \\(72\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three known cells, \\(34 + 29 + 9 = 72\\), and stopped; those pupils are outside the overlap, so the overlap is \\(90 − 72 = 18\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "tier": "C",
    "question": "A committee of \\(4\\) is chosen from \\(10\\) people, and then one of the \\(4\\) is made chair. Two results differ if the committee or the chair is different. How many different results are there?",
    "options": [
      {
        "text": "\\(210\\) choices",
        "correct": false,
        "feedback": "Chose \\(210\\) choices. Found the committees, \\(10C4\\) = \\(210\\), and stopped before the chair. Each committee has \\(4\\) possible chairs, so the results are \\(210 × 4 = 840\\).",
        "misconceptionId": "G8-OTHER:d5-A"
      },
      {
        "text": "\\(840\\) choices",
        "correct": true,
        "feedback": "Correct. The committees number \\(10C4\\) = \\(210\\), from \\(10 × 9 × 8 × 7 = 5\\,040\\) and \\(5\\,040 ÷ 24 = 210\\). Each committee has \\(4\\) possible chairs, so \\(210 × 4 = 840\\)."
      },
      {
        "text": "\\(214\\) choices",
        "correct": false,
        "feedback": "Chose \\(214\\) choices. Added \\(210\\) and \\(4\\) to reach \\(214\\), when each of the \\(210\\) committees has its own \\(4\\) chairs. The counts are multiplied, so \\(210 × 4 = 840\\).",
        "misconceptionId": "G8-CASEWORK:d5-C"
      },
      {
        "text": "\\(5\\,040\\) choices",
        "correct": false,
        "feedback": "Chose \\(5\\,040\\) choices. Multiplied \\(10 × 9 × 8 × 7 = 5\\,040\\), which counts the same \\(4\\) people in every order as different results. Only the chair matters, not the order of the others, so the committees are \\(5\\,040 ÷ 24 = 210\\) and the results \\(210 × 4 = 840\\).",
        "misconceptionId": "G8-COUNT:d5-D"
      }
    ],
    "backward": "Earlier in this chapter order was divided out of ordered picks; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d5-A",
        "description": "Chose \\(210\\) choices",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the committees, \\(10C4\\) = \\(210\\), and stopped before the chair.",
        "remediation": "Each committee has \\(4\\) possible chairs, so the results are \\(210 × 4 = 840\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d5-C",
        "description": "Chose \\(214\\) choices",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added \\(210\\) and \\(4\\) to reach \\(214\\), when each of the \\(210\\) committees has its own \\(4\\) chairs.",
        "remediation": "The counts are multiplied, so \\(210 × 4 = 840\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d5-D",
        "description": "Chose \\(5\\,040\\) choices",
        "rootCause": "Counting Off-By-One — Multiplied \\(10 × 9 × 8 × 7 = 5\\,040\\), which counts the same \\(4\\) people in every order as different results.",
        "remediation": "Only the chair matters, not the order of the others, so the committees are \\(5\\,040 ÷ 24 = 210\\) and the results \\(210 × 4 = 840\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Every ticket shows a word that uses the letters X, Y and Z once each, and no word begins with X. How many tickets must be drawn to be sure that \\(4\\) of them show the same word?",
    "options": [
      {
        "text": "\\(12\\) draws",
        "correct": false,
        "feedback": "Chose \\(12\\) draws. Allowed \\(3\\) tickets for each of the \\(4\\) words, \\(3 × 4 = 12\\), and stopped. With \\(12\\) tickets there can still be exactly \\(3\\) of each word, so one more draw is needed: \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-REPEATRULE:d6-A"
      },
      {
        "text": "\\(17\\) draws",
        "correct": false,
        "feedback": "Chose \\(17\\) draws. Allowed \\(4\\) tickets for each word before the next draw, \\(4 × 4 = 16\\), and \\(16\\) plus \\(1\\) is \\(17\\), but only \\(3\\) of a word can be avoided if \\(4\\) of a word is to be forced. Use \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-REPEATRULE:d6-B"
      },
      {
        "text": "\\(19\\) draws",
        "correct": false,
        "feedback": "Chose \\(19\\) draws. Counted all \\(6\\) words instead of the \\(4\\) allowed, \\(3 × 6 = 18\\), and \\(18\\) plus \\(1\\) is \\(19\\), and so ignored the rule that no word begins with X. The allowed words are \\(6\\) minus \\(2\\) is \\(4\\), so \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-CONDITION:d6-C"
      },
      {
        "text": "\\(13\\) draws",
        "correct": true,
        "feedback": "Correct. The words are the \\(3 × 2 × 1 = 6\\) arrangements minus the \\(2 × 1 = 2\\) that begin with X: \\(6\\) minus \\(2\\) is \\(4\\) words. To avoid \\(4\\) of one word, draw at most \\(3\\) of each: \\(3 × 4 = 12\\) tickets. The next ticket forces \\(4\\) of a word: \\(12\\) plus \\(1\\) is \\(13\\), so \\(13\\) draws."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d6-A",
        "description": "Chose \\(12\\) draws",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed \\(3\\) tickets for each of the \\(4\\) words, \\(3 × 4 = 12\\), and stopped.",
        "remediation": "With \\(12\\) tickets there can still be exactly \\(3\\) of each word, so one more draw is needed: \\(12\\) plus \\(1\\) is \\(13\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d6-B",
        "description": "Chose \\(17\\) draws",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed \\(4\\) tickets for each word before the next draw, \\(4 × 4 = 16\\), and \\(16\\) plus \\(1\\) is \\(17\\), but only \\(3\\) of a word can be avoided if \\(4\\) of a word is to be forced.",
        "remediation": "Use \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d6-C",
        "description": "Chose \\(19\\) draws",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(6\\) words instead of the \\(4\\) allowed, \\(3 × 6 = 18\\), and \\(18\\) plus \\(1\\) is \\(19\\), and so ignored the rule that no word begins with X.",
        "remediation": "The allowed words are \\(6\\) minus \\(2\\) is \\(4\\), so \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "tier": "C",
    "question": "A frog starts on the ground, stair \\(0\\), and climbs \\(7\\) stairs, jumping \\(1\\) or \\(2\\) stairs at a time. In how many ways can it reach stair \\(7\\)?",
    "options": [
      {
        "text": "\\(21\\) ways",
        "correct": true,
        "feedback": "Correct. Each stair is reached from one stair back or from two stairs back, so add the two earlier counts: \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(8\\), \\(13\\), \\(21\\). Stair \\(7\\) gives \\(21\\)."
      },
      {
        "text": "\\(34\\) ways",
        "correct": false,
        "feedback": "Chose \\(34\\) ways. Went one stair too far and gave the count for stair \\(8\\), which is \\(34\\). Stair \\(7\\) is \\(8 + 13\\), which is \\(21\\).",
        "misconceptionId": "G8-OTHER:d7-B"
      },
      {
        "text": "\\(7\\) ways",
        "correct": false,
        "feedback": "Chose \\(7\\) ways. Added only one earlier count plus \\(1\\) at each stair, so the table grew \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\). Each stair adds the two earlier counts, so stair \\(7\\) gives \\(8 + 13\\), which is \\(21\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(13\\) ways",
        "correct": false,
        "feedback": "Chose \\(13\\) ways. Stopped the table one stair early and gave the count for stair \\(6\\), which is \\(13\\). Stair \\(7\\) adds the counts for stairs \\(5\\) and \\(6\\), so \\(8 + 13\\), which is \\(21\\).",
        "misconceptionId": "G8-MULTIPLES:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d7-B",
        "description": "Chose \\(34\\) ways",
        "rootCause": "Not Yet Grouped (Grade 8) — Went one stair too far and gave the count for stair \\(8\\), which is \\(34\\).",
        "remediation": "Stair \\(7\\) is \\(8 + 13\\), which is \\(21\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d7-C",
        "description": "Chose \\(7\\) ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only one earlier count plus \\(1\\) at each stair, so the table grew \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\).",
        "remediation": "Each stair adds the two earlier counts, so stair \\(7\\) gives \\(8 + 13\\), which is \\(21\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d7-D",
        "description": "Chose \\(13\\) ways",
        "rootCause": "Multiple Missed When Counting in a Table — Stopped the table one stair early and gave the count for stair \\(6\\), which is \\(13\\).",
        "remediation": "Stair \\(7\\) adds the counts for stairs \\(5\\) and \\(6\\), so \\(8 + 13\\), which is \\(21\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "H",
    "question": "A \\(1\\) by \\(7\\) strip is tiled with identical \\(1\\) by \\(1\\) tiles and identical \\(1\\) by \\(2\\) tiles. Tilings differ if the arrangement differs. How many tilings use at least two \\(1\\) by \\(2\\) tiles?",
    "options": [
      {
        "text": "\\(20\\) tilings",
        "correct": false,
        "feedback": "Chose \\(20\\) tilings. Subtracted only the \\(1\\) tiling with no \\(1\\) by \\(2\\) tile from all \\(21\\), \\(21 − 1\\), which is \\(20\\), so it keeps the \\(6\\) tilings with exactly one \\(1\\) by \\(2\\) tile. Fewer than two means \\(1 + 6\\), which is \\(7\\), tilings, so \\(21 − 7\\), which is \\(14\\).",
        "misconceptionId": "G8-COMPLEMENT:d8-A"
      },
      {
        "text": "\\(21\\) tilings",
        "correct": false,
        "feedback": "Chose \\(21\\) tilings. Counted all tilings of the \\(1\\) by \\(7\\) strip, \\(8 + 13\\), which is \\(21\\), and did not remove those with fewer than two \\(1\\) by \\(2\\) tiles. Those are \\(1 + 6\\), which is \\(7\\), tilings, so \\(21 − 7\\), which is \\(14\\).",
        "misconceptionId": "G8-COUNT:d8-B"
      },
      {
        "text": "\\(14\\) tilings",
        "correct": true,
        "feedback": "Correct. Strips of \\(1\\) to \\(7\\) cells have \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(8\\), \\(13\\), \\(21\\) tilings, each the sum of the two before it, so \\(8 + 13\\), which is \\(21\\), tilings in all. With no \\(1\\) by \\(2\\) tile there is \\(1\\) tiling, and with exactly one that tile has \\(6\\) places, so \\(6\\) tilings. At least two gives \\(21 − 1 − 6\\), which is \\(14\\)."
      },
      {
        "text": "\\(10\\) tilings",
        "correct": false,
        "feedback": "Chose \\(10\\) tilings. Counted only the tilings with exactly two \\(1\\) by \\(2\\) tiles, \\(5C2\\) = \\(10\\), and left out those with three, \\(4C3\\) = \\(4\\). At least two means \\(10 + 4\\), which is \\(14\\).",
        "misconceptionId": "G8-ATLEAST:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d8-A",
        "description": "Chose \\(20\\) tilings",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted only the \\(1\\) tiling with no \\(1\\) by \\(2\\) tile from all \\(21\\), \\(21 − 1\\), which is \\(20\\), so it keeps the \\(6\\) tilings with exactly one \\(1\\) by \\(2\\) tile.",
        "remediation": "Fewer than two means \\(1 + 6\\), which is \\(7\\), tilings, so \\(21 − 7\\), which is \\(14\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d8-B",
        "description": "Chose \\(21\\) tilings",
        "rootCause": "Counting Off-By-One — Counted all tilings of the \\(1\\) by \\(7\\) strip, \\(8 + 13\\), which is \\(21\\), and did not remove those with fewer than two \\(1\\) by \\(2\\) tiles.",
        "remediation": "Those are \\(1 + 6\\), which is \\(7\\), tilings, so \\(21 − 7\\), which is \\(14\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d8-D",
        "description": "Chose \\(10\\) tilings",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted only the tilings with exactly two \\(1\\) by \\(2\\) tiles, \\(5C2\\) = \\(10\\), and left out those with three, \\(4C3\\) = \\(4\\).",
        "remediation": "At least two means \\(10 + 4\\), which is \\(14\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "C",
    "question": "\\(7\\) different flags hang in a row. In \\(1\\,440\\) of the hangings the red and blue flags are next to each other. How many hangings have them NOT next to each other?",
    "options": [
      {
        "text": "\\(1\\,440\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(1\\,440\\) arrangements. Gave the number from the question, the hangings where red and blue ARE next to each other, but the question asks for the other hangings.",
        "misconceptionId": "G8-WRONGQ:d9-A"
      },
      {
        "text": "\\(3\\,600\\) arrangements",
        "correct": true,
        "feedback": "Correct. All hangings: \\(7\\)! = \\(5\\,040\\). Subtracting the \\(1\\,440\\) hangings with red and blue together leaves \\(3\\,600\\), which gives \\(3\\,600\\) arrangements."
      },
      {
        "text": "\\(2\\,520\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(2\\,520\\) arrangements. Halved \\(5\\,040\\) to get \\(2\\,520\\), assuming half of the hangings keep the two flags apart, but the together count is \\(1\\,440\\), not \\(2\\,520\\).",
        "misconceptionId": "G8-MULTIPLES:d9-C"
      },
      {
        "text": "\\(5\\,040\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(5\\,040\\) arrangements. Gave \\(7\\)! = \\(5\\,040\\), all the hangings, and ignored the \\(1\\,440\\) in which red and blue are next to each other.",
        "misconceptionId": "G8-CONDITION:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d9-A",
        "description": "Chose \\(1\\,440\\) arrangements",
        "rootCause": "Wrong Value Reported — Gave the number from the question, the hangings where red and blue ARE next to each other, but the question asks for the other hangings.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d9-C",
        "description": "Chose \\(2\\,520\\) arrangements",
        "rootCause": "Multiple Missed When Counting in a Table — Halved \\(5\\,040\\) to get \\(2\\,520\\), assuming half of the hangings keep the two flags apart, but the together count is \\(1\\,440\\), not \\(2\\,520\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G8-CONDITION:d9-D",
        "description": "Chose \\(5\\,040\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave \\(7\\)! = \\(5\\,040\\), all the hangings, and ignored the \\(1\\,440\\) in which red and blue are next to each other.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "C",
    "question": "A shelf holds many books written in \\(5\\) languages. Books are taken without looking at the language. What is the fewest number of books that must be taken to be sure that \\(4\\) of them are in the same language?",
    "options": [
      {
        "text": "\\(16\\) books",
        "correct": true,
        "feedback": "Correct. The worst case takes \\(4 − 1 = 3\\) books in each of the \\(5\\) languages, \\(3 × 5 = 15\\) books, with no language reaching \\(4\\); the next book makes \\(4\\) of one language, so \\(15 + 1 = 16\\) books."
      },
      {
        "text": "\\(15\\) books",
        "correct": false,
        "feedback": "Chose \\(15\\) books. Found the worst case, \\(3\\) of each of the \\(5\\) languages, \\(3 × 5 = 15\\) books, and stopped; the \\(15\\) can still avoid \\(4\\) of a kind, so one more book gives \\(15 + 1 = 16\\) books.",
        "misconceptionId": "G8-CASEWORK:d10-B"
      },
      {
        "text": "\\(20\\) books",
        "correct": false,
        "feedback": "Chose \\(20\\) books. Multiplied the languages by the number wanted, \\(5 × 4 = 20\\), as if \\(4\\) of every language were needed; the worst case has only \\(3\\) of each, \\(3 × 5 = 15\\) books, and one more gives \\(16\\).",
        "misconceptionId": "G8-CASEWORK:d10-C"
      },
      {
        "text": "\\(19\\) books",
        "correct": false,
        "feedback": "Chose \\(19\\) books. Added the number wanted to the worst case, \\(3 × 5 + 4 = 19\\), instead of adding one book; the 16th book already makes \\(4\\) of a language, so \\(15 + 1 = 16\\) books.",
        "misconceptionId": "G8-OPSWAP:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d10-B",
        "description": "Chose \\(15\\) books",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Found the worst case, \\(3\\) of each of the \\(5\\) languages, \\(3 × 5 = 15\\) books, and stopped; the \\(15\\) can still avoid \\(4\\) of a kind, so one more book gives \\(15 + 1 = 16\\) books.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:d10-C",
        "description": "Chose \\(20\\) books",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the languages by the number wanted, \\(5 × 4 = 20\\), as if \\(4\\) of every language were needed; the worst case has only \\(3\\) of each, \\(3 × 5 = 15\\) books, and one more gives \\(16\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-OPSWAP:d10-D",
        "description": "Chose \\(19\\) books",
        "rootCause": "Wrong Operation Substituted — Added the number wanted to the worst case, \\(3 × 5 + 4 = 19\\), instead of adding one book; the 16th book already makes \\(4\\) of a language, so \\(15 + 1 = 16\\) books.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "tier": "C",
    "question": "A committee of \\(5\\) is chosen from \\(11\\) people. Person P must be on the committee and person Q must not be on it. How many different committees are there?",
    "options": [
      {
        "text": "\\(462\\) committees",
        "correct": false,
        "feedback": "Chose \\(462\\) committees. Chose any \\(5\\) of the \\(11\\) people, \\(11C5\\) = \\(462\\), and ignored both rules. Person P is fixed in and person Q is out, which changes both the people available and the places left.",
        "misconceptionId": "G8-OVERLAP:d11-A"
      },
      {
        "text": "\\(210\\) committees",
        "correct": false,
        "feedback": "Chose \\(210\\) committees. Fixed person P in and chose \\(4\\) more from the other \\(10\\), \\(10C4\\) = \\(210\\), but left person Q among them. Person Q is out too, so the \\(4\\) more come from \\(9\\) people.",
        "misconceptionId": "G8-OTHER:d11-B"
      },
      {
        "text": "\\(252\\) committees",
        "correct": false,
        "feedback": "Chose \\(252\\) committees. Left person Q out and chose \\(5\\) of the other \\(10\\), \\(10C5\\) = \\(252\\), but never fixed person P in. Person P fills one place, so only \\(4\\) places remain.",
        "misconceptionId": "G8-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(126\\) committees",
        "correct": true,
        "feedback": "Correct. Person P fills one of the \\(5\\) places and person Q is out, so \\(4\\) more are chosen from the other \\(9\\) people. There are \\(9 × 8 × 7 × 6 = 3\\,024\\) ordered picks, and \\(3\\,024 ÷ 24 = 126\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a team with one named player fixed in.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d11-A",
        "description": "Chose \\(462\\) committees",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Chose any \\(5\\) of the \\(11\\) people, \\(11C5\\) = \\(462\\), and ignored both rules.",
        "remediation": "Person P is fixed in and person Q is out, which changes both the people available and the places left."
      },
      {
        "misconceptionId": "G8-OTHER:d11-B",
        "description": "Chose \\(210\\) committees",
        "rootCause": "Not Yet Grouped (Grade 8) — Fixed person P in and chose \\(4\\) more from the other \\(10\\), \\(10C4\\) = \\(210\\), but left person Q among them.",
        "remediation": "Person Q is out too, so the \\(4\\) more come from \\(9\\) people."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-C",
        "description": "Chose \\(252\\) committees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left person Q out and chose \\(5\\) of the other \\(10\\), \\(10C5\\) = \\(252\\), but never fixed person P in.",
        "remediation": "Person P fills one place, so only \\(4\\) places remain."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Two different objects are taken from a box and given first place and second place. This can be done in \\(30\\) ways. How many objects are in the box?",
    "options": [
      {
        "text": "\\(5\\) objects",
        "correct": false,
        "feedback": "Chose \\(5\\) objects. Found \\(6 × 5 = 30\\) and took the last factor, \\(5\\), as the number of objects. The first place can go to any object, so the first factor \\(6\\) is the number of objects, and the second place has \\(6\\) minus \\(1\\) is \\(5\\) choices.",
        "misconceptionId": "G8-FACTORS:d12-A"
      },
      {
        "text": "\\(30\\) objects",
        "correct": false,
        "feedback": "Chose \\(30\\) objects. Took the number of ways as the number of objects. \\(30\\) is the count of outcomes, and \\(6 × 5 = 30\\) shows that \\(6\\) objects are in the box.",
        "misconceptionId": "G8-OTHER:d12-B"
      },
      {
        "text": "\\(6\\) objects",
        "correct": true,
        "feedback": "Correct. With \\(n\\) objects the first place has \\(n\\) choices and the second has one fewer, so the count is \\(n\\) times one fewer than \\(n\\), and it must be \\(30\\). The two consecutive numbers with product \\(30\\) are \\(6\\) and \\(5\\), so the larger one is the number of objects: \\(6P2\\) = \\(30\\). There are \\(6\\) objects."
      },
      {
        "text": "\\(7\\) objects",
        "correct": false,
        "feedback": "Chose \\(7\\) objects. Found \\(6 × 5 = 30\\) and read the \\(6\\) as the choices for the second place, so added \\(1\\) to get \\(7\\). The second place has one fewer choice than the first, so \\(6\\) is the choices for the first place, and the second place has \\(5\\).",
        "misconceptionId": "G8-REPEATRULE:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d12-A",
        "description": "Chose \\(5\\) objects",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Found \\(6 × 5 = 30\\) and took the last factor, \\(5\\), as the number of objects.",
        "remediation": "The first place can go to any object, so the first factor \\(6\\) is the number of objects, and the second place has \\(6\\) minus \\(1\\) is \\(5\\) choices."
      },
      {
        "misconceptionId": "G8-OTHER:d12-B",
        "description": "Chose \\(30\\) objects",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the number of ways as the number of objects.",
        "remediation": "\\(30\\) is the count of outcomes, and \\(6 × 5 = 30\\) shows that \\(6\\) objects are in the box."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d12-D",
        "description": "Chose \\(7\\) objects",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Found \\(6 × 5 = 30\\) and read the \\(6\\) as the choices for the second place, so added \\(1\\) to get \\(7\\).",
        "remediation": "The second place has one fewer choice than the first, so \\(6\\) is the choices for the first place, and the second place has \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "tier": "T",
    "question": "A code is a letter, then a digit, then a symbol. The letter is one of A, B, C, D, E. After A or E the digit has \\(4\\) choices; after any other letter it has \\(2\\) choices. The symbol has \\(3\\) choices. How many codes are there?",
    "options": [
      {
        "text": "\\(24\\) codes",
        "correct": false,
        "feedback": "Chose \\(24\\) codes. Counted only the cases after A or E, \\(2 × 4 × 3 = 24\\), and left out B, C and D. Those add \\(3 × 2 × 3 = 18\\), so \\(24 + 18\\), which is \\(42\\).",
        "misconceptionId": "G8-CASEWORK:d13-A"
      },
      {
        "text": "\\(12\\) codes",
        "correct": false,
        "feedback": "Chose \\(12\\) codes. Added \\(5 + 4 + 3\\), which is \\(12\\), instead of multiplying the stages. The stages multiply within each case, so \\(24 + 18\\), which is \\(42\\).",
        "misconceptionId": "G8-OPSWAP:d13-B"
      },
      {
        "text": "\\(42\\) codes",
        "correct": true,
        "feedback": "Correct. Letters A and E give \\(2 × 4 × 3 = 24\\). Letters B, C and D give \\(3 × 2 × 3 = 18\\). Then \\(24 + 18\\), which is \\(42\\)."
      },
      {
        "text": "\\(60\\) codes",
        "correct": false,
        "feedback": "Chose \\(60\\) codes. Gave every letter the \\(4\\) digit choices, \\(5 × 4 × 3 = 60\\), as if the digit stage were the same size after every letter. After B, C or D it is \\(2\\), so \\(24 + 18\\), which is \\(42\\).",
        "misconceptionId": "G8-OTHER:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d13-A",
        "description": "Chose \\(24\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the cases after A or E, \\(2 × 4 × 3 = 24\\), and left out B, C and D.",
        "remediation": "Those add \\(3 × 2 × 3 = 18\\), so \\(24 + 18\\), which is \\(42\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d13-B",
        "description": "Chose \\(12\\) codes",
        "rootCause": "Wrong Operation Substituted — Added \\(5 + 4 + 3\\), which is \\(12\\), instead of multiplying the stages.",
        "remediation": "The stages multiply within each case, so \\(24 + 18\\), which is \\(42\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d13-D",
        "description": "Chose \\(60\\) codes",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave every letter the \\(4\\) digit choices, \\(5 × 4 × 3 = 60\\), as if the digit stage were the same size after every letter.",
        "remediation": "After B, C or D it is \\(2\\), so \\(24 + 18\\), which is \\(42\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "tier": "T",
    "question": "Put \\(8\\) identical coins into \\(3\\) identical purses, where a purse may stay empty. How many partitions are there?",
    "options": [
      {
        "text": "\\(10\\) partitions",
        "correct": true,
        "feedback": "Correct. One purse used has sizes (\\(8\\), \\(0\\), \\(0\\)), which is \\(1\\) partition. Two purses used have sizes (\\(7\\), \\(1\\)), (\\(6\\), \\(2\\)), (\\(5\\), \\(3\\)) and (\\(4\\), \\(4\\)), which is \\(4\\). Three purses used have sizes (\\(6\\), \\(1\\), \\(1\\)), (\\(5\\), \\(2\\), \\(1\\)), (\\(4\\), \\(3\\), \\(1\\)), (\\(4\\), \\(2\\), \\(2\\)) and (\\(3\\), \\(3\\), \\(2\\)), which is \\(5\\). The cases are separate, so \\(1 + 4 + 5\\), which is \\(10\\)."
      },
      {
        "text": "\\(45\\) partitions",
        "correct": false,
        "feedback": "Chose \\(45\\) partitions. Counted each order of the purse sizes as a different partition, \\(3 + 6 + 6 + 6 + 3 + 3 + 6 + 6 + 3 + 3\\), which is \\(45\\), but the purses are identical. Only the set of sizes matters, so \\(1 + 4 + 5\\), which is \\(10\\).",
        "misconceptionId": "G8-COUNT:d14-B"
      },
      {
        "text": "\\(5\\) partitions",
        "correct": false,
        "feedback": "Chose \\(5\\) partitions. Counted only the partitions that use all three purses and left out those with an empty purse. Those add \\(1 + 4\\), which is \\(5\\), more, so \\(5 + 5\\), which is \\(10\\).",
        "misconceptionId": "G8-COUNT:d14-C"
      },
      {
        "text": "\\(9\\) partitions",
        "correct": false,
        "feedback": "Chose \\(9\\) partitions. Counted the splits that use two or three purses, \\(4 + 5\\), which is \\(9\\), and left out all \\(8\\) coins in one purse. That case adds \\(1\\), so \\(9 + 1\\), which is \\(10\\).",
        "misconceptionId": "G8-COUNT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d14-B",
        "description": "Chose \\(45\\) partitions",
        "rootCause": "Counting Off-By-One — Counted each order of the purse sizes as a different partition, \\(3 + 6 + 6 + 6 + 3 + 3 + 6 + 6 + 3 + 3\\), which is \\(45\\), but the purses are identical.",
        "remediation": "Only the set of sizes matters, so \\(1 + 4 + 5\\), which is \\(10\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d14-C",
        "description": "Chose \\(5\\) partitions",
        "rootCause": "Counting Off-By-One — Counted only the partitions that use all three purses and left out those with an empty purse.",
        "remediation": "Those add \\(1 + 4\\), which is \\(5\\), more, so \\(5 + 5\\), which is \\(10\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d14-D",
        "description": "Chose \\(9\\) partitions",
        "rootCause": "Counting Off-By-One — Counted the splits that use two or three purses, \\(4 + 5\\), which is \\(9\\), and left out all \\(8\\) coins in one purse.",
        "remediation": "That case adds \\(1\\), so \\(9 + 1\\), which is \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "T",
    "question": "How many different arrangements are there of the letters of the word CLASSES?",
    "options": [
      {
        "text": "\\(1\\,680\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(1\\,680\\) arrangements. Divided \\(5\\,040\\) by \\(3\\) to get \\(1\\,680\\), using the number of S's, but swapping the \\(3\\) S's can be done in \\(3\\)! = \\(6\\) ways, so the division is by \\(6\\).",
        "misconceptionId": "G8-SWAP:d15-A"
      },
      {
        "text": "\\(2\\,520\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(2\\,520\\) arrangements. Divided \\(5\\,040\\) by \\(2\\) to get \\(2\\,520\\), counting only two S's, but CLASSES has an S in the 4th, 5th and 7th places, which is three S's.",
        "misconceptionId": "G8-COUNT:d15-B"
      },
      {
        "text": "\\(140\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(140\\) arrangements. Divided \\(5\\,040\\) by \\(36\\) to get \\(140\\), using \\(3\\)! twice, but only the S's repeat; the letters C, L, A and E are all different.",
        "misconceptionId": "G8-REPEATRULE:d15-C"
      },
      {
        "text": "\\(840\\) arrangements",
        "correct": true,
        "feedback": "Correct. \\(7\\) letters give \\(7\\)! = \\(5\\,040\\) arrangements if all were different. The \\(3\\) S's can swap in \\(3\\)! = \\(6\\) ways without changing the word, so \\(5\\,040 ÷ 6 = 840\\), which gives \\(840\\) arrangements."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d15-A",
        "description": "Chose \\(1\\,680\\) arrangements",
        "rootCause": "Values Swapped (Order Confused) — Divided \\(5\\,040\\) by \\(3\\) to get \\(1\\,680\\), using the number of S's, but swapping the \\(3\\) S's can be done in \\(3\\)! = \\(6\\) ways, so the division is by \\(6\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-COUNT:d15-B",
        "description": "Chose \\(2\\,520\\) arrangements",
        "rootCause": "Counting Off-By-One — Divided \\(5\\,040\\) by \\(2\\) to get \\(2\\,520\\), counting only two S's, but CLASSES has an S in the 4th, 5th and 7th places, which is three S's.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d15-C",
        "description": "Chose \\(140\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Divided \\(5\\,040\\) by \\(36\\) to get \\(140\\), using \\(3\\)! twice, but only the S's repeat; the letters C, L, A and E are all different.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "T",
    "question": "Clubs A, B and C have \\(20\\), \\(17\\) and \\(15\\) members. The Venn shows the people in exactly two clubs and the people in all three. How many people are in at least one club? Venn: A+B \\(5\\), A+C \\(4\\), B+C \\(3\\), all three \\(2\\)",
    "options": [
      {
        "text": "\\(42\\) people",
        "correct": false,
        "feedback": "Chose \\(42\\) people. Subtracted the three printed cells as the overlaps, \\(52 − 12 = 40\\), and then added \\(2\\); those cells leave out the \\(2\\) people in all three clubs, so A and B share \\(7\\), not \\(5\\), the overlaps total \\(18\\) and \\(52 − 18 + 2 = 36\\).",
        "misconceptionId": "G8-COMPLEMENT:d16-A"
      },
      {
        "text": "\\(36\\) people",
        "correct": true,
        "feedback": "Correct. The clubs add up to \\(20 + 17 + 15 = 52\\). A and B share \\(5 + 2 = 7\\), A and C share \\(4 + 2 = 6\\) and B and C share \\(3 + 2 = 5\\), which is \\(18\\) in all. The \\(2\\) people in all three clubs were counted three times and removed three times, so add them back: \\(52 − 18 + 2 = 36\\) people."
      },
      {
        "text": "\\(34\\) people",
        "correct": false,
        "feedback": "Chose \\(34\\) people. Subtracted the three overlaps, \\(52 − 18 = 34\\), and never added back the \\(2\\) people in all three clubs; they were removed three times after being counted three times, so \\(34 + 2 = 36\\).",
        "misconceptionId": "G8-OVERLAP:d16-C"
      },
      {
        "text": "\\(32\\) people",
        "correct": false,
        "feedback": "Chose \\(32\\) people. Subtracted the people in all three clubs as well, \\(52 − 18 − 2 = 32\\), as if they were one more overlap; they have to be put back once, so \\(34 + 2 = 36\\) people.",
        "misconceptionId": "G8-OVERLAP:d16-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to the union of three sets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d16-A",
        "description": "Chose \\(42\\) people",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted the three printed cells as the overlaps, \\(52 − 12 = 40\\), and then added \\(2\\); those cells leave out the \\(2\\) people in all three clubs, so A and B share \\(7\\), not \\(5\\), the overlaps total \\(18\\) and \\(52 − 18 + 2 = 36\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-OVERLAP:d16-C",
        "description": "Chose \\(34\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the three overlaps, \\(52 − 18 = 34\\), and never added back the \\(2\\) people in all three clubs; they were removed three times after being counted three times, so \\(34 + 2 = 36\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d16-D",
        "description": "Chose \\(32\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the people in all three clubs as well, \\(52 − 18 − 2 = 32\\), as if they were one more overlap; they have to be put back once, so \\(34 + 2 = 36\\) people.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Selections",
    "tier": "H",
    "question": "A set has \\(8\\) different objects, and one of them is a pen. How many subsets contain the pen and at least \\(2\\) other objects?",
    "options": [
      {
        "text": "\\(120\\) subsets",
        "correct": true,
        "feedback": "Correct. The pen is in, and each of the \\(7\\) other objects is in or out, so \\(2 × 2 × 2 × 2 × 2 × 2 × 2 = 128\\) subsets contain the pen. One has no other object and \\(7\\) have exactly one, so \\(128 − 1 − 7\\) gives \\(120\\)."
      },
      {
        "text": "\\(127\\) subsets",
        "correct": false,
        "feedback": "Chose \\(127\\) subsets. Took \\(1\\) from \\(128\\) to remove the subset holding the pen alone, but the \\(7\\) subsets with the pen and exactly one other object also have fewer than \\(2\\) others. Those \\(7\\) must go too, and \\(128 − 1 − 7\\) gives \\(120\\).",
        "misconceptionId": "G8-COMPLEMENT:d17-B"
      },
      {
        "text": "\\(247\\) subsets",
        "correct": false,
        "feedback": "Chose \\(247\\) subsets. Found \\(256 − 1 − 8\\) gives \\(247\\), the subsets of all \\(8\\) objects with at least \\(2\\) objects, and never fixed the pen in. The pen must be in the subset, so only the \\(7\\) other objects are free.",
        "misconceptionId": "G8-ATLEAST:d17-C"
      },
      {
        "text": "\\(128\\) subsets",
        "correct": false,
        "feedback": "Chose \\(128\\) subsets. Counted the \\(2 × 2 × 2 × 2 × 2 × 2 × 2 = 128\\) subsets that contain the pen, using the \\(7\\) other objects as in or out, and stopped. Some of those have no other object or only one, so they must be removed.",
        "misconceptionId": "G8-COUNT:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d17-B",
        "description": "Chose \\(127\\) subsets",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Took \\(1\\) from \\(128\\) to remove the subset holding the pen alone, but the \\(7\\) subsets with the pen and exactly one other object also have fewer than \\(2\\) others.",
        "remediation": "Those \\(7\\) must go too, and \\(128 − 1 − 7\\) gives \\(120\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d17-C",
        "description": "Chose \\(247\\) subsets",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Found \\(256 − 1 − 8\\) gives \\(247\\), the subsets of all \\(8\\) objects with at least \\(2\\) objects, and never fixed the pen in.",
        "remediation": "The pen must be in the subset, so only the \\(7\\) other objects are free."
      },
      {
        "misconceptionId": "G8-COUNT:d17-D",
        "description": "Chose \\(128\\) subsets",
        "rootCause": "Counting Off-By-One — Counted the \\(2 × 2 × 2 × 2 × 2 × 2 × 2 = 128\\) subsets that contain the pen, using the \\(7\\) other objects as in or out, and stopped.",
        "remediation": "Some of those have no other object or only one, so they must be removed."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "For how many whole numbers \\(n\\) from \\(1\\) to \\(20\\) does \\(n\\)! end in exactly \\(3\\) zeros?",
    "options": [
      {
        "text": "\\(6\\) integers",
        "correct": false,
        "feedback": "Chose \\(6\\) integers. Counted every \\(n\\) from \\(15\\) to \\(20\\), but \\(20\\)! includes the multiples \\(5\\), \\(10\\), \\(15\\), \\(20\\), so it ends in \\(4\\) zeros, not \\(3\\). Only \\(15\\) to \\(19\\) count: \\(5\\).",
        "misconceptionId": "G8-COUNT:d18-A"
      },
      {
        "text": "\\(15\\) integers",
        "correct": false,
        "feedback": "Chose \\(15\\) integers. Gave the smallest \\(n\\), \\(15\\), instead of counting the values of \\(n\\). The values are \\(15\\), \\(16\\), \\(17\\), \\(18\\) and \\(19\\), which is \\(5\\) values.",
        "misconceptionId": "G8-COUNT:d18-B"
      },
      {
        "text": "\\(5\\) integers",
        "correct": true,
        "feedback": "Correct. Zeros are limited by the factors \\(5\\), one from each multiple of \\(5\\) in \\(n\\)!. Exactly \\(3\\) zeros needs exactly \\(3\\) multiples of \\(5\\), which are \\(5\\), \\(10\\), \\(15\\). That holds from \\(n = 15\\) until the next multiple, \\(20\\), arrives. So \\(n = 15\\), \\(16\\), \\(17\\), \\(18\\), \\(19\\), which is \\(5\\) integers."
      },
      {
        "text": "\\(4\\) integers",
        "correct": false,
        "feedback": "Chose \\(4\\) integers. Counted only \\(16\\), \\(17\\), \\(18\\) and \\(19\\), and left out \\(n = 15\\) because it is itself a multiple of \\(5\\). But \\(15\\)! already holds the multiples \\(5\\), \\(10\\), \\(15\\) and ends in \\(3\\) zeros. Include \\(15\\): \\(5\\) values.",
        "misconceptionId": "G8-COUNT:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting the prime factors of \\(n\\)!",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d18-A",
        "description": "Chose \\(6\\) integers",
        "rootCause": "Counting Off-By-One — Counted every \\(n\\) from \\(15\\) to \\(20\\), but \\(20\\)! includes the multiples \\(5\\), \\(10\\), \\(15\\), \\(20\\), so it ends in \\(4\\) zeros, not \\(3\\).",
        "remediation": "Only \\(15\\) to \\(19\\) count: \\(5\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d18-B",
        "description": "Chose \\(15\\) integers",
        "rootCause": "Counting Off-By-One — Gave the smallest \\(n\\), \\(15\\), instead of counting the values of \\(n\\).",
        "remediation": "The values are \\(15\\), \\(16\\), \\(17\\), \\(18\\) and \\(19\\), which is \\(5\\) values."
      },
      {
        "misconceptionId": "G8-COUNT:d18-D",
        "description": "Chose \\(4\\) integers",
        "rootCause": "Counting Off-By-One — Counted only \\(16\\), \\(17\\), \\(18\\) and \\(19\\), and left out \\(n = 15\\) because it is itself a multiple of \\(5\\).",
        "remediation": "But \\(15\\)! already holds the multiples \\(5\\), \\(10\\), \\(15\\) and ends in \\(3\\) zeros. Include \\(15\\): \\(5\\) values."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "tier": "H",
    "question": "\\(7\\) runners stand in a row. A, B and C must stand together, in any order, and D and E must stand together, in any order. F and G can stand anywhere. How many line-ups are there?",
    "options": [
      {
        "text": "\\(144\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(144\\) line-ups. Multiplied \\(24 × 6 = 144\\), the block arrangements and the orders inside A, B, C, but forgot that D and E can swap inside their pair, which doubles the count.",
        "misconceptionId": "G8-SWAP:d19-A"
      },
      {
        "text": "\\(720\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(720\\) line-ups. Glued only A, B, C and arranged \\(5\\) objects, \\(5\\)! = \\(120\\), then \\(120 × 6 = 720\\), but D and E must be glued too, which leaves \\(4\\) objects.",
        "misconceptionId": "G8-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(48\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(48\\) line-ups. Multiplied \\(24 × 2 = 48\\) for the swap of D and E, but forgot the \\(3\\)! = \\(6\\) orders inside the block A, B, C.",
        "misconceptionId": "G8-SWAP:d19-C"
      },
      {
        "text": "\\(288\\) line-ups",
        "correct": true,
        "feedback": "Correct. Glue A, B, C into one block and D, E into another. The \\(2\\) blocks and F, G make \\(4\\) objects, arranged in \\(4 × 3 × 2 × 1 = 24\\) ways. Inside, A, B, C have \\(3 × 2 × 1 = 6\\) orders and D, E have \\(2\\) orders, so \\(24 × 6 × 2 = 288\\), which gives \\(288\\) line-ups."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d19-A",
        "description": "Chose \\(144\\) line-ups",
        "rootCause": "Values Swapped (Order Confused) — Multiplied \\(24 × 6 = 144\\), the block arrangements and the orders inside A, B, C, but forgot that D and E can swap inside their pair, which doubles the count.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-B",
        "description": "Chose \\(720\\) line-ups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Glued only A, B, C and arranged \\(5\\) objects, \\(5\\)! = \\(120\\), then \\(120 × 6 = 720\\), but D and E must be glued too, which leaves \\(4\\) objects.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-SWAP:d19-C",
        "description": "Chose \\(48\\) line-ups",
        "rootCause": "Values Swapped (Order Confused) — Multiplied \\(24 × 2 = 48\\) for the swap of D and E, but forgot the \\(3\\)! = \\(6\\) orders inside the block A, B, C.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "tier": "H",
    "question": "\\(29\\) players are put into \\(4\\) teams, and no two teams have the same number of players. What is the largest possible number of players in the smallest team?",
    "options": [
      {
        "text": "\\(7\\) players",
        "correct": false,
        "feedback": "Chose \\(7\\) players. Divided \\(29\\) by \\(4\\) and rounded down, \\(4 × 7 + 1 = 29\\), which ignores that the team sizes must differ; four different sizes starting at \\(7\\) need \\(7 + 8 + 9 + 10 = 34\\) players, more than \\(29\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(5\\) players",
        "correct": true,
        "feedback": "Correct. With \\(5\\) players in the smallest team, four different sizes need at least \\(5 + 6 + 7 + 8 = 26\\) players, which fits in \\(29\\); with \\(6\\) players they need at least \\(6 + 7 + 8 + 9 = 30\\), which is more than \\(29\\). So the largest possible smallest team has \\(5\\) players, for example \\(5\\), \\(6\\), \\(7\\) and \\(11\\)."
      },
      {
        "text": "\\(6\\) players",
        "correct": false,
        "feedback": "Chose \\(6\\) players. Tried \\(6\\) as the smallest team and added only three teams, \\(6 + 7 + 8 = 21\\), which fits in \\(29\\); there are four teams, so the least total is \\(6 + 7 + 8 + 9 = 30\\), which is more than \\(29\\).",
        "misconceptionId": "G8-COMPARE:d20-C"
      },
      {
        "text": "\\(8\\) players",
        "correct": false,
        "feedback": "Chose \\(8\\) players. Divided \\(29\\) by \\(4\\) and rounded up, \\(4 × 7 + 1 = 29\\), giving \\(8\\); the smallest team cannot be that large, since four different sizes starting at \\(8\\) need \\(8 + 9 + 10 + 11 = 38\\) players.",
        "misconceptionId": "G8-ROUND:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d20-A",
        "description": "Chose \\(7\\) players",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(29\\) by \\(4\\) and rounded down, \\(4 × 7 + 1 = 29\\), which ignores that the team sizes must differ; four different sizes starting at \\(7\\) need \\(7 + 8 + 9 + 10 = 34\\) players, more than \\(29\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-COMPARE:d20-C",
        "description": "Chose \\(6\\) players",
        "rootCause": "Values Not Actually Compared — Tried \\(6\\) as the smallest team and added only three teams, \\(6 + 7 + 8 = 21\\), which fits in \\(29\\); there are four teams, so the least total is \\(6 + 7 + 8 + 9 = 30\\), which is more than \\(29\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-ROUND:d20-D",
        "description": "Chose \\(8\\) players",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(29\\) by \\(4\\) and rounded up, \\(4 × 7 + 1 = 29\\), giving \\(8\\); the smallest team cannot be that large, since four different sizes starting at \\(8\\) need \\(8 + 9 + 10 + 11 = 38\\) players.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
    "question": "A meal is a main, then a side, then a drink. There are \\(6\\) mains: \\(2\\) pasta and \\(4\\) salad. After a pasta main there are \\(5\\) sides; after a salad main there are \\(2\\) sides. There are \\(3\\) drinks. How many meals are there?",
    "options": [
      {
        "text": "\\(18\\) meals",
        "correct": false,
        "feedback": "Chose \\(18\\) meals. Left out the drink stage in both cases, \\(2 × 5 + 4 × 2\\), which is \\(18\\). The \\(3\\) drinks multiply each case, so \\(30 + 24\\), which is \\(54\\).",
        "misconceptionId": "G8-CASEWORK:r1-A"
      },
      {
        "text": "\\(720\\) meals",
        "correct": false,
        "feedback": "Chose \\(720\\) meals. Multiplied the two case counts, \\(30 × 24 = 720\\), instead of adding them. A main is pasta or salad, never both, so \\(30 + 24\\), which is \\(54\\).",
        "misconceptionId": "G8-OPSWAP:r1-B"
      },
      {
        "text": "\\(54\\) meals",
        "correct": true,
        "feedback": "Correct. Pasta mains give \\(2 × 5 × 3 = 30\\). Salad mains give \\(4 × 2 × 3 = 24\\). Then \\(30 + 24\\), which is \\(54\\)."
      },
      {
        "text": "\\(126\\) meals",
        "correct": false,
        "feedback": "Chose \\(126\\) meals. Added the two side counts, \\(5 + 2\\), which is \\(7\\), and used it for every main, \\(6 × 7 × 3 = 126\\). The side count depends on the main, so \\(30 + 24\\), which is \\(54\\).",
        "misconceptionId": "G8-MULTIPLES:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage whose size depends on the earlier choice as cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r1-A",
        "description": "Chose \\(18\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Left out the drink stage in both cases, \\(2 × 5 + 4 × 2\\), which is \\(18\\).",
        "remediation": "The \\(3\\) drinks multiply each case, so \\(30 + 24\\), which is \\(54\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r1-B",
        "description": "Chose \\(720\\) meals",
        "rootCause": "Wrong Operation Substituted — Multiplied the two case counts, \\(30 × 24 = 720\\), instead of adding them.",
        "remediation": "A main is pasta or salad, never both, so \\(30 + 24\\), which is \\(54\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r1-D",
        "description": "Chose \\(126\\) meals",
        "rootCause": "Multiple Missed When Counting in a Table — Added the two side counts, \\(5 + 2\\), which is \\(7\\), and used it for every main, \\(6 × 7 × 3 = 126\\).",
        "remediation": "The side count depends on the main, so \\(30 + 24\\), which is \\(54\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A shelf holds \\(6\\) books in a row: \\(4\\) identical copies of one novel and \\(2\\) different books. How many different rows are possible?",
    "options": [
      {
        "text": "\\(720\\) rows",
        "correct": false,
        "feedback": "Chose \\(720\\) rows. Gave \\(6\\)! = \\(720\\), treating all \\(6\\) books as different, but the \\(4\\) copies look the same, so swapping them does not make a new row.",
        "misconceptionId": "G8-SWAP:r2-A"
      },
      {
        "text": "\\(90\\) rows",
        "correct": false,
        "feedback": "Chose \\(90\\) rows. Divided \\(720\\) by \\(4 × 2 = 8\\) to get \\(90\\), using the number of copies times the number of other books, but the copies swap in \\(4\\)! = \\(24\\) ways, so the division is by \\(24\\).",
        "misconceptionId": "G8-SWAP:r2-B"
      },
      {
        "text": "\\(696\\) rows",
        "correct": false,
        "feedback": "Chose \\(696\\) rows. Subtracted \\(24\\) from \\(720\\) to get \\(696\\), taking the swaps away instead of dividing by them, but every row is counted \\(24\\) times, so \\(720\\) must be divided by \\(24\\).",
        "misconceptionId": "G8-OPSWAP:r2-C"
      },
      {
        "text": "\\(30\\) rows",
        "correct": true,
        "feedback": "Correct. \\(6\\) books give \\(6\\)! = \\(720\\) rows if all were different. The \\(4\\) identical copies can swap in \\(4\\)! = \\(24\\) ways without changing the row, so \\(720 ÷ 24 = 30\\), which gives \\(30\\) rows."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for arranging counters when some are identical.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:r2-A",
        "description": "Chose \\(720\\) rows",
        "rootCause": "Values Swapped (Order Confused) — Gave \\(6\\)! = \\(720\\), treating all \\(6\\) books as different, but the \\(4\\) copies look the same, so swapping them does not make a new row.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:r2-B",
        "description": "Chose \\(90\\) rows",
        "rootCause": "Values Swapped (Order Confused) — Divided \\(720\\) by \\(4 × 2 = 8\\) to get \\(90\\), using the number of copies times the number of other books, but the copies swap in \\(4\\)! = \\(24\\) ways, so the division is by \\(24\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-C",
        "description": "Chose \\(696\\) rows",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(24\\) from \\(720\\) to get \\(696\\), taking the swaps away instead of dividing by them, but every row is counted \\(24\\) times, so \\(720\\) must be divided by \\(24\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A baker has \\(7\\) identical rolls and \\(3\\) identical trays, and any tray may be left empty. Find the number of different splits of the rolls.",
    "options": [
      {
        "text": "\\(8\\) splits",
        "correct": true,
        "feedback": "Correct. One tray used has sizes (\\(7\\), \\(0\\), \\(0\\)), which is \\(1\\) split. Two trays used have sizes (\\(6\\), \\(1\\)), (\\(5\\), \\(2\\)) and (\\(4\\), \\(3\\)), which is \\(3\\). Three trays used have sizes (\\(5\\), \\(1\\), \\(1\\)), (\\(4\\), \\(2\\), \\(1\\)), (\\(3\\), \\(3\\), \\(1\\)) and (\\(3\\), \\(2\\), \\(2\\)), which is \\(4\\). The cases are separate, so \\(1 + 3 + 4\\), which is \\(8\\)."
      },
      {
        "text": "\\(6\\) splits",
        "correct": false,
        "feedback": "Chose \\(6\\) splits. Divided the \\(36\\) ordered lists by \\(6\\), \\(36 ÷ 6 = 6\\), as if every list had \\(6\\) orders. Lists with a repeated size have fewer orders, so counting sets of sizes directly gives \\(1 + 3 + 4\\), which is \\(8\\).",
        "misconceptionId": "G8-REPEATRULE:r3-B"
      },
      {
        "text": "\\(36\\) splits",
        "correct": false,
        "feedback": "Chose \\(36\\) splits. Counted each order of the tray sizes as a different split, \\(3 + 6 + 6 + 6 + 3 + 6 + 3 + 3\\), which is \\(36\\), but the trays are identical. Only the set of sizes matters, so \\(1 + 3 + 4\\), which is \\(8\\).",
        "misconceptionId": "G8-COUNT:r3-C"
      },
      {
        "text": "\\(5\\) splits",
        "correct": false,
        "feedback": "Chose \\(5\\) splits. Kept only the sets whose sizes are all different, \\((7)\\), (\\(6\\), \\(1\\)), (\\(5\\), \\(2\\)), (\\(4\\), \\(3\\)) and (\\(4\\), \\(2\\), \\(1\\)), which is \\(5\\). Trays may hold equal amounts, so (\\(5\\), \\(1\\), \\(1\\)), (\\(3\\), \\(3\\), \\(1\\)) and (\\(3\\), \\(2\\), \\(2\\)) count too, and \\(5 + 3\\), which is \\(8\\).",
        "misconceptionId": "G8-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting splits of identical objects into identical groups by casework on the number of groups.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r3-B",
        "description": "Chose \\(6\\) splits",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Divided the \\(36\\) ordered lists by \\(6\\), \\(36 ÷ 6 = 6\\), as if every list had \\(6\\) orders.",
        "remediation": "Lists with a repeated size have fewer orders, so counting sets of sizes directly gives \\(1 + 3 + 4\\), which is \\(8\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r3-C",
        "description": "Chose \\(36\\) splits",
        "rootCause": "Counting Off-By-One — Counted each order of the tray sizes as a different split, \\(3 + 6 + 6 + 6 + 3 + 6 + 3 + 3\\), which is \\(36\\), but the trays are identical.",
        "remediation": "Only the set of sizes matters, so \\(1 + 3 + 4\\), which is \\(8\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r3-D",
        "description": "Chose \\(5\\) splits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept only the sets whose sizes are all different, \\((7)\\), (\\(6\\), \\(1\\)), (\\(5\\), \\(2\\)), (\\(4\\), \\(3\\)) and (\\(4\\), \\(2\\), \\(1\\)), which is \\(5\\).",
        "remediation": "Trays may hold equal amounts, so (\\(5\\), \\(1\\), \\(1\\)), (\\(3\\), \\(3\\), \\(1\\)) and (\\(3\\), \\(2\\), \\(2\\)) count too, and \\(5 + 3\\), which is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Sports A, B and C have \\(30\\), \\(26\\) and \\(22\\) people signed up. The Venn lists those who signed up for exactly two sports, and for all three. Find the number of people who signed up for at least one sport. Venn: A+B \\(6\\), A+C \\(4\\), B+C \\(3\\), all three \\(2\\)",
    "options": [
      {
        "text": "\\(15\\) people",
        "correct": false,
        "feedback": "Chose \\(15\\) people. Added only the cells in the Venn, \\(6 + 4 + 3 + 2 = 15\\), and left out the people who signed up for one sport alone; the sports together have \\(30 + 26 + 22 = 78\\) sign-ups, so \\(78 − 19 + 2 = 61\\).",
        "misconceptionId": "G8-SIGN:r4-A"
      },
      {
        "text": "\\(61\\) people",
        "correct": true,
        "feedback": "Correct. The sports add up to \\(30 + 26 + 22 = 78\\). A and B share \\(6 + 2 = 8\\), A and C share \\(4 + 2 = 6\\) and B and C share \\(3 + 2 = 5\\), which is \\(19\\) in all. The \\(2\\) people in all three were counted three times and removed three times, so add them back once: \\(78 − 19 + 2 = 61\\) people."
      },
      {
        "text": "\\(76\\) people",
        "correct": false,
        "feedback": "Chose \\(76\\) people. Subtracted only the people in all three sports, \\(78 − 2 = 76\\), and ignored the people in two sports; they are counted twice in \\(78\\), so the overlaps \\(19\\) must come off: \\(78 − 19 + 2 = 61\\).",
        "misconceptionId": "G8-CONDITION:r4-C"
      },
      {
        "text": "\\(65\\) people",
        "correct": false,
        "feedback": "Chose \\(65\\) people. Added the people in all three sports back once for each pair, \\(78 − 19 + 6 = 65\\), instead of once; they were removed three times after being counted three times, so one copy goes back: \\(78 − 19 + 2 = 61\\).",
        "misconceptionId": "G8-WORKBACK:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the union of three clubs where a pair overlap includes the all-three region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r4-A",
        "description": "Chose \\(15\\) people",
        "rootCause": "Sign Error (Negative Numbers) — Added only the cells in the Venn, \\(6 + 4 + 3 + 2 = 15\\), and left out the people who signed up for one sport alone; the sports together have \\(30 + 26 + 22 = 78\\) sign-ups, so \\(78 − 19 + 2 = 61\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-CONDITION:r4-C",
        "description": "Chose \\(76\\) people",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Subtracted only the people in all three sports, \\(78 − 2 = 76\\), and ignored the people in two sports; they are counted twice in \\(78\\), so the overlaps \\(19\\) must come off: \\(78 − 19 + 2 = 61\\).",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G8-WORKBACK:r4-D",
        "description": "Chose \\(65\\) people",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the people in all three sports back once for each pair, \\(78 − 19 + 6 = 65\\), instead of once; they were removed three times after being counted three times, so one copy goes back: \\(78 − 19 + 2 = 61\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(6\\) dancers stand in a row for a photo. A and B must stand together, and C and D must stand together, each pair in either order. E and F can stand anywhere. How many photos are possible?",
    "options": [
      {
        "text": "\\(2\\,880\\) photos",
        "correct": false,
        "feedback": "Chose \\(2\\,880\\) photos. Multiplied \\(6\\)! = \\(720\\) by \\(2\\) and by \\(2\\) to get \\(2\\,880\\), using all \\(6\\) dancers as separate objects, but each pair is glued, so only \\(4\\) objects are arranged.",
        "misconceptionId": "G8-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(24\\) photos",
        "correct": false,
        "feedback": "Chose \\(24\\) photos. Found \\(4\\)! = \\(24\\) for the \\(4\\) objects and stopped, but each pair can swap inside, so there are \\(2 × 2\\) more orders.",
        "misconceptionId": "G8-SWAP:r5-B"
      },
      {
        "text": "\\(240\\) photos",
        "correct": false,
        "feedback": "Chose \\(240\\) photos. Glued only A and B, arranging \\(5\\) objects, \\(5\\)! = \\(120\\), then \\(120 × 2 = 240\\), but C and D must be glued too, which leaves \\(4\\) objects.",
        "misconceptionId": "G8-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(96\\) photos",
        "correct": true,
        "feedback": "Correct. Glue A, B into one block and C, D into another. The \\(2\\) blocks and E, F make \\(4\\) objects, arranged in \\(4 × 3 × 2 × 1 = 24\\) ways. Each pair can swap in \\(2\\) ways, so \\(24 × 2 × 2 = 96\\), which gives \\(96\\) photos."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for gluing a block and a pair together in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r5-A",
        "description": "Chose \\(2\\,880\\) photos",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6\\)! = \\(720\\) by \\(2\\) and by \\(2\\) to get \\(2\\,880\\), using all \\(6\\) dancers as separate objects, but each pair is glued, so only \\(4\\) objects are arranged.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-SWAP:r5-B",
        "description": "Chose \\(24\\) photos",
        "rootCause": "Values Swapped (Order Confused) — Found \\(4\\)! = \\(24\\) for the \\(4\\) objects and stopped, but each pair can swap inside, so there are \\(2 × 2\\) more orders.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-C",
        "description": "Chose \\(240\\) photos",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Glued only A and B, arranging \\(5\\) objects, \\(5\\)! = \\(120\\), then \\(120 × 2 = 240\\), but C and D must be glued too, which leaves \\(4\\) objects.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A set has \\(8\\) different objects, two of them a pen and a ruler. How many subsets contain both the pen and the ruler and at least \\(2\\) other objects?",
    "options": [
      {
        "text": "\\(58\\) subsets",
        "correct": false,
        "feedback": "Chose \\(58\\) subsets. Took the \\(6\\) subsets with exactly one other object from \\(64\\) to reach \\(58\\), and forgot the \\(1\\) subset with no other object. That subset also has fewer than \\(2\\) others, so \\(64 − 1 − 6\\) gives \\(57\\).",
        "misconceptionId": "G8-COMPLEMENT:r6-A"
      },
      {
        "text": "\\(57\\) subsets",
        "correct": true,
        "feedback": "Correct. The pen and the ruler are in, and each of the \\(6\\) other objects is in or out, so \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\) subsets hold both. One has no other object and \\(6\\) have exactly one, so \\(64 − 1 − 6\\) gives \\(57\\)."
      },
      {
        "text": "\\(36\\) subsets",
        "correct": false,
        "feedback": "Chose \\(36\\) subsets. Multiplied \\(6 × 6 = 36\\), squaring the number of free objects instead of giving each a choice of in or out. The count is \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\), and then \\(1\\) and \\(6\\) are removed.",
        "misconceptionId": "G8-WRONGOP:r6-C"
      },
      {
        "text": "\\(12\\) subsets",
        "correct": false,
        "feedback": "Chose \\(12\\) subsets. Multiplied \\(2 × 6 = 12\\), the number of objects times \\(2\\), as if each free object could be in only one way. Each of the \\(6\\) free objects is in or out, so \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\) subsets hold the pen and the ruler.",
        "misconceptionId": "G8-MUSTMAY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subsets that contain a given object.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:r6-A",
        "description": "Chose \\(58\\) subsets",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Took the \\(6\\) subsets with exactly one other object from \\(64\\) to reach \\(58\\), and forgot the \\(1\\) subset with no other object.",
        "remediation": "That subset also has fewer than \\(2\\) others, so \\(64 − 1 − 6\\) gives \\(57\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r6-C",
        "description": "Chose \\(36\\) subsets",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(6 × 6 = 36\\), squaring the number of free objects instead of giving each a choice of in or out.",
        "remediation": "The count is \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\), and then \\(1\\) and \\(6\\) are removed."
      },
      {
        "misconceptionId": "G8-MUSTMAY:r6-D",
        "description": "Chose \\(12\\) subsets",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Multiplied \\(2 × 6 = 12\\), the number of objects times \\(2\\), as if each free object could be in only one way.",
        "remediation": "Each of the \\(6\\) free objects is in or out, so \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\) subsets hold the pen and the ruler."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A shelf \\(8\\) units long is covered end to end with identical blocks that are \\(1\\) unit or \\(2\\) units wide. Tilings differ if the arrangement differs. How many tilings use more \\(1\\)-unit blocks than \\(2\\)-unit blocks?",
    "options": [
      {
        "text": "\\(23\\) tilings",
        "correct": true,
        "feedback": "Correct. With no \\(2\\)-unit block there are \\(8\\) blocks of \\(1\\) unit, which is \\(1\\) tiling. With one \\(2\\)-unit block there are \\(6\\) blocks of \\(1\\) unit and \\(7\\) blocks in a row, so \\(7C1\\) = \\(7\\). With two there are \\(4\\) blocks of \\(1\\) unit and \\(6\\) blocks in a row, so \\(6C2\\) = \\(15\\). With three there are only \\(2\\) blocks of \\(1\\) unit, which is fewer, so stop. So \\(1 + 7 + 15\\), which is \\(23\\)."
      },
      {
        "text": "\\(34\\) tilings",
        "correct": false,
        "feedback": "Chose \\(34\\) tilings. Counted every tiling of the \\(8\\)-unit shelf, \\(13 + 21\\), which is \\(34\\), and ignored the condition on the block counts. Only tilings with \\(0\\), \\(1\\) or \\(2\\) blocks of \\(2\\) units qualify, so \\(1 + 7 + 15\\), which is \\(23\\).",
        "misconceptionId": "G8-CONDITION:r7-B"
      },
      {
        "text": "\\(22\\) tilings",
        "correct": false,
        "feedback": "Chose \\(22\\) tilings. Counted the tilings with one or two \\(2\\)-unit blocks, \\(7 + 15\\), which is \\(22\\), and left out the tiling made of eight \\(1\\)-unit blocks. It also has more \\(1\\)-unit blocks than \\(2\\)-unit blocks, so \\(1 + 7 + 15\\), which is \\(23\\).",
        "misconceptionId": "G8-COUNT:r7-C"
      },
      {
        "text": "\\(33\\) tilings",
        "correct": false,
        "feedback": "Chose \\(33\\) tilings. Also counted the \\(10\\) tilings with three \\(2\\)-unit blocks, \\(23 + 10\\), which is \\(33\\), though they have only \\(2\\) blocks of \\(1\\) unit, which is fewer than \\(3\\). Stop at two \\(2\\)-unit blocks, so \\(1 + 7 + 15\\), which is \\(23\\).",
        "misconceptionId": "G8-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting tilings by the number of \\(2\\)-wide pieces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:r7-B",
        "description": "Chose \\(34\\) tilings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every tiling of the \\(8\\)-unit shelf, \\(13 + 21\\), which is \\(34\\), and ignored the condition on the block counts.",
        "remediation": "Only tilings with \\(0\\), \\(1\\) or \\(2\\) blocks of \\(2\\) units qualify, so \\(1 + 7 + 15\\), which is \\(23\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r7-C",
        "description": "Chose \\(22\\) tilings",
        "rootCause": "Counting Off-By-One — Counted the tilings with one or two \\(2\\)-unit blocks, \\(7 + 15\\), which is \\(22\\), and left out the tiling made of eight \\(1\\)-unit blocks.",
        "remediation": "It also has more \\(1\\)-unit blocks than \\(2\\)-unit blocks, so \\(1 + 7 + 15\\), which is \\(23\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r7-D",
        "description": "Chose \\(33\\) tilings",
        "rootCause": "Counting Off-By-One — Also counted the \\(10\\) tilings with three \\(2\\)-unit blocks, \\(23 + 10\\), which is \\(33\\), though they have only \\(2\\) blocks of \\(1\\) unit, which is fewer than \\(3\\).",
        "remediation": "Stop at two \\(2\\)-unit blocks, so \\(1 + 7 + 15\\), which is \\(23\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "\\(29\\) cards are put into \\(5\\) boxes, each box holds at least \\(1\\) card, and no two boxes hold the same number of cards. What is the largest possible number of cards in the smallest box?",
    "options": [
      {
        "text": "\\(4\\) cards",
        "correct": false,
        "feedback": "Chose \\(4\\) cards. Took \\(29 − 10 = 19\\) cards after the \\(0 + 1 + 2 + 3 + 4 = 10\\) extra cards and divided the \\(19\\) by \\(4\\) boxes instead of \\(5\\), \\(4 × 4 + 3 = 19\\); there are \\(5\\) boxes, and \\(5 × 3 + 4 = 19\\), so the smallest box has \\(3\\).",
        "misconceptionId": "G8-WRONGOP:r8-A"
      },
      {
        "text": "\\(2\\) cards",
        "correct": false,
        "feedback": "Chose \\(2\\) cards. Allowed the extra cards above the smallest box to total \\(1 + 2 + 3 + 4 + 5 = 15\\), one step too many; five different sizes need only \\(0 + 1 + 2 + 3 + 4 = 10\\) extra, and \\(3 + 4 + 5 + 6 + 7 = 25\\) fits in \\(29\\).",
        "misconceptionId": "G8-REPEATRULE:r8-B"
      },
      {
        "text": "\\(3\\) cards",
        "correct": true,
        "feedback": "Correct. With \\(3\\) cards in the smallest box, five different sizes need at least \\(3 + 4 + 5 + 6 + 7 = 25\\) cards, which fits in \\(29\\); with \\(4\\) cards they need at least \\(4 + 5 + 6 + 7 + 8 = 30\\), which is more than \\(29\\). So the largest possible smallest box has \\(3\\) cards, for example \\(3\\), \\(4\\), \\(5\\), \\(6\\) and \\(11\\)."
      },
      {
        "text": "\\(8\\) cards",
        "correct": false,
        "feedback": "Chose \\(8\\) cards. Read off the largest size of the run \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), which is the fullest box, instead of the smallest; the question asks for the smallest box, and \\(3 + 4 + 5 + 6 + 7 = 25\\) fits in \\(29\\) while \\(4 + 5 + 6 + 7 + 8 = 30\\) does not, so the answer is \\(3\\).",
        "misconceptionId": "G8-WRONGQ:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the extreme size of a group when the sizes must all differ.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r8-A",
        "description": "Chose \\(4\\) cards",
        "rootCause": "Wrong Operation Substituted — Took \\(29 − 10 = 19\\) cards after the \\(0 + 1 + 2 + 3 + 4 = 10\\) extra cards and divided the \\(19\\) by \\(4\\) boxes instead of \\(5\\), \\(4 × 4 + 3 = 19\\); there are \\(5\\) boxes, and \\(5 × 3 + 4 = 19\\), so the smallest box has \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r8-B",
        "description": "Chose \\(2\\) cards",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed the extra cards above the smallest box to total \\(1 + 2 + 3 + 4 + 5 = 15\\), one step too many; five different sizes need only \\(0 + 1 + 2 + 3 + 4 = 10\\) extra, and \\(3 + 4 + 5 + 6 + 7 = 25\\) fits in \\(29\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-WRONGQ:r8-D",
        "description": "Chose \\(8\\) cards",
        "rootCause": "Wrong Value Reported — Read off the largest size of the run \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), which is the fullest box, instead of the smallest; the question asks for the smallest box, and \\(3 + 4 + 5 + 6 + 7 = 25\\) fits in \\(29\\) while \\(4 + 5 + 6 + 7 + 8 = 30\\) does not, so the answer is \\(3\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "In a set of objects, each object sends one message to every other object. In all, \\(56\\) messages are sent. How many objects are in the set?",
    "options": [
      {
        "text": "\\(56\\) objects",
        "correct": false,
        "feedback": "Chose \\(56\\) objects. Took the number of messages as the number of objects. \\(56\\) is the count of messages, and \\(8 × 7 = 56\\) shows that the set has \\(8\\) objects.",
        "misconceptionId": "G8-OTHER:r9-A"
      },
      {
        "text": "\\(8\\) objects",
        "correct": true,
        "feedback": "Correct. Each object sends to every other, so the count is \\(n\\) times one fewer than \\(n\\), and it must be \\(56\\). The two consecutive numbers with product \\(56\\) are \\(8\\) and \\(7\\), so the larger one is the number of objects: \\(8P2\\) = \\(56\\). There are \\(8\\) objects."
      },
      {
        "text": "\\(28\\) objects",
        "correct": false,
        "feedback": "Chose \\(28\\) objects. Halved the \\(56\\) messages to \\(28\\), as if each pair of objects sent only one message between them. Both directions count, so the \\(56\\) stands, and \\(8 × 7 = 56\\) gives \\(8\\) objects.",
        "misconceptionId": "G8-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(7\\) objects",
        "correct": false,
        "feedback": "Chose \\(7\\) objects. Treated the count as \\(n\\) times \\(n\\) and took the square root of \\(56\\), which is a little under \\(8\\), rounding down to \\(7\\). Each object sends to the others only, one fewer than \\(n\\), so \\(8 × 7 = 56\\) gives \\(8\\) objects.",
        "misconceptionId": "G8-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a count of ordered pairs to the number of objects.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r9-A",
        "description": "Chose \\(56\\) objects",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the number of messages as the number of objects.",
        "remediation": "\\(56\\) is the count of messages, and \\(8 × 7 = 56\\) shows that the set has \\(8\\) objects."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-C",
        "description": "Chose \\(28\\) objects",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the \\(56\\) messages to \\(28\\), as if each pair of objects sent only one message between them.",
        "remediation": "Both directions count, so the \\(56\\) stands, and \\(8 × 7 = 56\\) gives \\(8\\) objects."
      },
      {
        "misconceptionId": "G8-WRONGOP:r9-D",
        "description": "Chose \\(7\\) objects",
        "rootCause": "Wrong Operation Substituted — Treated the count as \\(n\\) times \\(n\\) and took the square root of \\(56\\), which is a little under \\(8\\), rounding down to \\(7\\).",
        "remediation": "Each object sends to the others only, one fewer than \\(n\\), so \\(8 × 7 = 56\\) gives \\(8\\) objects."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Each integer \\(n\\) in the list is a possible value. For how many of them does \\(n\\)! end in exactly \\(3\\) zeros? List: \\(12\\), \\(14\\), \\(15\\), \\(17\\), \\(19\\), \\(20\\)",
    "options": [
      {
        "text": "\\(2\\) integers",
        "correct": false,
        "feedback": "Chose \\(2\\) integers. Counted only the multiples of \\(5\\) in the list, \\(15\\) and \\(20\\), but \\(17\\)! and \\(19\\)! also hold the multiples \\(5\\), \\(10\\), \\(15\\) and end in \\(3\\) zeros. The values are \\(15\\), \\(17\\) and \\(19\\).",
        "misconceptionId": "G8-COUNT:r10-A"
      },
      {
        "text": "\\(4\\) integers",
        "correct": false,
        "feedback": "Chose \\(4\\) integers. Counted \\(15\\), \\(17\\), \\(19\\) and \\(20\\), but \\(20\\)! includes the multiples \\(5\\), \\(10\\), \\(15\\), \\(20\\), so it ends in \\(4\\) zeros. Without \\(20\\) the count is \\(3\\).",
        "misconceptionId": "G8-COUNT:r10-B"
      },
      {
        "text": "\\(3\\) integers",
        "correct": true,
        "feedback": "Correct. \\(n\\)! ends in as many zeros as the multiples of \\(5\\) up to \\(n\\). For \\(12\\) and \\(14\\) these are \\(5\\), \\(10\\): \\(2\\) zeros. For \\(15\\), \\(17\\) and \\(19\\) they are \\(5\\), \\(10\\), \\(15\\): \\(3\\) zeros. For \\(20\\) they are \\(5\\), \\(10\\), \\(15\\), \\(20\\): \\(4\\) zeros. Exactly \\(3\\) zeros for \\(15\\), \\(17\\), \\(19\\), so \\(3\\) integers."
      },
      {
        "text": "\\(6\\) integers",
        "correct": false,
        "feedback": "Chose \\(6\\) integers. Counted every entry in the list, \\(6\\) integers, without checking the zeros of each factorial. The entries \\(12\\) and \\(14\\) give \\(2\\) zeros and \\(20\\) gives \\(4\\) zeros, so only \\(3\\) entries count.",
        "misconceptionId": "G8-COUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the values of \\(n\\) whose factorial ends in a given number of zeros.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r10-A",
        "description": "Chose \\(2\\) integers",
        "rootCause": "Counting Off-By-One — Counted only the multiples of \\(5\\) in the list, \\(15\\) and \\(20\\), but \\(17\\)! and \\(19\\)! also hold the multiples \\(5\\), \\(10\\), \\(15\\) and end in \\(3\\) zeros.",
        "remediation": "The values are \\(15\\), \\(17\\) and \\(19\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r10-B",
        "description": "Chose \\(4\\) integers",
        "rootCause": "Counting Off-By-One — Counted \\(15\\), \\(17\\), \\(19\\) and \\(20\\), but \\(20\\)! includes the multiples \\(5\\), \\(10\\), \\(15\\), \\(20\\), so it ends in \\(4\\) zeros.",
        "remediation": "Without \\(20\\) the count is \\(3\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r10-D",
        "description": "Chose \\(6\\) integers",
        "rootCause": "Counting Off-By-One — Counted every entry in the list, \\(6\\) integers, without checking the zeros of each factorial.",
        "remediation": "The entries \\(12\\) and \\(14\\) give \\(2\\) zeros and \\(20\\) gives \\(4\\) zeros, so only \\(3\\) entries count."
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
  title: "Counting — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every counting and combinatorics cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from a count to the number of objects. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. n! means n × (n − 1) × ... × 1; nPr is the number of ways to arrange r of n objects in order; nCr is the number of ways to choose r of n objects when order does not matter. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 5,040. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
