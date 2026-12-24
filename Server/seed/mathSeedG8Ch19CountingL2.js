// Counting — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-counting-combinatorics-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch19CountingL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-19-counting";
const CHAPTER_NAME = "Counting";
const LEVEL = 2;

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
    "question": "A set menu is one starter and one dessert. There are \\(7\\) starters and \\(3\\) desserts. How many different menus can be chosen?",
    "options": [
      {
        "text": "\\(49\\) menus",
        "correct": false,
        "feedback": "Chose \\(49\\) menus. Multiplied \\(7 × 7 = 49\\) by using the \\(7\\) starters at both stages. The second stage is the \\(3\\) desserts, so \\(7 × 3 = 21\\).",
        "misconceptionId": "G8-OVERLAP:w1-A"
      },
      {
        "text": "\\(10\\) menus",
        "correct": false,
        "feedback": "Chose \\(10\\) menus. Added \\(7 + 3\\), which is \\(10\\), instead of multiplying, so each starter was not paired with each dessert. Each of the \\(7\\) starters goes with \\(3\\) desserts, so \\(7 × 3 = 21\\).",
        "misconceptionId": "G8-OPSWAP:w1-B"
      },
      {
        "text": "\\(21\\) menus",
        "correct": true,
        "feedback": "Correct. Each of the \\(7\\) starters goes with each of the \\(3\\) desserts, so \\(7 × 3 = 21\\)."
      },
      {
        "text": "\\(7\\) menus",
        "correct": false,
        "feedback": "Chose \\(7\\) menus. Counted only the \\(7\\) starters and left out the dessert choice. Each starter can take \\(3\\) desserts, so \\(7 × 3 = 21\\).",
        "misconceptionId": "G8-COUNT:w1-D"
      }
    ],
    "retryHint": "Choose one starter and write down each dessert that can go with it; then repeat for the other starters.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w1-A",
        "description": "Chose \\(49\\) menus",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(7 × 7 = 49\\) by using the \\(7\\) starters at both stages.",
        "remediation": "The second stage is the \\(3\\) desserts, so \\(7 × 3 = 21\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-B",
        "description": "Chose \\(10\\) menus",
        "rootCause": "Wrong Operation Substituted — Added \\(7 + 3\\), which is \\(10\\), instead of multiplying, so each starter was not paired with each dessert.",
        "remediation": "Each of the \\(7\\) starters goes with \\(3\\) desserts, so \\(7 × 3 = 21\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w1-D",
        "description": "Chose \\(7\\) menus",
        "rootCause": "Counting Off-By-One — Counted only the \\(7\\) starters and left out the dessert choice.",
        "remediation": "Each starter can take \\(3\\) desserts, so \\(7 × 3 = 21\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A visit needs one slot, and \\(7\\) morning slots or \\(8\\) afternoon slots are open. How many schedules are possible?",
    "options": [
      {
        "text": "\\(15\\) schedules",
        "correct": true,
        "feedback": "Correct. A morning visit has \\(7\\) choices and an afternoon visit has \\(8\\), and no visit is in both, so \\(7 + 8\\), which is \\(15\\)."
      },
      {
        "text": "\\(14\\) schedules",
        "correct": false,
        "feedback": "Chose \\(14\\) schedules. Added the morning slots to themselves, \\(7 + 7\\), which is \\(14\\), and never counted the afternoon slots. The afternoon has \\(8\\) slots, so \\(7 + 8\\), which is \\(15\\).",
        "misconceptionId": "G8-COUNT:w2-B"
      },
      {
        "text": "\\(56\\) schedules",
        "correct": false,
        "feedback": "Chose \\(56\\) schedules. Multiplied \\(7 × 8 = 56\\), as if a visit used a morning slot and an afternoon slot together. A visit uses one slot, so \\(7 + 8\\), which is \\(15\\).",
        "misconceptionId": "G8-OTHER:w2-C"
      },
      {
        "text": "\\(8\\) schedules",
        "correct": false,
        "feedback": "Chose \\(8\\) schedules. Counted only the afternoon slots and left out the morning slots. The morning adds \\(7\\) more, so \\(7 + 8\\), which is \\(15\\).",
        "misconceptionId": "G8-COUNT:w2-D"
      }
    ],
    "retryHint": "Count the morning slots on their own and the afternoon slots on their own, then ask whether any visit could use both.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w2-B",
        "description": "Chose \\(14\\) schedules",
        "rootCause": "Counting Off-By-One — Added the morning slots to themselves, \\(7 + 7\\), which is \\(14\\), and never counted the afternoon slots.",
        "remediation": "The afternoon has \\(8\\) slots, so \\(7 + 8\\), which is \\(15\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w2-C",
        "description": "Chose \\(56\\) schedules",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(7 × 8 = 56\\), as if a visit used a morning slot and an afternoon slot together.",
        "remediation": "A visit uses one slot, so \\(7 + 8\\), which is \\(15\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w2-D",
        "description": "Chose \\(8\\) schedules",
        "rootCause": "Counting Off-By-One — Counted only the afternoon slots and left out the morning slots.",
        "remediation": "The morning adds \\(7\\) more, so \\(7 + 8\\), which is \\(15\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "Five cards marked \\(V\\), W, X, Y and Z are placed side by side on a table. How many different sequences can the cards form?",
    "options": [
      {
        "text": "\\(60\\) sequences",
        "correct": false,
        "feedback": "Chose \\(60\\) sequences. Multiplied \\(5 × 4 × 3 = 60\\) and stopped after three places, but all \\(5\\) places must be filled. The right working is \\(5 × 4 × 3 × 2 × 1 = 120\\).",
        "misconceptionId": "G8-OTHER:w3-A"
      },
      {
        "text": "\\(25\\) sequences",
        "correct": false,
        "feedback": "Chose \\(25\\) sequences. Multiplied \\(5 × 5 = 25\\), as if the first card could be chosen again, but each card can lie in only one place. The right working is \\(5 × 4 × 3 × 2 × 1 = 120\\).",
        "misconceptionId": "G8-MUSTMAY:w3-B"
      },
      {
        "text": "\\(600\\) sequences",
        "correct": false,
        "feedback": "Chose \\(600\\) sequences. Multiplied \\(5 × 5 × 4 × 3 × 2 = 600\\), forgetting to take the first card away when choosing the second place. Every place after the first has one fewer choice.",
        "misconceptionId": "G8-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(120\\) sequences",
        "correct": true,
        "feedback": "Correct. The first place has \\(5\\) cards to choose from, then \\(4\\), then \\(3\\), then \\(2\\), then \\(1\\), so \\(5 × 4 × 3 × 2 × 1 = 120\\), which gives \\(120\\) sequences."
      }
    ],
    "retryHint": "Choose which card goes first, then see how many cards are left for the second place, and keep going to the last place.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-A",
        "description": "Chose \\(60\\) sequences",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(5 × 4 × 3 = 60\\) and stopped after three places, but all \\(5\\) places must be filled.",
        "remediation": "The right working is \\(5 × 4 × 3 × 2 × 1 = 120\\)."
      },
      {
        "misconceptionId": "G8-MUSTMAY:w3-B",
        "description": "Chose \\(25\\) sequences",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Multiplied \\(5 × 5 = 25\\), as if the first card could be chosen again, but each card can lie in only one place.",
        "remediation": "The right working is \\(5 × 4 × 3 × 2 × 1 = 120\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-C",
        "description": "Chose \\(600\\) sequences",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 5 × 4 × 3 × 2 = 600\\), forgetting to take the first card away when choosing the second place.",
        "remediation": "Every place after the first has one fewer choice."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Of \\(30\\) students, \\(18\\) own a bicycle, \\(15\\) own a scooter and \\(5\\) own neither. How many students own both?",
    "options": [
      {
        "text": "\\(25\\) students",
        "correct": false,
        "feedback": "Chose \\(25\\) students. Gave the students who own something, \\(30 − 5 = 25\\), as the answer; the two sets add to \\(18 + 15 = 33\\), which is \\(33 − 25 = 8\\) more than \\(25\\), and those \\(8\\) are counted twice, so \\(8\\) students own both.",
        "misconceptionId": "G8-ORDERMATTERS:w4-A"
      },
      {
        "text": "\\(8\\) students",
        "correct": true,
        "feedback": "Correct. \\(30 − 5 = 25\\) students own at least one, and \\(18 + 15 = 33\\) counts the students who own both twice, so \\(33 − 25 = 8\\) students own both."
      },
      {
        "text": "\\(3\\) students",
        "correct": false,
        "feedback": "Chose \\(3\\) students. Subtracted the two set sizes, \\(18 − 15 = 3\\), as if the overlap were their difference; the overlap is how far \\(18 + 15 = 33\\) goes past the \\(25\\) students who own something, so \\(33 − 25 = 8\\).",
        "misconceptionId": "G8-OVERLAP:w4-C"
      },
      {
        "text": "\\(33\\) students",
        "correct": false,
        "feedback": "Chose \\(33\\) students. Added the two set sizes, \\(18 + 15 = 33\\), and gave the sum as the overlap; that sum counts the students who own both twice, so take away the \\(25\\) who own something: \\(33 − 25 = 8\\).",
        "misconceptionId": "G8-OVERLAP:w4-D"
      }
    ],
    "retryHint": "Sketch two overlapping circles and write in what you know: the whole group, each circle's size and the outside.",
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to find an overlap from set sizes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:w4-A",
        "description": "Chose \\(25\\) students",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Gave the students who own something, \\(30 − 5 = 25\\), as the answer; the two sets add to \\(18 + 15 = 33\\), which is \\(33 − 25 = 8\\) more than \\(25\\), and those \\(8\\) are counted twice, so \\(8\\) students own both.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-C",
        "description": "Chose \\(3\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the two set sizes, \\(18 − 15 = 3\\), as if the overlap were their difference; the overlap is how far \\(18 + 15 = 33\\) goes past the \\(25\\) students who own something, so \\(33 − 25 = 8\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-D",
        "description": "Chose \\(33\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two set sizes, \\(18 + 15 = 33\\), and gave the sum as the overlap; that sum counts the students who own both twice, so take away the \\(25\\) who own something: \\(33 − 25 = 8\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A box holds \\(10\\) different tiles. In how many ways can \\(3\\) tiles be taken out at once, when the order of the \\(3\\) does not matter?",
    "options": [
      {
        "text": "\\(720\\) choices",
        "correct": false,
        "feedback": "Chose \\(720\\) choices. Multiplied \\(10 × 9 × 8 = 720\\), which counts the same \\(3\\) tiles in every order as different choices. The order does not matter, so the \\(3\\) tiles are counted \\(3 × 2 × 1 = 6\\) times and \\(720 ÷ 6 = 120\\).",
        "misconceptionId": "G8-COUNT:w5-A"
      },
      {
        "text": "\\(30\\) choices",
        "correct": false,
        "feedback": "Chose \\(30\\) choices. Multiplied \\(10 × 3 = 30\\), the number of tiles by the number taken, which is not a count of choices. The first tile has \\(10\\) choices, the next \\(9\\) and the next \\(8\\), and the repeats are then removed: \\(720 ÷ 6 = 120\\).",
        "misconceptionId": "G8-REPEATRULE:w5-B"
      },
      {
        "text": "\\(240\\) choices",
        "correct": false,
        "feedback": "Chose \\(240\\) choices. Divided \\(720 ÷ 3 = 240\\), dividing by the number of tiles taken instead of by their orders. The \\(3\\) tiles can be put in order in \\(3 × 2 × 1 = 6\\) ways, so \\(720 ÷ 6 = 120\\).",
        "misconceptionId": "G8-WRONGOP:w5-C"
      },
      {
        "text": "\\(120\\) choices",
        "correct": true,
        "feedback": "Correct. There are \\(10 × 9 × 8 = 720\\) ordered picks, and each set of \\(3\\) tiles is counted \\(3 × 2 × 1 = 6\\) times, so \\(720 ÷ 6 = 120\\)."
      }
    ],
    "retryHint": "Count the ordered picks of \\(3\\) tiles first, then think about how many of those picks hold the very same \\(3\\) tiles.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w5-A",
        "description": "Chose \\(720\\) choices",
        "rootCause": "Counting Off-By-One — Multiplied \\(10 × 9 × 8 = 720\\), which counts the same \\(3\\) tiles in every order as different choices.",
        "remediation": "The order does not matter, so the \\(3\\) tiles are counted \\(3 × 2 × 1 = 6\\) times and \\(720 ÷ 6 = 120\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w5-B",
        "description": "Chose \\(30\\) choices",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(10 × 3 = 30\\), the number of tiles by the number taken, which is not a count of choices.",
        "remediation": "The first tile has \\(10\\) choices, the next \\(9\\) and the next \\(8\\), and the repeats are then removed: \\(720 ÷ 6 = 120\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w5-C",
        "description": "Chose \\(240\\) choices",
        "rootCause": "Wrong Operation Substituted — Divided \\(720 ÷ 3 = 240\\), dividing by the number of tiles taken instead of by their orders.",
        "remediation": "The \\(3\\) tiles can be put in order in \\(3 × 2 × 1 = 6\\) ways, so \\(720 ÷ 6 = 120\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "The digits \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) are each used once to make a \\(5\\)-digit number. How many of these numbers do NOT start with \\(1\\)?",
    "options": [
      {
        "text": "\\(24\\) integers",
        "correct": false,
        "feedback": "Chose \\(24\\) integers. Counted the numbers that start with \\(1\\), \\(4 × 3 × 2 × 1 = 24\\), which is the opposite of what is asked. Take them from all \\(120\\): \\(120\\) minus \\(24\\) is \\(96\\).",
        "misconceptionId": "G8-COUNT:w6-A"
      },
      {
        "text": "\\(120\\) integers",
        "correct": false,
        "feedback": "Chose \\(120\\) integers. Counted all the numbers, \\(5 × 4 × 3 × 2 × 1 = 120\\), and did not remove those that start with \\(1\\). Remove \\(24\\) of them: \\(120\\) minus \\(24\\) is \\(96\\).",
        "misconceptionId": "G8-COUNT:w6-B"
      },
      {
        "text": "\\(96\\) integers",
        "correct": true,
        "feedback": "Correct. All the numbers: \\(5 × 4 × 3 × 2 × 1 = 120\\). Those starting with \\(1\\): \\(4 × 3 × 2 × 1 = 24\\). Those not starting with \\(1\\): \\(120\\) minus \\(24\\) is \\(96\\), so \\(96\\) integers."
      },
      {
        "text": "\\(144\\) integers",
        "correct": false,
        "feedback": "Chose \\(144\\) integers. Added the numbers that start with \\(1\\) to the total, \\(120\\) plus \\(24\\) is \\(144\\), instead of taking them away. The right step is \\(120\\) minus \\(24\\) is \\(96\\).",
        "misconceptionId": "G8-PROBTOTAL:w6-D"
      }
    ],
    "retryHint": "Work out how many \\(5\\)-digit numbers there are in all, and how many of them start with \\(1\\).",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w6-A",
        "description": "Chose \\(24\\) integers",
        "rootCause": "Counting Off-By-One — Counted the numbers that start with \\(1\\), \\(4 × 3 × 2 × 1 = 24\\), which is the opposite of what is asked.",
        "remediation": "Take them from all \\(120\\): \\(120\\) minus \\(24\\) is \\(96\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w6-B",
        "description": "Chose \\(120\\) integers",
        "rootCause": "Counting Off-By-One — Counted all the numbers, \\(5 × 4 × 3 × 2 × 1 = 120\\), and did not remove those that start with \\(1\\).",
        "remediation": "Remove \\(24\\) of them: \\(120\\) minus \\(24\\) is \\(96\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:w6-D",
        "description": "Chose \\(144\\) integers",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the numbers that start with \\(1\\) to the total, \\(120\\) plus \\(24\\) is \\(144\\), instead of taking them away.",
        "remediation": "The right step is \\(120\\) minus \\(24\\) is \\(96\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(6\\) runners race, and only first and second place get a medal. How many different medal rankings are there? This is \\(6P2\\).",
    "options": [
      {
        "text": "\\(30\\) rankings",
        "correct": true,
        "feedback": "Correct. Any of \\(6\\) runners can win first place and then any of the other \\(5\\) can win second place, so \\(6 × 5 = 30\\), which is \\(6P2\\), and gives \\(30\\) rankings."
      },
      {
        "text": "\\(36\\) rankings",
        "correct": false,
        "feedback": "Chose \\(36\\) rankings. Multiplied \\(6 × 6 = 36\\), as if the gold winner could also win silver, but one runner cannot take both medals. The right working is \\(6 × 5 = 30\\).",
        "misconceptionId": "G8-COMPLEMENT:w7-B"
      },
      {
        "text": "\\(12\\) rankings",
        "correct": false,
        "feedback": "Chose \\(12\\) rankings. Multiplied \\(6 × 2 = 12\\), the runners times the medals, but after the first medal goes to one runner only \\(5\\) runners are left. The right working is \\(6 × 5 = 30\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(120\\) rankings",
        "correct": false,
        "feedback": "Chose \\(120\\) rankings. Multiplied three terms, \\(6 × 5 × 4 = 120\\), but only \\(2\\) places get a medal, so the product stops after two terms.",
        "misconceptionId": "G8-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Choose who comes first, then count how many runners are left who could come second.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:w7-B",
        "description": "Chose \\(36\\) rankings",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(6 × 6 = 36\\), as if the gold winner could also win silver, but one runner cannot take both medals.",
        "remediation": "The right working is \\(6 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-C",
        "description": "Chose \\(12\\) rankings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6 × 2 = 12\\), the runners times the medals, but after the first medal goes to one runner only \\(5\\) runners are left.",
        "remediation": "The right working is \\(6 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-D",
        "description": "Chose \\(120\\) rankings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied three terms, \\(6 × 5 × 4 = 120\\), but only \\(2\\) places get a medal, so the product stops after two terms.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "\\(27\\) books are put on \\(6\\) shelves. Some shelf must hold at least how many books?",
    "options": [
      {
        "text": "\\(4\\) books",
        "correct": false,
        "feedback": "Chose \\(4\\) books. Divided \\(27\\) by \\(6\\) and rounded down, since \\(6 × 4 + 3 = 27\\); the \\(3\\) books left over must go on some shelf, so a shelf holds at least \\(4 + 1 = 5\\) books.",
        "misconceptionId": "G8-ATLEAST:w8-A"
      },
      {
        "text": "\\(5\\) books",
        "correct": true,
        "feedback": "Correct. Sharing evenly gives \\(6 × 4 + 3 = 27\\), so each shelf holds \\(4\\) books and \\(3\\) are left over; they must go somewhere, so some shelf holds \\(4 + 1 = 5\\) books."
      },
      {
        "text": "\\(3\\) books",
        "correct": false,
        "feedback": "Chose \\(3\\) books. Took the remainder \\(3\\) as the share; each shelf already holds \\(4\\) books in the even sharing, so some shelf holds at least \\(4 + 1 = 5\\) books.",
        "misconceptionId": "G8-ATLEAST:w8-C"
      },
      {
        "text": "\\(7\\) books",
        "correct": false,
        "feedback": "Chose \\(7\\) books. Added the quotient and the remainder, \\(4 + 3 = 7\\), as if all \\(3\\) left-over books went on one shelf; they can go on \\(3\\) different shelves, so only \\(4 + 1 = 5\\) is forced.",
        "misconceptionId": "G8-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Deal the books out one at a time to the shelves in turn and see how many are left at the end.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:w8-A",
        "description": "Chose \\(4\\) books",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Divided \\(27\\) by \\(6\\) and rounded down, since \\(6 × 4 + 3 = 27\\); the \\(3\\) books left over must go on some shelf, so a shelf holds at least \\(4 + 1 = 5\\) books.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-ATLEAST:w8-C",
        "description": "Chose \\(3\\) books",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took the remainder \\(3\\) as the share; each shelf already holds \\(4\\) books in the even sharing, so some shelf holds at least \\(4 + 1 = 5\\) books.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w8-D",
        "description": "Chose \\(7\\) books",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the quotient and the remainder, \\(4 + 3 = 7\\), as if all \\(3\\) left-over books went on one shelf; they can go on \\(3\\) different shelves, so only \\(4 + 1 = 5\\) is forced.",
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
    "clusterName": "Rule of product",
    "question": "A code has \\(4\\) symbols, each chosen from \\(8\\) symbols, and a symbol may be used more than once. Two of the \\(8\\) symbols are vowels, and the first symbol cannot be a vowel. How many codes are there?",
    "options": [
      {
        "text": "\\(4\\,096\\) codes",
        "correct": false,
        "feedback": "Chose \\(4\\,096\\) codes. Gave every symbol \\(8\\) choices, \\(8 × 8 × 8 × 8 = 4\\,096\\), and ignored that the first cannot be a vowel. The first has \\(6\\) choices, so \\(6 × 8 × 8 × 8 = 3\\,072\\).",
        "misconceptionId": "G8-CONDITION:d1-A"
      },
      {
        "text": "\\(1\\,024\\) codes",
        "correct": false,
        "feedback": "Chose \\(1\\,024\\) codes. Used the \\(2\\) vowels as the first symbol's choices, \\(2 × 8 × 8 × 8 = 1\\,024\\), instead of the \\(6\\) other symbols. The first has \\(6\\) choices (\\(8\\) less the \\(2\\) vowels), so \\(6 × 8 × 8 × 8 = 3\\,072\\).",
        "misconceptionId": "G8-WRONGOP:d1-B"
      },
      {
        "text": "\\(3\\,072\\) codes",
        "correct": true,
        "feedback": "Correct. The first symbol has \\(6\\) choices (\\(8\\) less the \\(2\\) vowels) and each of the other three has \\(8\\), so \\(6 × 8 × 8 × 8 = 3\\,072\\)."
      },
      {
        "text": "\\(384\\) codes",
        "correct": false,
        "feedback": "Chose \\(384\\) codes. Multiplied \\(6 × 8 × 8 = 384\\) and forgot the fourth symbol. All four symbols count, so \\(6 × 8 × 8 × 8 = 3\\,072\\).",
        "misconceptionId": "G8-OTHER:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d1-A",
        "description": "Chose \\(4\\,096\\) codes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave every symbol \\(8\\) choices, \\(8 × 8 × 8 × 8 = 4\\,096\\), and ignored that the first cannot be a vowel.",
        "remediation": "The first has \\(6\\) choices, so \\(6 × 8 × 8 × 8 = 3\\,072\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d1-B",
        "description": "Chose \\(1\\,024\\) codes",
        "rootCause": "Wrong Operation Substituted — Used the \\(2\\) vowels as the first symbol's choices, \\(2 × 8 × 8 × 8 = 1\\,024\\), instead of the \\(6\\) other symbols.",
        "remediation": "The first has \\(6\\) choices (\\(8\\) less the \\(2\\) vowels), so \\(6 × 8 × 8 × 8 = 3\\,072\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d1-D",
        "description": "Chose \\(384\\) codes",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(6 × 8 × 8 = 384\\) and forgot the fourth symbol.",
        "remediation": "All four symbols count, so \\(6 × 8 × 8 × 8 = 3\\,072\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A password is a \\(3\\)-digit number made of the digits \\(0\\) to \\(9\\), and its first digit is not \\(0\\). How many passwords contain at least one \\(0\\)?",
    "options": [
      {
        "text": "\\(180\\) passwords",
        "correct": false,
        "feedback": "Chose \\(180\\) passwords. Added the passwords with a \\(0\\) in the middle, \\(9 × 1 × 10 = 90\\), to those with a \\(0\\) at the end, \\(9 × 10 × 1 = 90\\), so \\(90 + 90\\), which is \\(180\\), and each password with two zeros is counted twice. All minus none avoids this, so \\(900 − 729\\), which is \\(171\\).",
        "misconceptionId": "G8-ORDERMATTERS:d2-A"
      },
      {
        "text": "\\(171\\) passwords",
        "correct": true,
        "feedback": "Correct. All passwords number \\(9 × 10 × 10 = 900\\) and those with no \\(0\\) number \\(9 × 9 × 9 = 729\\), so at least one \\(0\\) gives \\(900 − 729\\), which is \\(171\\)."
      },
      {
        "text": "\\(729\\) passwords",
        "correct": false,
        "feedback": "Chose \\(729\\) passwords. Multiplied \\(9 × 9 × 9 = 729\\), the passwords with no \\(0\\), and stopped there. Those are removed from all \\(900\\), so \\(900 − 729\\), which is \\(171\\).",
        "misconceptionId": "G8-COMPLEMENT:d2-C"
      },
      {
        "text": "\\(271\\) passwords",
        "correct": false,
        "feedback": "Chose \\(271\\) passwords. Started from \\(10 × 10 × 10 = 1\\,000\\), which wrongly lets the first digit be \\(0\\), and subtracted \\(729\\) to get \\(271\\). The first digit is never \\(0\\), so all is \\(900\\) and \\(900 − 729\\), which is \\(171\\).",
        "misconceptionId": "G8-OTHER:d2-D"
      }
    ],
    "backward": "Stage 9 Chapter 12 covers 'not' as an outcome; counting the not-case is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d2-A",
        "description": "Chose \\(180\\) passwords",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the passwords with a \\(0\\) in the middle, \\(9 × 1 × 10 = 90\\), to those with a \\(0\\) at the end, \\(9 × 10 × 1 = 90\\), so \\(90 + 90\\), which is \\(180\\), and each password with two zeros is counted twice.",
        "remediation": "All minus none avoids this, so \\(900 − 729\\), which is \\(171\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d2-C",
        "description": "Chose \\(729\\) passwords",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(9 × 9 × 9 = 729\\), the passwords with no \\(0\\), and stopped there.",
        "remediation": "Those are removed from all \\(900\\), so \\(900 − 729\\), which is \\(171\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d2-D",
        "description": "Chose \\(271\\) passwords",
        "rootCause": "Not Yet Grouped (Grade 8) — Started from \\(10 × 10 × 10 = 1\\,000\\), which wrongly lets the first digit be \\(0\\), and subtracted \\(729\\) to get \\(271\\).",
        "remediation": "The first digit is never \\(0\\), so all is \\(900\\) and \\(900 − 729\\), which is \\(171\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A club of \\(7\\) members picks a president, a secretary and a treasurer, and no member holds two jobs. How many line-ups of the three jobs are possible? This is \\(7P3\\).",
    "options": [
      {
        "text": "\\(5\\,040\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(5\\,040\\) line-ups. Used \\(7\\)! = \\(5\\,040\\), arranging all \\(7\\) members, but only \\(3\\) jobs are filled. The product stops after three terms.",
        "misconceptionId": "G8-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(840\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(840\\) line-ups. Multiplied four terms, \\(7 × 6 × 5 × 4 = 840\\), going one term too far, but only \\(3\\) jobs are filled. The right working is \\(7 × 6 × 5 = 210\\).",
        "misconceptionId": "G8-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(21\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(21\\) line-ups. Multiplied \\(7 × 3 = 21\\), the members times the jobs, but each job leaves one fewer member for the next. The right working is \\(7 × 6 × 5 = 210\\).",
        "misconceptionId": "G8-REPEATRULE:d3-C"
      },
      {
        "text": "\\(210\\) line-ups",
        "correct": true,
        "feedback": "Correct. The president has \\(7\\) choices, the secretary has \\(6\\) and the treasurer has \\(5\\), so \\(7 × 6 × 5 = 210\\), which is \\(7P3\\), and gives \\(210\\) line-ups."
      }
    ],
    "backward": "Grade \\(6\\) Chapter 3 covers a product of consecutive whole numbers; nPr as a count of ordered choices is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d3-A",
        "description": "Chose \\(5\\,040\\) line-ups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(7\\)! = \\(5\\,040\\), arranging all \\(7\\) members, but only \\(3\\) jobs are filled.",
        "remediation": "The product stops after three terms."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-B",
        "description": "Chose \\(840\\) line-ups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied four terms, \\(7 × 6 × 5 × 4 = 840\\), going one term too far, but only \\(3\\) jobs are filled.",
        "remediation": "The right working is \\(7 × 6 × 5 = 210\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d3-C",
        "description": "Chose \\(21\\) line-ups",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(7 × 3 = 21\\), the members times the jobs, but each job leaves one fewer member for the next.",
        "remediation": "The right working is \\(7 × 6 × 5 = 210\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A group of \\(50\\) members each chose tea, milk, both or neither. How many members chose milk, counting those who chose both? Venn: only tea \\(17\\), both ☐, only milk \\(13\\), neither \\(6\\)",
    "options": [
      {
        "text": "\\(27\\) members",
        "correct": true,
        "feedback": "Correct. The known cells hold \\(17 + 13 + 6 = 36\\) members, so the overlap is \\(50 − 36 = 14\\); the milk circle holds the milk-only cell and the overlap, \\(13 + 14 = 27\\) members."
      },
      {
        "text": "\\(14\\) members",
        "correct": false,
        "feedback": "Chose \\(14\\) members. Found the overlap, \\(50 − 17 − 13 − 6 = 14\\), and stopped; the question asks for everyone who chose milk, which also includes the \\(13\\) who chose milk only, so \\(13 + 14 = 27\\) members.",
        "misconceptionId": "G8-WRONGQ:d4-B"
      },
      {
        "text": "\\(33\\) members",
        "correct": false,
        "feedback": "Chose \\(33\\) members. Subtracted only the two 'only' cells from \\(50\\), \\(50 − 17 − 13 = 20\\), leaving the \\(6\\) who chose neither in the count, and then added the milk-only cell, \\(13 + 20 = 33\\); the overlap is \\(50 − 17 − 13 − 6 = 14\\), so milk has \\(13 + 14 = 27\\).",
        "misconceptionId": "G8-OVERLAP:d4-C"
      },
      {
        "text": "\\(31\\) members",
        "correct": false,
        "feedback": "Chose \\(31\\) members. Found the overlap \\(14\\) and added the 'only tea' cell, \\(17 + 14 = 31\\), which is the tea circle; the milk circle uses the \\(13\\) who chose milk only, so \\(13 + 14 = 27\\) members.",
        "misconceptionId": "G8-OVERLAP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to find a missing region first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d4-B",
        "description": "Chose \\(14\\) members",
        "rootCause": "Wrong Value Reported — Found the overlap, \\(50 − 17 − 13 − 6 = 14\\), and stopped; the question asks for everyone who chose milk, which also includes the \\(13\\) who chose milk only, so \\(13 + 14 = 27\\) members.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-C",
        "description": "Chose \\(33\\) members",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted only the two 'only' cells from \\(50\\), \\(50 − 17 − 13 = 20\\), leaving the \\(6\\) who chose neither in the count, and then added the milk-only cell, \\(13 + 20 = 33\\); the overlap is \\(50 − 17 − 13 − 6 = 14\\), so milk has \\(13 + 14 = 27\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-D",
        "description": "Chose \\(31\\) members",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the overlap \\(14\\) and added the 'only tea' cell, \\(17 + 14 = 31\\), which is the tea circle; the milk circle uses the \\(13\\) who chose milk only, so \\(13 + 14 = 27\\) members.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Every pair of players in a club plays one game against each other. The club grows from \\(6\\) players to \\(8\\) players. How many more pairs of players are there now?",
    "options": [
      {
        "text": "\\(26\\) pairs",
        "correct": false,
        "feedback": "Chose \\(26\\) pairs. Multiplied \\(8 × 7 = 56\\) and \\(6 × 5 = 30\\) and took the difference, \\(56 − 30\\) gives \\(26\\), counting every pair twice in both clubs. Each pair is one pair, so the counts are \\(56 ÷ 2 = 28\\) and \\(30 ÷ 2 = 15\\), and the difference is \\(13\\).",
        "misconceptionId": "G8-OVERLAP:d5-A"
      },
      {
        "text": "\\(28\\) pairs",
        "correct": false,
        "feedback": "Chose \\(28\\) pairs. Counted the pairs for \\(8\\) players, \\(8 × 7 ÷ 2 = 28\\), and stopped there. The question asks how many more than the \\(6 × 5 ÷ 2 = 15\\) pairs before, so the answer is \\(13\\).",
        "misconceptionId": "G8-COUNT:d5-B"
      },
      {
        "text": "\\(13\\) pairs",
        "correct": true,
        "feedback": "Correct. Eight players give \\(8 × 7 ÷ 2 = 28\\) pairs and \\(6\\) players give \\(6 × 5 ÷ 2 = 15\\) pairs, and the difference is \\(28 − 15\\) gives \\(13\\)."
      },
      {
        "text": "\\(2\\) pairs",
        "correct": false,
        "feedback": "Chose \\(2\\) pairs. Subtracted the sizes, \\(8 − 6\\) gives \\(2\\), which is the number of new players and not the number of new pairs. Each new player also pairs with all the old players, so the pair counts \\(28\\) and \\(15\\) must be compared.",
        "misconceptionId": "G8-PAIRS:d5-D"
      }
    ],
    "backward": "Earlier in this chapter nPr counted ordered picks, and here each pair is counted once; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d5-A",
        "description": "Chose \\(26\\) pairs",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(8 × 7 = 56\\) and \\(6 × 5 = 30\\) and took the difference, \\(56 − 30\\) gives \\(26\\), counting every pair twice in both clubs.",
        "remediation": "Each pair is one pair, so the counts are \\(56 ÷ 2 = 28\\) and \\(30 ÷ 2 = 15\\), and the difference is \\(13\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d5-B",
        "description": "Chose \\(28\\) pairs",
        "rootCause": "Counting Off-By-One — Counted the pairs for \\(8\\) players, \\(8 × 7 ÷ 2 = 28\\), and stopped there.",
        "remediation": "The question asks how many more than the \\(6 × 5 ÷ 2 = 15\\) pairs before, so the answer is \\(13\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:d5-D",
        "description": "Chose \\(2\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Subtracted the sizes, \\(8 − 6\\) gives \\(2\\), which is the number of new players and not the number of new pairs.",
        "remediation": "Each new player also pairs with all the old players, so the pair counts \\(28\\) and \\(15\\) must be compared."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A panel of \\(4\\) is chosen from \\(5\\) men and \\(4\\) women. It must have at least \\(2\\) women. How many panels are possible?",
    "options": [
      {
        "text": "\\(126\\) panels",
        "correct": false,
        "feedback": "Chose \\(126\\) panels. Chose \\(2\\) women in \\(4C2\\) = \\(6\\) ways and then any \\(2\\) of the other \\(7\\) people, \\(7C2\\) = \\(21\\), so \\(6 × 21 = 126\\). A panel with \\(3\\) or \\(4\\) women is counted more than once. Separate cases give \\(60\\) plus \\(20\\) plus \\(1\\) is \\(81\\).",
        "misconceptionId": "G8-CASEWORK:d6-A"
      },
      {
        "text": "\\(80\\) panels",
        "correct": false,
        "feedback": "Chose \\(80\\) panels. Added the cases of exactly \\(2\\) women and exactly \\(3\\) women, \\(60\\) plus \\(20\\) is \\(80\\), and left out the panel of \\(4\\) women. Add that case too: \\(80\\) plus \\(1\\) is \\(81\\).",
        "misconceptionId": "G8-CASEWORK:d6-B"
      },
      {
        "text": "\\(1\\,200\\) panels",
        "correct": false,
        "feedback": "Chose \\(1\\,200\\) panels. Multiplied the counts of the cases, \\(60 × 20 × 1 = 1\\,200\\), instead of adding them. Separate cases add: \\(60\\) plus \\(20\\) plus \\(1\\) is \\(81\\).",
        "misconceptionId": "G8-OPSWAP:d6-C"
      },
      {
        "text": "\\(81\\) panels",
        "correct": true,
        "feedback": "Correct. Exactly \\(2\\) women: \\(4C2\\) = \\(6\\) and \\(5C2\\) = \\(10\\), so \\(6 × 10 = 60\\). Exactly \\(3\\) women: \\(4C3\\) = \\(4\\) and \\(5C1\\) = \\(5\\), so \\(4 × 5 = 20\\). All \\(4\\) women: \\(4C4\\) = \\(1\\). The cases are separate, so add: \\(60\\) plus \\(20\\) plus \\(1\\) is \\(81\\), so \\(81\\) panels."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d6-A",
        "description": "Chose \\(126\\) panels",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Chose \\(2\\) women in \\(4C2\\) = \\(6\\) ways and then any \\(2\\) of the other \\(7\\) people, \\(7C2\\) = \\(21\\), so \\(6 × 21 = 126\\).",
        "remediation": "A panel with \\(3\\) or \\(4\\) women is counted more than once. Separate cases give \\(60\\) plus \\(20\\) plus \\(1\\) is \\(81\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d6-B",
        "description": "Chose \\(80\\) panels",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the cases of exactly \\(2\\) women and exactly \\(3\\) women, \\(60\\) plus \\(20\\) is \\(80\\), and left out the panel of \\(4\\) women.",
        "remediation": "Add that case too: \\(80\\) plus \\(1\\) is \\(81\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d6-C",
        "description": "Chose \\(1\\,200\\) panels",
        "rootCause": "Wrong Operation Substituted — Multiplied the counts of the cases, \\(60 × 20 × 1 = 1\\,200\\), instead of adding them.",
        "remediation": "Separate cases add: \\(60\\) plus \\(20\\) plus \\(1\\) is \\(81\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "Using the digits \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\), how many \\(3\\)-digit numbers can be made if no digit is used twice? The first digit is not \\(0\\).",
    "options": [
      {
        "text": "\\(180\\) numbers",
        "correct": true,
        "feedback": "Correct. The first digit has \\(6\\) choices (not \\(0\\)), the second has \\(6\\) (the \\(7\\) digits less the one used), and the third has \\(5\\), so \\(6 × 6 × 5 = 180\\)."
      },
      {
        "text": "\\(216\\) numbers",
        "correct": false,
        "feedback": "Chose \\(216\\) numbers. Gave every later digit \\(6\\) choices, \\(6 × 6 × 6 = 216\\), and did not reduce the choices for the used digits. The third digit has only \\(5\\), so \\(6 × 6 × 5 = 180\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(294\\) numbers",
        "correct": false,
        "feedback": "Chose \\(294\\) numbers. Let the digits repeat, \\(6 × 7 × 7 = 294\\), though no digit may be used twice. The second digit has \\(6\\) choices and the third \\(5\\), so \\(6 × 6 × 5 = 180\\).",
        "misconceptionId": "G8-REPEATRULE:d7-C"
      },
      {
        "text": "\\(210\\) numbers",
        "correct": false,
        "feedback": "Chose \\(210\\) numbers. Gave the first digit all \\(7\\) choices, \\(7 × 6 × 5 = 210\\), which lets the number start with \\(0\\). The first digit has \\(6\\) choices, so \\(6 × 6 × 5 = 180\\).",
        "misconceptionId": "G8-OTHER:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d7-B",
        "description": "Chose \\(216\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave every later digit \\(6\\) choices, \\(6 × 6 × 6 = 216\\), and did not reduce the choices for the used digits.",
        "remediation": "The third digit has only \\(5\\), so \\(6 × 6 × 5 = 180\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d7-C",
        "description": "Chose \\(294\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the digits repeat, \\(6 × 7 × 7 = 294\\), though no digit may be used twice.",
        "remediation": "The second digit has \\(6\\) choices and the third \\(5\\), so \\(6 × 6 × 5 = 180\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d7-D",
        "description": "Chose \\(210\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the first digit all \\(7\\) choices, \\(7 × 6 × 5 = 210\\), which lets the number start with \\(0\\).",
        "remediation": "The first digit has \\(6\\) choices, so \\(6 × 6 × 5 = 180\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A day plan picks \\(3\\) different activities from \\(5\\) outdoor and \\(4\\) indoor ones, and order does not matter. How many plans use at least \\(2\\) indoor activities?",
    "options": [
      {
        "text": "\\(30\\) plans",
        "correct": false,
        "feedback": "Chose \\(30\\) plans. Counted the plans with exactly \\(2\\) indoor activities, \\(4C2\\) = \\(6\\) and \\(5C1\\) = \\(5\\), so \\(6 × 5 = 30\\), and left out the plans with \\(3\\) indoor activities. Those add \\(4C3\\) = \\(4\\), so \\(30 + 4\\), which is \\(34\\).",
        "misconceptionId": "G8-ATLEAST:d8-A"
      },
      {
        "text": "\\(34\\) plans",
        "correct": true,
        "feedback": "Correct. Exactly \\(2\\) indoor: \\(4C2\\) = \\(6\\) and \\(5C1\\) = \\(5\\), so \\(6 × 5 = 30\\) plans. Exactly \\(3\\) indoor: \\(4C3\\) = \\(4\\) plans. The cases are separate, so \\(30 + 4\\), which is \\(34\\)."
      },
      {
        "text": "\\(42\\) plans",
        "correct": false,
        "feedback": "Chose \\(42\\) plans. Picked \\(2\\) indoor activities, \\(4C2\\) = \\(6\\), then any one of the other \\(7\\), so \\(6 × 7 = 42\\), which counts each plan with \\(3\\) indoor activities three times. Counting each case once gives \\(30 + 4\\), which is \\(34\\).",
        "misconceptionId": "G8-WRONGOP:d8-C"
      },
      {
        "text": "\\(84\\) plans",
        "correct": false,
        "feedback": "Chose \\(84\\) plans. Counted every plan of \\(3\\) from all \\(9\\) activities, \\(9C3\\) = \\(84\\), and ignored the indoor condition. Only the cases with \\(2\\) or \\(3\\) indoor count, so \\(30 + 4\\), which is \\(34\\).",
        "misconceptionId": "G8-CONDITION:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d8-A",
        "description": "Chose \\(30\\) plans",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted the plans with exactly \\(2\\) indoor activities, \\(4C2\\) = \\(6\\) and \\(5C1\\) = \\(5\\), so \\(6 × 5 = 30\\), and left out the plans with \\(3\\) indoor activities.",
        "remediation": "Those add \\(4C3\\) = \\(4\\), so \\(30 + 4\\), which is \\(34\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d8-C",
        "description": "Chose \\(42\\) plans",
        "rootCause": "Wrong Operation Substituted — Picked \\(2\\) indoor activities, \\(4C2\\) = \\(6\\), then any one of the other \\(7\\), so \\(6 × 7 = 42\\), which counts each plan with \\(3\\) indoor activities three times.",
        "remediation": "Counting each case once gives \\(30 + 4\\), which is \\(34\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d8-D",
        "description": "Chose \\(84\\) plans",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every plan of \\(3\\) from all \\(9\\) activities, \\(9C3\\) = \\(84\\), and ignored the indoor condition.",
        "remediation": "Only the cases with \\(2\\) or \\(3\\) indoor count, so \\(30 + 4\\), which is \\(34\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(5\\) people stand in a row. Tia and Uma must NOT stand next to each other. How many queues are possible?",
    "options": [
      {
        "text": "\\(72\\) queues",
        "correct": true,
        "feedback": "Correct. All queues: \\(5\\)! = \\(120\\). Together: the block and \\(3\\) others make \\(4\\) objects, \\(4\\)! = \\(24\\), and \\(2\\) inside orders, \\(24 × 2 = 48\\). Subtracting \\(48\\) from \\(120\\) leaves \\(72\\), which gives \\(72\\) queues."
      },
      {
        "text": "\\(48\\) queues",
        "correct": false,
        "feedback": "Chose \\(48\\) queues. Found \\(4\\)! × \\(2 = 48\\), but that counts the queues where Tia and Uma ARE together. The question asks for the other queues, so \\(48\\) must be subtracted from \\(120\\).",
        "misconceptionId": "G8-COUNT:d9-B"
      },
      {
        "text": "\\(96\\) queues",
        "correct": false,
        "feedback": "Chose \\(96\\) queues. Subtracted the block count \\(24\\) from \\(120\\) to get \\(96\\), but the block of Tia and Uma can swap inside, so the queues with them together number \\(24 × 2 = 48\\), not \\(24\\).",
        "misconceptionId": "G8-SWAP:d9-C"
      },
      {
        "text": "\\(120\\) queues",
        "correct": false,
        "feedback": "Chose \\(120\\) queues. Gave \\(5\\)! = \\(120\\), all the queues, and ignored the rule that Tia and Uma must not be next to each other.",
        "misconceptionId": "G8-CONDITION:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d9-B",
        "description": "Chose \\(48\\) queues",
        "rootCause": "Counting Off-By-One — Found \\(4\\)! × \\(2 = 48\\), but that counts the queues where Tia and Uma ARE together.",
        "remediation": "The question asks for the other queues, so \\(48\\) must be subtracted from \\(120\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d9-C",
        "description": "Chose \\(96\\) queues",
        "rootCause": "Values Swapped (Order Confused) — Subtracted the block count \\(24\\) from \\(120\\) to get \\(96\\), but the block of Tia and Uma can swap inside, so the queues with them together number \\(24 × 2 = 48\\), not \\(24\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-CONDITION:d9-D",
        "description": "Chose \\(120\\) queues",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave \\(5\\)! = \\(120\\), all the queues, and ignored the rule that Tia and Uma must not be next to each other.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "How many whole numbers from \\(1\\) to \\(50\\) are multiples of \\(4\\), of \\(10\\), or of both?",
    "options": [
      {
        "text": "\\(17\\) multiples",
        "correct": false,
        "feedback": "Chose \\(17\\) multiples. Added the multiples of \\(4\\) and of \\(10\\), \\(12 + 5 = 17\\), without taking away the multiples of both; \\(20\\) and \\(40\\) are in both lists, so \\(17 − 2 = 15\\) multiples.",
        "misconceptionId": "G8-COMPLEMENT:d10-A"
      },
      {
        "text": "\\(15\\) multiples",
        "correct": true,
        "feedback": "Correct. Multiples of \\(4\\): \\(4 × 12 = 48\\), so \\(12\\). Multiples of \\(10\\): \\(10 × 5 = 50\\), so \\(5\\). Multiples of both are the multiples of \\(20\\), namely \\(20\\) and \\(40\\), so \\(2\\). They are in both lists, so \\(12 + 5 − 2 = 15\\) multiples."
      },
      {
        "text": "\\(16\\) multiples",
        "correct": false,
        "feedback": "Chose \\(16\\) multiples. Multiplied \\(4 × 10 = 40\\) to find the numbers divisible by both and took the single multiple of \\(40\\) as the overlap, \\(12 + 5 − 1 = 16\\); the common multiples are those of \\(20\\), namely \\(20\\) and \\(40\\), so the overlap is \\(2\\).",
        "misconceptionId": "G8-OVERLAP:d10-C"
      },
      {
        "text": "\\(13\\) multiples",
        "correct": false,
        "feedback": "Chose \\(13\\) multiples. Subtracted the overlap twice, \\(12 + 5 − 2 − 2 = 13\\), after it was already removed once; the \\(2\\) common multiples are taken away once, so \\(12 + 5 − 2 = 15\\) multiples.",
        "misconceptionId": "G8-OVERLAP:d10-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to count multiples of two numbers without counting one twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d10-A",
        "description": "Chose \\(17\\) multiples",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Added the multiples of \\(4\\) and of \\(10\\), \\(12 + 5 = 17\\), without taking away the multiples of both; \\(20\\) and \\(40\\) are in both lists, so \\(17 − 2 = 15\\) multiples.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G8-OVERLAP:d10-C",
        "description": "Chose \\(16\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(4 × 10 = 40\\) to find the numbers divisible by both and took the single multiple of \\(40\\) as the overlap, \\(12 + 5 − 1 = 16\\); the common multiples are those of \\(20\\), namely \\(20\\) and \\(40\\), so the overlap is \\(2\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d10-D",
        "description": "Chose \\(13\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the overlap twice, \\(12 + 5 − 2 − 2 = 13\\), after it was already removed once; the \\(2\\) common multiples are taken away once, so \\(12 + 5 − 2 = 15\\) multiples.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A committee of \\(3\\) is chosen from \\(8\\) people, and the order does not matter. How many different committees are there?",
    "options": [
      {
        "text": "\\(336\\) committees",
        "correct": false,
        "feedback": "Chose \\(336\\) committees. Multiplied \\(8 × 7 × 6 = 336\\), which counts the same \\(3\\) people in every order as different committees. That is \\(8P3\\), and each committee is counted \\(3 × 2 × 1 = 6\\) times, so \\(336 ÷ 6 = 56\\).",
        "misconceptionId": "G8-COUNT:d11-A"
      },
      {
        "text": "\\(112\\) committees",
        "correct": false,
        "feedback": "Chose \\(112\\) committees. Divided \\(336 ÷ 3 = 112\\), dividing by the committee size only. The \\(3\\) people can be ordered in \\(3 × 2 × 1 = 6\\) ways, so the divisor is \\(6\\) and \\(336 ÷ 6 = 56\\).",
        "misconceptionId": "G8-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(24\\) committees",
        "correct": false,
        "feedback": "Chose \\(24\\) committees. Multiplied \\(8 × 3 = 24\\), the number of people by the size of the committee, which does not count committees. The three choices are \\(8\\), \\(7\\) and \\(6\\), and \\(8 × 7 × 6 = 336\\) ordered picks give \\(336 ÷ 6 = 56\\).",
        "misconceptionId": "G8-OTHER:d11-C"
      },
      {
        "text": "\\(56\\) committees",
        "correct": true,
        "feedback": "Correct. There are \\(8 × 7 × 6 = 336\\) ordered picks, and each committee is counted \\(3 × 2 × 1 = 6\\) times, so \\(336 ÷ 6 = 56\\)."
      }
    ],
    "backward": "Earlier in this chapter nPr counted ordered picks, and here the order is divided out; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d11-A",
        "description": "Chose \\(336\\) committees",
        "rootCause": "Counting Off-By-One — Multiplied \\(8 × 7 × 6 = 336\\), which counts the same \\(3\\) people in every order as different committees.",
        "remediation": "That is \\(8P3\\), and each committee is counted \\(3 × 2 × 1 = 6\\) times, so \\(336 ÷ 6 = 56\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-B",
        "description": "Chose \\(112\\) committees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(336 ÷ 3 = 112\\), dividing by the committee size only.",
        "remediation": "The \\(3\\) people can be ordered in \\(3 × 2 × 1 = 6\\) ways, so the divisor is \\(6\\) and \\(336 ÷ 6 = 56\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d11-C",
        "description": "Chose \\(24\\) committees",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(8 × 3 = 24\\), the number of people by the size of the committee, which does not count committees.",
        "remediation": "The three choices are \\(8\\), \\(7\\) and \\(6\\), and \\(8 × 7 × 6 = 336\\) ordered picks give \\(336 ÷ 6 = 56\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Three different digits from \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are laid in a row to make a \\(3\\)-digit number. The leading digit is not \\(0\\). How many of these numbers are odd?",
    "options": [
      {
        "text": "\\(24\\) integers",
        "correct": false,
        "feedback": "Chose \\(24\\) integers. Tested the first digit for odd instead of the last, \\(2 × 4 × 3 = 24\\). A number is odd because of its last digit, so the last digit must be \\(1\\) or \\(3\\). The count is \\(2 × 3 × 3 = 18\\).",
        "misconceptionId": "G8-WRONGOP:d12-A"
      },
      {
        "text": "\\(32\\) integers",
        "correct": false,
        "feedback": "Chose \\(32\\) integers. Filled the first two places before the last, \\(4 × 4 × 2 = 32\\), but the odd last digit may already be used. Fix the last digit first, then the first digit, then the middle digit: \\(2 × 3 × 3 = 18\\).",
        "misconceptionId": "G8-PARITY:d12-B"
      },
      {
        "text": "\\(18\\) integers",
        "correct": true,
        "feedback": "Correct. An odd number ends in \\(1\\) or \\(3\\), so the last digit has \\(2\\) choices. The first digit cannot be \\(0\\) or the last digit, so it has \\(3\\) choices. The middle digit is any of the \\(3\\) digits left. Then \\(2 × 3 × 3 = 18\\), so \\(18\\) integers."
      },
      {
        "text": "\\(48\\) integers",
        "correct": false,
        "feedback": "Chose \\(48\\) integers. Counted every \\(3\\)-digit number, \\(4 × 4 × 3 = 48\\), and ignored the odd condition. Only numbers ending in \\(1\\) or \\(3\\) are odd.",
        "misconceptionId": "G8-CONDITION:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d12-A",
        "description": "Chose \\(24\\) integers",
        "rootCause": "Wrong Operation Substituted — Tested the first digit for odd instead of the last, \\(2 × 4 × 3 = 24\\).",
        "remediation": "A number is odd because of its last digit, so the last digit must be \\(1\\) or \\(3\\). The count is \\(2 × 3 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G8-PARITY:d12-B",
        "description": "Chose \\(32\\) integers",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Filled the first two places before the last, \\(4 × 4 × 2 = 32\\), but the odd last digit may already be used.",
        "remediation": "Fix the last digit first, then the first digit, then the middle digit: \\(2 × 3 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d12-D",
        "description": "Chose \\(48\\) integers",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every \\(3\\)-digit number, \\(4 × 4 × 3 = 48\\), and ignored the odd condition.",
        "remediation": "Only numbers ending in \\(1\\) or \\(3\\) are odd."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A cafe offers \\(2\\) hot drinks and \\(3\\) cold drinks. Each hot drink comes with a choice of \\(4\\) snacks, and each cold drink with a choice of \\(5\\) snacks. How many different meals of one drink and one snack are there?",
    "options": [
      {
        "text": "\\(120\\) meals",
        "correct": false,
        "feedback": "Chose \\(120\\) meals. Multiplied all four numbers, \\(2 × 3 × 4 × 5 = 120\\), as if a drink and a snack were chosen in two separate stages. The snack count depends on the drink, so \\(2 × 4 + 3 × 5\\), which is \\(23\\).",
        "misconceptionId": "G8-MULTIPLES:d13-A"
      },
      {
        "text": "\\(14\\) meals",
        "correct": false,
        "feedback": "Chose \\(14\\) meals. Added every number, \\(2 + 3 + 4 + 5\\), which is \\(14\\), instead of multiplying within each case. The cases are \\(2 × 4 = 8\\) and \\(3 × 5 = 15\\), so \\(8 + 15\\), which is \\(23\\).",
        "misconceptionId": "G8-OPSWAP:d13-B"
      },
      {
        "text": "\\(20\\) meals",
        "correct": false,
        "feedback": "Chose \\(20\\) meals. Multiplied all \\(5\\) drinks \\((2 + 3)\\) by \\(4\\) snacks, \\(5 × 4 = 20\\), as if every drink had the same number of snacks. Cold drinks have \\(5\\) snacks, so the cases are \\(2 × 4 + 3 × 5\\), which is \\(23\\).",
        "misconceptionId": "G8-CASEWORK:d13-C"
      },
      {
        "text": "\\(23\\) meals",
        "correct": true,
        "feedback": "Correct. Hot drinks give \\(2 × 4 = 8\\) meals and cold drinks give \\(3 × 5 = 15\\) meals, and \\(8 + 15\\), which is \\(23\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d13-A",
        "description": "Chose \\(120\\) meals",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied all four numbers, \\(2 × 3 × 4 × 5 = 120\\), as if a drink and a snack were chosen in two separate stages.",
        "remediation": "The snack count depends on the drink, so \\(2 × 4 + 3 × 5\\), which is \\(23\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d13-B",
        "description": "Chose \\(14\\) meals",
        "rootCause": "Wrong Operation Substituted — Added every number, \\(2 + 3 + 4 + 5\\), which is \\(14\\), instead of multiplying within each case.",
        "remediation": "The cases are \\(2 × 4 = 8\\) and \\(3 × 5 = 15\\), so \\(8 + 15\\), which is \\(23\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d13-C",
        "description": "Chose \\(20\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied all \\(5\\) drinks \\((2 + 3)\\) by \\(4\\) snacks, \\(5 × 4 = 20\\), as if every drink had the same number of snacks.",
        "remediation": "Cold drinks have \\(5\\) snacks, so the cases are \\(2 × 4 + 3 × 5\\), which is \\(23\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "Count the \\(3\\)-digit passwords from the digits \\(1\\) to \\(6\\) that are less than \\(300\\), with no digit used twice, by cases on the first digit. Which line contains the first mistake? Line \\(1\\): First digit \\(1\\): \\(5 × 4 = 20\\) passwords Line \\(2\\): First digit \\(2\\): \\(5 × 5 = 25\\) passwords Line \\(3\\): Add the cases: \\(20 + 25\\) gives \\(45\\) Line \\(4\\): So \\(45\\) passwords are less than \\(300\\)",
    "options": [
      {
        "text": "Line \\(1\\) (First digit \\(1\\): \\(5 × 4 = 20\\) passwords)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (First digit \\(1\\): \\(5 × 4 = 20\\) passwords). Checked the choices after a first digit of \\(1\\): \\(5\\) digits are left for the second place and \\(4\\) for the third, and \\(5 × 4 = 20\\) is right. The first mistake comes later.",
        "misconceptionId": "G8-STEP:d14-A"
      },
      {
        "text": "Line \\(3\\) (Add the cases: \\(20 + 25\\) gives \\(45\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Add the cases: \\(20 + 25\\) gives \\(45\\)). Added \\(20 + 25\\), which is \\(45\\), a correct sum of the two numbers above it, but the \\(25\\) was already wrong. The first mistake is in Line \\(2\\), where the third place has \\(4\\) digits left, not \\(5\\).",
        "misconceptionId": "G8-STEP:d14-B"
      },
      {
        "text": "Line \\(2\\) (First digit \\(2\\): \\(5 × 5 = 25\\) passwords)",
        "correct": true,
        "feedback": "Correct. After a first digit of \\(2\\) and a second digit, only \\(4\\) digits are left for the third place, so the product is \\(5 × 4 = 20\\) passwords and the \\(25\\) is wrong."
      },
      {
        "text": "Line \\(4\\) (So \\(45\\) passwords are less than \\(300\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So \\(45\\) passwords are less than \\(300\\)). Read the final total as the error, but it follows correctly from Line \\(3\\). The fault began earlier in Line \\(2\\), where the product should be \\(5 × 4 = 20\\).",
        "misconceptionId": "G8-OTHER:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d14-A",
        "description": "Chose Line \\(1\\) (First digit \\(1\\): \\(5 × 4 = 20\\) passwords)",
        "rootCause": "Error Location Misidentified — Checked the choices after a first digit of \\(1\\): \\(5\\) digits are left for the second place and \\(4\\) for the third, and \\(5 × 4 = 20\\) is right.",
        "remediation": "The first mistake comes later."
      },
      {
        "misconceptionId": "G8-STEP:d14-B",
        "description": "Chose Line \\(3\\) (Add the cases: \\(20 + 25\\) gives \\(45\\))",
        "rootCause": "Error Location Misidentified — Added \\(20 + 25\\), which is \\(45\\), a correct sum of the two numbers above it, but the \\(25\\) was already wrong.",
        "remediation": "The first mistake is in Line \\(2\\), where the third place has \\(4\\) digits left, not \\(5\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d14-D",
        "description": "Chose Line \\(4\\) (So \\(45\\) passwords are less than \\(300\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Read the final total as the error, but it follows correctly from Line \\(3\\).",
        "remediation": "The fault began earlier in Line \\(2\\), where the product should be \\(5 × 4 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "How many different arrangements are there of the letters of the word SASSY?",
    "options": [
      {
        "text": "\\(20\\) arrangements",
        "correct": true,
        "feedback": "Correct. \\(5\\) letters give \\(5\\)! = \\(120\\) arrangements if all were different. The \\(3\\) S's can swap in \\(3\\)! = \\(6\\) ways without changing the word, so \\(120 ÷ 6 = 20\\), which gives \\(20\\) arrangements."
      },
      {
        "text": "\\(120\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(120\\) arrangements. Gave \\(5\\)! = \\(120\\), treating all \\(5\\) letters as different, but the \\(3\\) S's look the same, so swapping them does not make a new arrangement.",
        "misconceptionId": "G8-SWAP:d15-B"
      },
      {
        "text": "\\(114\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(114\\) arrangements. Subtracted \\(6\\) from \\(120\\) to get \\(114\\), instead of dividing. The swaps of the \\(3\\) S's repeat each arrangement \\(6\\) times, so \\(120 ÷ 6 = 20\\).",
        "misconceptionId": "G8-OPSWAP:d15-C"
      },
      {
        "text": "\\(40\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(40\\) arrangements. Divided \\(120\\) by \\(3\\) to get \\(40\\), using the number of S's, but swapping the \\(3\\) S's can be done in \\(3\\)! = \\(6\\) ways, so the division is by \\(6\\).",
        "misconceptionId": "G8-SWAP:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d15-B",
        "description": "Chose \\(120\\) arrangements",
        "rootCause": "Values Swapped (Order Confused) — Gave \\(5\\)! = \\(120\\), treating all \\(5\\) letters as different, but the \\(3\\) S's look the same, so swapping them does not make a new arrangement.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-OPSWAP:d15-C",
        "description": "Chose \\(114\\) arrangements",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(6\\) from \\(120\\) to get \\(114\\), instead of dividing.",
        "remediation": "The swaps of the \\(3\\) S's repeat each arrangement \\(6\\) times, so \\(120 ÷ 6 = 20\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d15-D",
        "description": "Chose \\(40\\) arrangements",
        "rootCause": "Values Swapped (Order Confused) — Divided \\(120\\) by \\(3\\) to get \\(40\\), using the number of S's, but swapping the \\(3\\) S's can be done in \\(3\\)! = \\(6\\) ways, so the division is by \\(6\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Of \\(30\\) pupils, \\(18\\) play cricket and \\(15\\) play football. A pupil may play both, one or neither. Which ONE statement must be true?",
    "options": [
      {
        "text": "Exactly \\(3\\) pupils play both sports",
        "correct": false,
        "feedback": "Chose Exactly \\(3\\) pupils play both sports. Took \\(3\\) as the exact overlap because \\(18 + 15 − 30 = 3\\), but that is only the smallest overlap; if \\(4\\) pupils play both, \\(18 + 15 − 4 = 29\\) play a sport and \\(1\\) plays neither, so \\(3\\) is not forced.",
        "misconceptionId": "G8-OVERLAP:d16-A"
      },
      {
        "text": "At least \\(3\\) pupils play both sports",
        "correct": true,
        "feedback": "Correct. The players of the two sports number \\(18 + 15 = 33\\), which is \\(33 − 30 = 3\\) more than the \\(30\\) pupils, so those \\(3\\) are counted twice and at least \\(3\\) pupils play both."
      },
      {
        "text": "At least \\(4\\) pupils play both sports",
        "correct": false,
        "feedback": "Chose At least \\(4\\) pupils play both sports. Rounded the forced minimum up from \\(3\\); the overlap can be exactly \\(3\\), with \\(15\\) playing only cricket, \\(12\\) only football and \\(3\\) both, since \\(15 + 12 + 3 = 30\\), so at least \\(4\\) is not forced.",
        "misconceptionId": "G8-OVERLAP:d16-C"
      },
      {
        "text": "Every pupil plays at least one of the sports",
        "correct": false,
        "feedback": "Chose Every pupil plays at least one of the sports. Accepted a statement that is true when the overlap is exactly \\(3\\); if \\(4\\) pupils play both, then \\(18 + 15 − 4 = 29\\) pupils play a sport and \\(1\\) pupil plays neither, so it is not forced.",
        "misconceptionId": "G8-ALWAYSTRUE:d16-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, certain and impossible outcomes; extended here beyond Stage 9 to what must be true of an overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d16-A",
        "description": "Chose Exactly \\(3\\) pupils play both sports",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(3\\) as the exact overlap because \\(18 + 15 − 30 = 3\\), but that is only the smallest overlap; if \\(4\\) pupils play both, \\(18 + 15 − 4 = 29\\) play a sport and \\(1\\) plays neither, so \\(3\\) is not forced.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d16-C",
        "description": "Chose At least \\(4\\) pupils play both sports",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Rounded the forced minimum up from \\(3\\); the overlap can be exactly \\(3\\), with \\(15\\) playing only cricket, \\(12\\) only football and \\(3\\) both, since \\(15 + 12 + 3 = 30\\), so at least \\(4\\) is not forced.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d16-D",
        "description": "Chose Every pupil plays at least one of the sports",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted a statement that is true when the overlap is exactly \\(3\\); if \\(4\\) pupils play both, then \\(18 + 15 − 4 = 29\\) pupils play a sport and \\(1\\) pupil plays neither, so it is not forced.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A club of \\(8\\) people picks a president, a secretary and a treasurer, who have different jobs. A second club of \\(8\\) picks \\(3\\) people for a group with no jobs. How many more choices does the first club have?",
    "options": [
      {
        "text": "\\(336\\) choices",
        "correct": false,
        "feedback": "Chose \\(336\\) choices. Multiplied \\(8 × 7 × 6 = 336\\) for the club with jobs and stopped, without taking the second club's choices away. The question asks how many more, so the \\(56\\) groups of the second club must be taken from \\(336\\), leaving \\(280\\).",
        "misconceptionId": "G8-COMPLEMENT:d17-A"
      },
      {
        "text": "\\(392\\) choices",
        "correct": false,
        "feedback": "Chose \\(392\\) choices. Added \\(336\\) and \\(56\\) to reach \\(392\\), finding the total of both clubs instead of how many more the first has. The difference is \\(336 − 56\\) gives \\(280\\).",
        "misconceptionId": "G8-OVERLAP:d17-B"
      },
      {
        "text": "\\(6\\) choices",
        "correct": false,
        "feedback": "Chose \\(6\\) choices. Divided \\(336 ÷ 56 = 6\\), which says how many times as many choices the first club has, not how many more. The difference is \\(336 − 56\\) gives \\(280\\).",
        "misconceptionId": "G8-WRONGOP:d17-C"
      },
      {
        "text": "\\(280\\) choices",
        "correct": true,
        "feedback": "Correct. Different jobs make the order matter, so \\(8P3\\) = \\(336\\) from \\(8 × 7 × 6 = 336\\). A group with no jobs ignores order, so \\(8C3\\) = \\(56\\) from \\(336 ÷ 6 = 56\\). The first club has \\(336 − 56\\) gives \\(280\\) more."
      }
    ],
    "backward": "Earlier in this chapter nPr counted ordered picks, and here it is set against an unordered count; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d17-A",
        "description": "Chose \\(336\\) choices",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(8 × 7 × 6 = 336\\) for the club with jobs and stopped, without taking the second club's choices away.",
        "remediation": "The question asks how many more, so the \\(56\\) groups of the second club must be taken from \\(336\\), leaving \\(280\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d17-B",
        "description": "Chose \\(392\\) choices",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(336\\) and \\(56\\) to reach \\(392\\), finding the total of both clubs instead of how many more the first has.",
        "remediation": "The difference is \\(336 − 56\\) gives \\(280\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d17-C",
        "description": "Chose \\(6\\) choices",
        "rootCause": "Wrong Operation Substituted — Divided \\(336 ÷ 56 = 6\\), which says how many times as many choices the first club has, not how many more.",
        "remediation": "The difference is \\(336 − 56\\) gives \\(280\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The letters A, B, C, D and E are each used once to make a \\(5\\)-letter word. A and E are the vowels. How many words do NOT start with a vowel?",
    "options": [
      {
        "text": "\\(120\\) words",
        "correct": false,
        "feedback": "Chose \\(120\\) words. Counted all the words, \\(5 × 4 × 3 × 2 × 1 = 120\\), and did not remove those that start with a vowel. Remove \\(2 × 4 × 3 × 2 × 1 = 48\\) of them: \\(120\\) minus \\(48\\) is \\(72\\).",
        "misconceptionId": "G8-COUNT:d18-A"
      },
      {
        "text": "\\(72\\) words",
        "correct": true,
        "feedback": "Correct. All the words: \\(5 × 4 × 3 × 2 × 1 = 120\\). Words that start with A or E: \\(2 × 4 × 3 × 2 × 1 = 48\\). Words that do not start with a vowel: \\(120\\) minus \\(48\\) is \\(72\\), so \\(72\\) words."
      },
      {
        "text": "\\(48\\) words",
        "correct": false,
        "feedback": "Chose \\(48\\) words. Counted the words that start with a vowel, \\(2 × 4 × 3 × 2 × 1 = 48\\), which is the opposite of what is asked. Take them from all \\(120\\): \\(120\\) minus \\(48\\) is \\(72\\).",
        "misconceptionId": "G8-COUNT:d18-C"
      },
      {
        "text": "\\(96\\) words",
        "correct": false,
        "feedback": "Chose \\(96\\) words. Removed only the words that start with A, \\(4 × 3 × 2 × 1 = 24\\), so \\(120\\) minus \\(24\\) is \\(96\\), and forgot the words that start with E. Remove both: \\(120\\) minus \\(24\\) minus \\(24\\) is \\(72\\).",
        "misconceptionId": "G8-SIGN:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d18-A",
        "description": "Chose \\(120\\) words",
        "rootCause": "Counting Off-By-One — Counted all the words, \\(5 × 4 × 3 × 2 × 1 = 120\\), and did not remove those that start with a vowel.",
        "remediation": "Remove \\(2 × 4 × 3 × 2 × 1 = 48\\) of them: \\(120\\) minus \\(48\\) is \\(72\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d18-C",
        "description": "Chose \\(48\\) words",
        "rootCause": "Counting Off-By-One — Counted the words that start with a vowel, \\(2 × 4 × 3 × 2 × 1 = 48\\), which is the opposite of what is asked.",
        "remediation": "Take them from all \\(120\\): \\(120\\) minus \\(48\\) is \\(72\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d18-D",
        "description": "Chose \\(96\\) words",
        "rootCause": "Sign Error (Negative Numbers) — Removed only the words that start with A, \\(4 × 3 × 2 × 1 = 24\\), so \\(120\\) minus \\(24\\) is \\(96\\), and forgot the words that start with E.",
        "remediation": "Remove both: \\(120\\) minus \\(24\\) minus \\(24\\) is \\(72\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "Digits \\(0\\) to \\(7\\) are used, and a digit may repeat. How many \\(3\\)-digit numbers are divisible by \\(5\\)? The first digit is not \\(0\\).",
    "options": [
      {
        "text": "\\(112\\) numbers",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), so the last digit has \\(2\\) choices. The first has \\(7\\) and the middle has \\(8\\), so \\(7 × 8 × 2 = 112\\)."
      },
      {
        "text": "\\(128\\) numbers",
        "correct": false,
        "feedback": "Chose \\(128\\) numbers. Gave the first digit all \\(8\\) choices, \\(8 × 8 × 2 = 128\\), which lets the number start with \\(0\\). The first digit has \\(7\\) choices, so \\(7 × 8 × 2 = 112\\).",
        "misconceptionId": "G8-OTHER:d19-B"
      },
      {
        "text": "\\(56\\) numbers",
        "correct": false,
        "feedback": "Chose \\(56\\) numbers. Allowed only the last digit \\(5\\), \\(7 × 8 × 1 = 56\\), and left out the last digit \\(0\\). A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), so \\(7 × 8 × 2 = 112\\).",
        "misconceptionId": "G8-REPEATRULE:d19-C"
      },
      {
        "text": "\\(448\\) numbers",
        "correct": false,
        "feedback": "Chose \\(448\\) numbers. Ignored the divisibility rule and gave the last digit \\(8\\) choices, \\(7 × 8 × 8 = 448\\). The last digit must be \\(0\\) or \\(5\\), so \\(7 × 8 × 2 = 112\\).",
        "misconceptionId": "G8-CONDITION:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d19-B",
        "description": "Chose \\(128\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the first digit all \\(8\\) choices, \\(8 × 8 × 2 = 128\\), which lets the number start with \\(0\\).",
        "remediation": "The first digit has \\(7\\) choices, so \\(7 × 8 × 2 = 112\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d19-C",
        "description": "Chose \\(56\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed only the last digit \\(5\\), \\(7 × 8 × 1 = 56\\), and left out the last digit \\(0\\).",
        "remediation": "A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), so \\(7 × 8 × 2 = 112\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d19-D",
        "description": "Chose \\(448\\) numbers",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the divisibility rule and gave the last digit \\(8\\) choices, \\(7 × 8 × 8 = 448\\).",
        "remediation": "The last digit must be \\(0\\) or \\(5\\), so \\(7 × 8 × 2 = 112\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "\\(8\\) identical counters are split into \\(2\\) or \\(3\\) identical piles, and every pile has at least \\(1\\) counter. How many splits are there?",
    "options": [
      {
        "text": "\\(28\\) splits",
        "correct": false,
        "feedback": "Chose \\(28\\) splits. Counted each order of the piles as a new split, \\(7\\) for two piles and \\(21\\) for three piles, so \\(7 + 21\\), which is \\(28\\). The piles are identical, so only the sizes matter and \\(4 + 5\\), which is \\(9\\).",
        "misconceptionId": "G8-COUNT:d20-A"
      },
      {
        "text": "\\(5\\) splits",
        "correct": false,
        "feedback": "Chose \\(5\\) splits. Counted only the splits into \\(3\\) piles and left out the splits into \\(2\\) piles. The \\(4\\) splits into \\(2\\) piles add to them, so \\(4 + 5\\), which is \\(9\\).",
        "misconceptionId": "G8-COUNT:d20-B"
      },
      {
        "text": "\\(9\\) splits",
        "correct": true,
        "feedback": "Correct. Two piles have sizes (\\(7\\), \\(1\\)), (\\(6\\), \\(2\\)), (\\(5\\), \\(3\\)) and (\\(4\\), \\(4\\)), which is \\(4\\) splits. Three piles have sizes (\\(6\\), \\(1\\), \\(1\\)), (\\(5\\), \\(2\\), \\(1\\)), (\\(4\\), \\(3\\), \\(1\\)), (\\(4\\), \\(2\\), \\(2\\)) and (\\(3\\), \\(3\\), \\(2\\)), which is \\(5\\) splits. The cases are separate, so \\(4 + 5\\), which is \\(9\\)."
      },
      {
        "text": "\\(4\\) splits",
        "correct": false,
        "feedback": "Chose \\(4\\) splits. Counted only the splits into \\(2\\) piles and left out the splits into \\(3\\) piles. The \\(5\\) splits into \\(3\\) piles add to them, so \\(4 + 5\\), which is \\(9\\).",
        "misconceptionId": "G8-COUNT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d20-A",
        "description": "Chose \\(28\\) splits",
        "rootCause": "Counting Off-By-One — Counted each order of the piles as a new split, \\(7\\) for two piles and \\(21\\) for three piles, so \\(7 + 21\\), which is \\(28\\).",
        "remediation": "The piles are identical, so only the sizes matter and \\(4 + 5\\), which is \\(9\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d20-B",
        "description": "Chose \\(5\\) splits",
        "rootCause": "Counting Off-By-One — Counted only the splits into \\(3\\) piles and left out the splits into \\(2\\) piles.",
        "remediation": "The \\(4\\) splits into \\(2\\) piles add to them, so \\(4 + 5\\), which is \\(9\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d20-D",
        "description": "Chose \\(4\\) splits",
        "rootCause": "Counting Off-By-One — Counted only the splits into \\(2\\) piles and left out the splits into \\(3\\) piles.",
        "remediation": "The \\(5\\) splits into \\(3\\) piles add to them, so \\(4 + 5\\), which is \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(6\\) friends A, B, C, D, E and F sit in a row, and A, B and C must sit together, in any order. How many seatings are there?",
    "options": [
      {
        "text": "\\(24\\) seatings",
        "correct": false,
        "feedback": "Chose \\(24\\) seatings. Glued A, B and C into a block and arranged \\(4\\) objects, \\(4 × 3 × 2 × 1 = 24\\), but forgot the order inside the block. A, B and C can be ordered in \\(3\\)! = \\(6\\) ways.",
        "misconceptionId": "G8-OTHER:d21-A"
      },
      {
        "text": "\\(72\\) seatings",
        "correct": false,
        "feedback": "Chose \\(72\\) seatings. Multiplied \\(24 × 3 = 72\\), using the size of the block, but the inside of the block has \\(3\\)! = \\(6\\) orders, not \\(3\\). The right working is \\(24 × 6 = 144\\).",
        "misconceptionId": "G8-OTHER:d21-B"
      },
      {
        "text": "\\(720\\) seatings",
        "correct": false,
        "feedback": "Chose \\(720\\) seatings. Arranged all \\(6\\) friends freely, \\(6\\)! = \\(720\\), and ignored the rule that A, B and C must sit together.",
        "misconceptionId": "G8-CONDITION:d21-C"
      },
      {
        "text": "\\(144\\) seatings",
        "correct": true,
        "feedback": "Correct. The block and D, E, F make \\(4\\) objects, arranged in \\(4 × 3 × 2 × 1 = 24\\) ways. Inside the block A, B and C can be ordered in \\(3 × 2 × 1 = 6\\) ways, so \\(24 × 6 = 144\\), which gives \\(144\\) seatings."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d21-A",
        "description": "Chose \\(24\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 8) — Glued A, B and C into a block and arranged \\(4\\) objects, \\(4 × 3 × 2 × 1 = 24\\), but forgot the order inside the block.",
        "remediation": "A, B and C can be ordered in \\(3\\)! = \\(6\\) ways."
      },
      {
        "misconceptionId": "G8-OTHER:d21-B",
        "description": "Chose \\(72\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(24 × 3 = 72\\), using the size of the block, but the inside of the block has \\(3\\)! = \\(6\\) orders, not \\(3\\).",
        "remediation": "The right working is \\(24 × 6 = 144\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d21-C",
        "description": "Chose \\(720\\) seatings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Arranged all \\(6\\) friends freely, \\(6\\)! = \\(720\\), and ignored the rule that A, B and C must sit together.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A pack has cards of \\(4\\) shapes. Cards are drawn without looking. How many cards must be drawn, at the fewest, to be sure that \\(3\\) of them show the same shape?",
    "options": [
      {
        "text": "\\(12\\) cards",
        "correct": false,
        "feedback": "Chose \\(12\\) cards. Multiplied the shapes by the number wanted, \\(4 × 3 = 12\\), as if \\(3\\) of every shape were needed; the worst case has only \\(2\\) of each shape, \\(2 × 4 = 8\\) cards, and one more card gives \\(9\\).",
        "misconceptionId": "G8-CASEWORK:d22-A"
      },
      {
        "text": "\\(8\\) cards",
        "correct": false,
        "feedback": "Chose \\(8\\) cards. Found the worst case, \\(2\\) of each of the \\(4\\) shapes, \\(2 × 4 = 8\\), and stopped; these \\(8\\) cards can still avoid \\(3\\) of a kind, so one more card is needed: \\(8 + 1 = 9\\) cards.",
        "misconceptionId": "G8-CASEWORK:d22-B"
      },
      {
        "text": "\\(9\\) cards",
        "correct": true,
        "feedback": "Correct. The worst case draws \\(3 − 1 = 2\\) cards of each of the \\(4\\) shapes, \\(2 × 4 = 8\\) cards, with no shape reaching \\(3\\); the next card must give \\(3\\) of one shape, so \\(8 + 1 = 9\\) cards."
      },
      {
        "text": "\\(7\\) cards",
        "correct": false,
        "feedback": "Chose \\(7\\) cards. Added the shapes and the number wanted, \\(4 + 3 = 7\\), which does not describe the worst case; the worst case is \\(2\\) of each shape, \\(2 × 4 = 8\\) cards, and the next card gives \\(3\\) of a kind, so \\(8 + 1 = 9\\).",
        "misconceptionId": "G8-CASEWORK:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d22-A",
        "description": "Chose \\(12\\) cards",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the shapes by the number wanted, \\(4 × 3 = 12\\), as if \\(3\\) of every shape were needed; the worst case has only \\(2\\) of each shape, \\(2 × 4 = 8\\) cards, and one more card gives \\(9\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:d22-B",
        "description": "Chose \\(8\\) cards",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Found the worst case, \\(2\\) of each of the \\(4\\) shapes, \\(2 × 4 = 8\\), and stopped; these \\(8\\) cards can still avoid \\(3\\) of a kind, so one more card is needed: \\(8 + 1 = 9\\) cards.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:d22-D",
        "description": "Chose \\(7\\) cards",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the shapes and the number wanted, \\(4 + 3 = 7\\), which does not describe the worst case; the worst case is \\(2\\) of each shape, \\(2 × 4 = 8\\) cards, and the next card gives \\(3\\) of a kind, so \\(8 + 1 = 9\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A team of \\(3\\) is chosen from \\(9\\) players, and one named player must be on the team. How many different teams are there?",
    "options": [
      {
        "text": "\\(28\\) teams",
        "correct": true,
        "feedback": "Correct. The named player is already in, so \\(2\\) more are chosen from the other \\(8\\). There are \\(8 × 7 = 56\\) ordered picks, each pair is counted twice, and \\(56 ÷ 2 = 28\\)."
      },
      {
        "text": "\\(56\\) teams",
        "correct": false,
        "feedback": "Chose \\(56\\) teams. Multiplied \\(8 × 7 = 56\\) and stopped, counting the \\(2\\) other players in both orders. Two players chosen from \\(8\\) are counted twice by \\(56\\), so \\(56 ÷ 2 = 28\\).",
        "misconceptionId": "G8-ORDERMATTERS:d23-B"
      },
      {
        "text": "\\(84\\) teams",
        "correct": false,
        "feedback": "Chose \\(84\\) teams. Multiplied \\(9 × 8 × 7 = 504\\) and divided by \\(6\\) to get \\(84\\), which is \\(9C3\\) and ignores that the named player is already on the team. The named player is fixed, so only \\(2\\) more players are chosen, from the other \\(8\\).",
        "misconceptionId": "G8-REPEATRULE:d23-C"
      },
      {
        "text": "\\(36\\) teams",
        "correct": false,
        "feedback": "Chose \\(36\\) teams. Multiplied \\(9 × 8 = 72\\) and divided by \\(2\\) to get \\(36\\), choosing \\(2\\) players from all \\(9\\) as if the named player were not one of the \\(3\\). The named player is one of the \\(3\\), so \\(2\\) more are chosen from \\(8\\), and \\(8 × 7 ÷ 2 = 28\\).",
        "misconceptionId": "G8-COMPLEMENT:d23-D"
      }
    ],
    "backward": "Earlier in this chapter nPr counted ordered picks, and here the order is divided out; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d23-B",
        "description": "Chose \\(56\\) teams",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(8 × 7 = 56\\) and stopped, counting the \\(2\\) other players in both orders.",
        "remediation": "Two players chosen from \\(8\\) are counted twice by \\(56\\), so \\(56 ÷ 2 = 28\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d23-C",
        "description": "Chose \\(84\\) teams",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(9 × 8 × 7 = 504\\) and divided by \\(6\\) to get \\(84\\), which is \\(9C3\\) and ignores that the named player is already on the team.",
        "remediation": "The named player is fixed, so only \\(2\\) more players are chosen, from the other \\(8\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d23-D",
        "description": "Chose \\(36\\) teams",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Multiplied \\(9 × 8 = 72\\) and divided by \\(2\\) to get \\(36\\), choosing \\(2\\) players from all \\(9\\) as if the named player were not one of the \\(3\\).",
        "remediation": "The named player is one of the \\(3\\), so \\(2\\) more are chosen from \\(8\\), and \\(8 × 7 ÷ 2 = 28\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Each ticket in a bag shows one letter from A, B and one digit from \\(1\\), \\(2\\). How many tickets must be drawn to be sure that \\(3\\) of them show the same letter and digit?",
    "options": [
      {
        "text": "\\(8\\) tickets",
        "correct": false,
        "feedback": "Chose \\(8\\) tickets. Allowed \\(2\\) tickets for each of the \\(4\\) kinds, \\(2 × 4 = 8\\), and stopped. With \\(8\\) tickets there can still be exactly \\(2\\) of each kind, so one more draw is needed: \\(8\\) plus \\(1\\) is \\(9\\).",
        "misconceptionId": "G8-REPEATRULE:d24-A"
      },
      {
        "text": "\\(9\\) tickets",
        "correct": true,
        "feedback": "Correct. The kinds are the letter and digit pairs: \\(2 × 2 = 4\\) kinds. To avoid \\(3\\) of one kind, draw at most \\(2\\) of each: \\(2 × 4 = 8\\) tickets. The next ticket forces \\(3\\) of a kind: \\(8\\) plus \\(1\\) is \\(9\\), so \\(9\\) tickets."
      },
      {
        "text": "\\(5\\) tickets",
        "correct": false,
        "feedback": "Chose \\(5\\) tickets. Took \\(4\\) plus \\(1\\) is \\(5\\), which makes sure only of \\(2\\) tickets of the same kind. To be sure of \\(3\\), allow \\(2\\) of each kind first: \\(2 × 4 = 8\\), and \\(8\\) plus \\(1\\) is \\(9\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(13\\) tickets",
        "correct": false,
        "feedback": "Chose \\(13\\) tickets. Allowed \\(3\\) tickets for each kind before the next draw, \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\), but only \\(2\\) of a kind can be avoided if \\(3\\) of a kind is to be forced. Use \\(2 × 4 = 8\\), and \\(8\\) plus \\(1\\) is \\(9\\).",
        "misconceptionId": "G8-REPEATRULE:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d24-A",
        "description": "Chose \\(8\\) tickets",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed \\(2\\) tickets for each of the \\(4\\) kinds, \\(2 × 4 = 8\\), and stopped.",
        "remediation": "With \\(8\\) tickets there can still be exactly \\(2\\) of each kind, so one more draw is needed: \\(8\\) plus \\(1\\) is \\(9\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-C",
        "description": "Chose \\(5\\) tickets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(4\\) plus \\(1\\) is \\(5\\), which makes sure only of \\(2\\) tickets of the same kind.",
        "remediation": "To be sure of \\(3\\), allow \\(2\\) of each kind first: \\(2 × 4 = 8\\), and \\(8\\) plus \\(1\\) is \\(9\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d24-D",
        "description": "Chose \\(13\\) tickets",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed \\(3\\) tickets for each kind before the next draw, \\(3 × 4 = 12\\), and \\(12\\) plus \\(1\\) is \\(13\\), but only \\(2\\) of a kind can be avoided if \\(3\\) of a kind is to be forced.",
        "remediation": "Use \\(2 × 4 = 8\\), and \\(8\\) plus \\(1\\) is \\(9\\)."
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
    "question": "A shop has \\(4\\) plain shirts and \\(3\\) striped shirts. Each plain shirt goes with \\(3\\) pairs of trousers, and each striped shirt with \\(2\\) pairs. How many different outfits of one shirt and one pair of trousers are there?",
    "options": [
      {
        "text": "\\(12\\) outfits",
        "correct": false,
        "feedback": "Chose \\(12\\) outfits. Counted only the plain shirts, \\(4 × 3 = 12\\), and left out the striped shirts. The striped case adds \\(3 × 2 = 6\\), so \\(12 + 6\\), which is \\(18\\).",
        "misconceptionId": "G8-COUNT:r1-A"
      },
      {
        "text": "\\(18\\) outfits",
        "correct": true,
        "feedback": "Correct. Plain shirts give \\(4 × 3 = 12\\) outfits and striped shirts give \\(3 × 2 = 6\\) outfits, and \\(12 + 6\\), which is \\(18\\)."
      },
      {
        "text": "\\(14\\) outfits",
        "correct": false,
        "feedback": "Chose \\(14\\) outfits. Gave all \\(7\\) shirts \\((4 + 3)\\) the smaller \\(2\\) pairs of trousers, \\(7 × 2 = 14\\). Plain shirts have \\(3\\) pairs, so the cases are \\(4 × 3 + 3 × 2\\), which is \\(18\\).",
        "misconceptionId": "G8-COMPARE:r1-C"
      },
      {
        "text": "\\(72\\) outfits",
        "correct": false,
        "feedback": "Chose \\(72\\) outfits. Multiplied the two case counts, \\(12 × 6 = 72\\), instead of adding them. A shirt is plain or striped, never both, so \\(12 + 6\\), which is \\(18\\).",
        "misconceptionId": "G8-OPSWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage whose size depends on an earlier choice as cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r1-A",
        "description": "Chose \\(12\\) outfits",
        "rootCause": "Counting Off-By-One — Counted only the plain shirts, \\(4 × 3 = 12\\), and left out the striped shirts.",
        "remediation": "The striped case adds \\(3 × 2 = 6\\), so \\(12 + 6\\), which is \\(18\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r1-C",
        "description": "Chose \\(14\\) outfits",
        "rootCause": "Values Not Actually Compared — Gave all \\(7\\) shirts \\((4 + 3)\\) the smaller \\(2\\) pairs of trousers, \\(7 × 2 = 14\\).",
        "remediation": "Plain shirts have \\(3\\) pairs, so the cases are \\(4 × 3 + 3 × 2\\), which is \\(18\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r1-D",
        "description": "Chose \\(72\\) outfits",
        "rootCause": "Wrong Operation Substituted — Multiplied the two case counts, \\(12 × 6 = 72\\), instead of adding them.",
        "remediation": "A shirt is plain or striped, never both, so \\(12 + 6\\), which is \\(18\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "An even password has \\(3\\) different digits from \\(1\\) to \\(5\\). A student counts these passwords with a case for each possible last digit. Which line contains the first mistake? Line \\(1\\): The last digit is \\(2\\) or \\(4\\), so there are \\(2\\) cases Line \\(2\\): Last digit \\(2\\): \\(4 × 3 = 12\\) passwords Line \\(3\\): Last digit \\(4\\): \\(4 × 4 = 16\\) passwords Line \\(4\\): Add the cases: \\(12 + 16\\) gives \\(28\\)",
    "options": [
      {
        "text": "Line \\(1\\) (The last digit is \\(2\\) or \\(4\\), so there are \\(2\\) cases)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The last digit is \\(2\\) or \\(4\\), so there are \\(2\\) cases). Listed the even digits from \\(1\\) to \\(5\\) and found only \\(2\\) and \\(4\\), so \\(2\\) cases is right. The first mistake comes later.",
        "misconceptionId": "G8-CASEWORK:r2-A"
      },
      {
        "text": "Line \\(2\\) (Last digit \\(2\\): \\(4 × 3 = 12\\) passwords)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Last digit \\(2\\): \\(4 × 3 = 12\\) passwords). Doubted the \\(4\\) and the \\(3\\) because \\(5\\) digits are available, but the fixed last digit uses one, leaving \\(4\\) for the first place and then \\(3\\) for the middle place. So \\(4 × 3 = 12\\) is right and the first mistake comes later.",
        "misconceptionId": "G8-STEP:r2-B"
      },
      {
        "text": "Line \\(4\\) (Add the cases: \\(12 + 16\\) gives \\(28\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Add the cases: \\(12 + 16\\) gives \\(28\\)). Read the final total as the error, but it follows from the two cases above it. The fault began in Line \\(3\\), where the product should be \\(4 × 3 = 12\\).",
        "misconceptionId": "G8-CASEWORK:r2-C"
      },
      {
        "text": "Line \\(3\\) (Last digit \\(4\\): \\(4 × 4 = 16\\) passwords)",
        "correct": true,
        "feedback": "Correct. After the last digit \\(4\\) and the first digit are placed, only \\(3\\) digits are left for the middle place, so the product is \\(4 × 3 = 12\\) passwords and the \\(16\\) is wrong."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a casework count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r2-A",
        "description": "Chose Line \\(1\\) (The last digit is \\(2\\) or \\(4\\), so there are \\(2\\) cases)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Listed the even digits from \\(1\\) to \\(5\\) and found only \\(2\\) and \\(4\\), so \\(2\\) cases is right.",
        "remediation": "The first mistake comes later."
      },
      {
        "misconceptionId": "G8-STEP:r2-B",
        "description": "Chose Line \\(2\\) (Last digit \\(2\\): \\(4 × 3 = 12\\) passwords)",
        "rootCause": "Error Location Misidentified — Doubted the \\(4\\) and the \\(3\\) because \\(5\\) digits are available, but the fixed last digit uses one, leaving \\(4\\) for the first place and then \\(3\\) for the middle place.",
        "remediation": "So \\(4 × 3 = 12\\) is right and the first mistake comes later."
      },
      {
        "misconceptionId": "G8-CASEWORK:r2-C",
        "description": "Chose Line \\(4\\) (Add the cases: \\(12 + 16\\) gives \\(28\\))",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Read the final total as the error, but it follows from the two cases above it.",
        "remediation": "The fault began in Line \\(3\\), where the product should be \\(4 × 3 = 12\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A shelf holds \\(5\\) different books in a row. Three of them form a trilogy and must stay together, in any order. How many rows are there?",
    "options": [
      {
        "text": "\\(18\\) rows",
        "correct": false,
        "feedback": "Chose \\(18\\) rows. Multiplied \\(6 × 3 = 18\\), using the size of the block, but the inside of the trilogy has \\(3\\)! = \\(6\\) orders, not \\(3\\). The right working is \\(6 × 6 = 36\\).",
        "misconceptionId": "G8-OTHER:r3-A"
      },
      {
        "text": "\\(12\\) rows",
        "correct": false,
        "feedback": "Chose \\(12\\) rows. Added \\(6\\) and \\(6\\) to get \\(12\\), joining the outside orders and the inside orders by addition, but they are two stages of one count and must be multiplied. The right working is \\(6 × 6 = 36\\).",
        "misconceptionId": "G8-OVERLAP:r3-B"
      },
      {
        "text": "\\(36\\) rows",
        "correct": true,
        "feedback": "Correct. Glue the trilogy into a block. The block and the \\(2\\) other books make \\(3\\) objects, arranged in \\(3 × 2 × 1 = 6\\) ways. Inside the block the trilogy has \\(3 × 2 × 1 = 6\\) orders, so \\(6 × 6 = 36\\), which gives \\(36\\) rows."
      },
      {
        "text": "\\(20\\) rows",
        "correct": false,
        "feedback": "Chose \\(20\\) rows. Divided \\(5\\)! = \\(120\\) by \\(3\\)! = \\(6\\) to get \\(20\\), treating the \\(3\\) books as identical, but they are different books and the trilogy has its own inside orders.",
        "misconceptionId": "G8-REPEATRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for keeping three of six seated friends together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r3-A",
        "description": "Chose \\(18\\) rows",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(6 × 3 = 18\\), using the size of the block, but the inside of the trilogy has \\(3\\)! = \\(6\\) orders, not \\(3\\).",
        "remediation": "The right working is \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:r3-B",
        "description": "Chose \\(12\\) rows",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(6\\) and \\(6\\) to get \\(12\\), joining the outside orders and the inside orders by addition, but they are two stages of one count and must be multiplied.",
        "remediation": "The right working is \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r3-D",
        "description": "Chose \\(20\\) rows",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Divided \\(5\\)! = \\(120\\) by \\(3\\)! = \\(6\\) to get \\(20\\), treating the \\(3\\) books as identical, but they are different books and the trilogy has its own inside orders.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Of \\(40\\) students, \\(25\\) wear a watch and \\(22\\) wear a ring. A student may wear both, one or neither. Which ONE statement cannot be true?",
    "options": [
      {
        "text": "Exactly \\(6\\) students wear both",
        "correct": true,
        "feedback": "Correct. The watch and ring wearers number \\(25 + 22 = 47\\), which is \\(47 − 40 = 7\\) more than the \\(40\\) students, so at least \\(7\\) wear both and exactly \\(6\\) cannot be true."
      },
      {
        "text": "Exactly \\(22\\) students wear both",
        "correct": false,
        "feedback": "Chose Exactly \\(22\\) students wear both. Rejected \\(22\\) as too large an overlap, yet the \\(22\\) ring wearers can all wear a watch too; then \\(25\\) wear something and \\(40 − 25 = 15\\) wear neither, so exactly \\(22\\) can be true.",
        "misconceptionId": "G8-OVERLAP:r4-B"
      },
      {
        "text": "Exactly \\(7\\) students wear both",
        "correct": false,
        "feedback": "Chose Exactly \\(7\\) students wear both. Rejected \\(7\\) because it is the smallest overlap and looked too small to be exact, but \\(25 + 22 − 7 = 40\\), so all \\(40\\) students wear at least one item and exactly \\(7\\) can be true.",
        "misconceptionId": "G8-OVERLAP:r4-C"
      },
      {
        "text": "Exactly \\(15\\) students wear neither",
        "correct": false,
        "feedback": "Chose Exactly \\(15\\) students wear neither. Rejected \\(15\\) as too many to wear neither; but when all \\(22\\) ring wearers also wear a watch, \\(25\\) students wear something and \\(40 − 25 = 15\\) wear neither, so it can be true.",
        "misconceptionId": "G8-OVERLAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what must be true of an overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r4-B",
        "description": "Chose Exactly \\(22\\) students wear both",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Rejected \\(22\\) as too large an overlap, yet the \\(22\\) ring wearers can all wear a watch too; then \\(25\\) wear something and \\(40 − 25 = 15\\) wear neither, so exactly \\(22\\) can be true.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:r4-C",
        "description": "Chose Exactly \\(7\\) students wear both",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Rejected \\(7\\) because it is the smallest overlap and looked too small to be exact, but \\(25 + 22 − 7 = 40\\), so all \\(40\\) students wear at least one item and exactly \\(7\\) can be true.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:r4-D",
        "description": "Chose Exactly \\(15\\) students wear neither",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Rejected \\(15\\) as too many to wear neither; but when all \\(22\\) ring wearers also wear a watch, \\(25\\) students wear something and \\(40 − 25 = 15\\) wear neither, so it can be true.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Singer X is one of \\(9\\) singers. A choir of \\(4\\) singers is picked from the \\(9\\), and Singer X must be in the choir. How many different groups of singers are possible?",
    "options": [
      {
        "text": "\\(70\\) groups",
        "correct": false,
        "feedback": "Chose \\(70\\) groups. Took Singer X away from the \\(9\\) and then chose all \\(4\\) from the other \\(8\\), \\(8C4\\) = \\(70\\). Singer X is in the choir, so only \\(3\\) more places are left to fill.",
        "misconceptionId": "G8-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(56\\) groups",
        "correct": true,
        "feedback": "Correct. Singer X fills one place, so \\(3\\) more are chosen from the other \\(8\\) singers. There are \\(8 × 7 × 6 = 336\\) ordered picks, each group is counted \\(3 × 2 × 1 = 6\\) times, and \\(336 ÷ 6 = 56\\)."
      },
      {
        "text": "\\(168\\) groups",
        "correct": false,
        "feedback": "Chose \\(168\\) groups. Multiplied \\(8 × 7 × 6 = 336\\) ordered picks of the \\(3\\) other singers and divided by \\(2\\), \\(336 ÷ 2 = 168\\). The \\(3\\) singers can be ordered in \\(3 × 2 × 1 = 6\\) ways, so the divisor is \\(6\\).",
        "misconceptionId": "G8-OTHER:r5-C"
      },
      {
        "text": "\\(24\\) groups",
        "correct": false,
        "feedback": "Chose \\(24\\) groups. Multiplied \\(8 × 3 = 24\\), the number of other singers by the places left, which does not count groups. The three choices are \\(8\\), \\(7\\) and \\(6\\), and the repeats are removed afterwards: \\(336 ÷ 6 = 56\\).",
        "misconceptionId": "G8-DECIMAL:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a team with one named player fixed in.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r5-A",
        "description": "Chose \\(70\\) groups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took Singer X away from the \\(9\\) and then chose all \\(4\\) from the other \\(8\\), \\(8C4\\) = \\(70\\).",
        "remediation": "Singer X is in the choir, so only \\(3\\) more places are left to fill."
      },
      {
        "misconceptionId": "G8-OTHER:r5-C",
        "description": "Chose \\(168\\) groups",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(8 × 7 × 6 = 336\\) ordered picks of the \\(3\\) other singers and divided by \\(2\\), \\(336 ÷ 2 = 168\\).",
        "remediation": "The \\(3\\) singers can be ordered in \\(3 × 2 × 1 = 6\\) ways, so the divisor is \\(6\\)."
      },
      {
        "misconceptionId": "G8-DECIMAL:r5-D",
        "description": "Chose \\(24\\) groups",
        "rootCause": "Decimal Point Shift — Multiplied \\(8 × 3 = 24\\), the number of other singers by the places left, which does not count groups.",
        "remediation": "The three choices are \\(8\\), \\(7\\) and \\(6\\), and the repeats are removed afterwards: \\(336 ÷ 6 = 56\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A ticket is either plain, in one of \\(2\\) colours, or spotted, in one of \\(3\\) colours. How many tickets must be drawn to be sure that \\(4\\) of them are the same kind and colour?",
    "options": [
      {
        "text": "\\(16\\) draws",
        "correct": true,
        "feedback": "Correct. The kinds add, because a ticket is plain or spotted: \\(2\\) plus \\(3\\) is \\(5\\) kinds. To avoid \\(4\\) of one kind, draw at most \\(3\\) of each: \\(3 × 5 = 15\\) tickets. The next ticket forces \\(4\\) of a kind: \\(15\\) plus \\(1\\) is \\(16\\), so \\(16\\) draws."
      },
      {
        "text": "\\(19\\) draws",
        "correct": false,
        "feedback": "Chose \\(19\\) draws. Multiplied the kinds instead of adding them, \\(2 × 3 = 6\\), and then \\(3 × 6 = 18\\), and \\(18\\) plus \\(1\\) is \\(19\\). Plain and spotted tickets are separate groups, so the kinds add: \\(2\\) plus \\(3\\) is \\(5\\).",
        "misconceptionId": "G8-OPSWAP:r6-B"
      },
      {
        "text": "\\(10\\) draws",
        "correct": false,
        "feedback": "Chose \\(10\\) draws. Counted only the \\(3\\) spotted kinds, \\(3 × 3 = 9\\), and then \\(9\\) plus \\(1\\) is \\(10\\), forgetting the \\(2\\) plain kinds. All \\(5\\) kinds count: \\(3 × 5 = 15\\), and \\(15\\) plus \\(1\\) is \\(16\\).",
        "misconceptionId": "G8-COUNT:r6-C"
      },
      {
        "text": "\\(11\\) draws",
        "correct": false,
        "feedback": "Chose \\(11\\) draws. Allowed only \\(2\\) tickets of each kind, as if \\(3\\) alike were wanted, \\(2 × 5 = 10\\), and then \\(10\\) plus \\(1\\) is \\(11\\). To be sure of \\(4\\) alike, allow \\(3\\) of each kind: \\(3 × 5 = 15\\), and \\(15\\) plus \\(1\\) is \\(16\\).",
        "misconceptionId": "G8-REPEATRULE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a count of kinds that settles a pigeonhole bound.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r6-B",
        "description": "Chose \\(19\\) draws",
        "rootCause": "Wrong Operation Substituted — Multiplied the kinds instead of adding them, \\(2 × 3 = 6\\), and then \\(3 × 6 = 18\\), and \\(18\\) plus \\(1\\) is \\(19\\).",
        "remediation": "Plain and spotted tickets are separate groups, so the kinds add: \\(2\\) plus \\(3\\) is \\(5\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r6-C",
        "description": "Chose \\(10\\) draws",
        "rootCause": "Counting Off-By-One — Counted only the \\(3\\) spotted kinds, \\(3 × 3 = 9\\), and then \\(9\\) plus \\(1\\) is \\(10\\), forgetting the \\(2\\) plain kinds.",
        "remediation": "All \\(5\\) kinds count: \\(3 × 5 = 15\\), and \\(15\\) plus \\(1\\) is \\(16\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r6-D",
        "description": "Chose \\(11\\) draws",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed only \\(2\\) tickets of each kind, as if \\(3\\) alike were wanted, \\(2 × 5 = 10\\), and then \\(10\\) plus \\(1\\) is \\(11\\).",
        "remediation": "To be sure of \\(4\\) alike, allow \\(3\\) of each kind: \\(3 × 5 = 15\\), and \\(15\\) plus \\(1\\) is \\(16\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A locker code has \\(3\\) digits taken from \\(0\\) to \\(6\\), and a digit may repeat. The code cannot start with \\(0\\) and must be an even number. How many codes are possible?",
    "options": [
      {
        "text": "\\(147\\) codes",
        "correct": false,
        "feedback": "Chose \\(147\\) codes. Took half of all the codes, \\(6 × 7 × 7 = 294\\) and \\(294 ÷ 2 = 147\\), though the \\(7\\) digits are not half even. Four of them are even, so \\(6 × 7 × 4 = 168\\).",
        "misconceptionId": "G8-PROBTOTAL:r7-A"
      },
      {
        "text": "\\(17\\) codes",
        "correct": false,
        "feedback": "Chose \\(17\\) codes. Added the stage sizes, \\(6 + 7 + 4\\), which is \\(17\\), instead of multiplying them. The stages multiply, so \\(6 × 7 × 4 = 168\\).",
        "misconceptionId": "G8-OPSWAP:r7-B"
      },
      {
        "text": "\\(126\\) codes",
        "correct": false,
        "feedback": "Chose \\(126\\) codes. Left \\(0\\) out of the even digits, so the last digit got \\(3\\) choices and \\(6 × 7 × 3 = 126\\). Zero is even, so the last digit has \\(4\\) choices and \\(6 × 7 × 4 = 168\\).",
        "misconceptionId": "G8-PARITY:r7-C"
      },
      {
        "text": "\\(168\\) codes",
        "correct": true,
        "feedback": "Correct. The last digit is \\(0\\), \\(2\\), \\(4\\) or \\(6\\), so it has \\(4\\) choices. The first has \\(6\\) and the middle has \\(7\\), so \\(6 × 7 × 4 = 168\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting numbers whose last digit is limited by a condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r7-A",
        "description": "Chose \\(147\\) codes",
        "rootCause": "Probability Not Put Over All the Outcomes — Took half of all the codes, \\(6 × 7 × 7 = 294\\) and \\(294 ÷ 2 = 147\\), though the \\(7\\) digits are not half even.",
        "remediation": "Four of them are even, so \\(6 × 7 × 4 = 168\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r7-B",
        "description": "Chose \\(17\\) codes",
        "rootCause": "Wrong Operation Substituted — Added the stage sizes, \\(6 + 7 + 4\\), which is \\(17\\), instead of multiplying them.",
        "remediation": "The stages multiply, so \\(6 × 7 × 4 = 168\\)."
      },
      {
        "misconceptionId": "G8-PARITY:r7-C",
        "description": "Chose \\(126\\) codes",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Left \\(0\\) out of the even digits, so the last digit got \\(3\\) choices and \\(6 × 7 × 3 = 126\\).",
        "remediation": "Zero is even, so the last digit has \\(4\\) choices and \\(6 × 7 × 4 = 168\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "\\(8\\) identical stickers go into \\(2\\) or \\(3\\) identical envelopes, and every envelope has at least \\(2\\) stickers. How many splits are there?",
    "options": [
      {
        "text": "\\(9\\) splits",
        "correct": false,
        "feedback": "Chose \\(9\\) splits. Let an envelope hold \\(1\\) sticker, as if the smallest allowed were \\(1\\), which gives \\(4 + 5\\), which is \\(9\\). Every envelope needs at least \\(2\\), so only (\\(6\\), \\(2\\)), (\\(5\\), \\(3\\)), (\\(4\\), \\(4\\)), (\\(4\\), \\(2\\), \\(2\\)) and (\\(3\\), \\(3\\), \\(2\\)) work, and \\(3 + 2\\), which is \\(5\\).",
        "misconceptionId": "G8-REPEATRULE:r8-A"
      },
      {
        "text": "\\(6\\) splits",
        "correct": false,
        "feedback": "Chose \\(6\\) splits. Took \\(2\\) stickers off once and split the remaining \\(6\\) into \\(2\\) or \\(3\\) piles, \\(3 + 3\\), which is \\(6\\). Every envelope needs its own \\(2\\), so count the sizes directly: \\(3 + 2\\), which is \\(5\\).",
        "misconceptionId": "G8-CASEWORK:r8-B"
      },
      {
        "text": "\\(5\\) splits",
        "correct": true,
        "feedback": "Correct. Two envelopes have sizes (\\(6\\), \\(2\\)), (\\(5\\), \\(3\\)) and (\\(4\\), \\(4\\)), which is \\(3\\) splits. Three envelopes have sizes (\\(4\\), \\(2\\), \\(2\\)) and (\\(3\\), \\(3\\), \\(2\\)), which is \\(2\\) splits. The cases are separate, so \\(3 + 2\\), which is \\(5\\)."
      },
      {
        "text": "\\(11\\) splits",
        "correct": false,
        "feedback": "Chose \\(11\\) splits. Counted each order of the envelopes as a new split, \\(5 + 6\\), which is \\(11\\), but the envelopes are identical. Only the sizes matter, so \\(3 + 2\\), which is \\(5\\).",
        "misconceptionId": "G8-COUNT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for splitting a total into identical piles by casework on the number of piles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r8-A",
        "description": "Chose \\(9\\) splits",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let an envelope hold \\(1\\) sticker, as if the smallest allowed were \\(1\\), which gives \\(4 + 5\\), which is \\(9\\).",
        "remediation": "Every envelope needs at least \\(2\\), so only (\\(6\\), \\(2\\)), (\\(5\\), \\(3\\)), (\\(4\\), \\(4\\)), (\\(4\\), \\(2\\), \\(2\\)) and (\\(3\\), \\(3\\), \\(2\\)) work, and \\(3 + 2\\), which is \\(5\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:r8-B",
        "description": "Chose \\(6\\) splits",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took \\(2\\) stickers off once and split the remaining \\(6\\) into \\(2\\) or \\(3\\) piles, \\(3 + 3\\), which is \\(6\\).",
        "remediation": "Every envelope needs its own \\(2\\), so count the sizes directly: \\(3 + 2\\), which is \\(5\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r8-D",
        "description": "Chose \\(11\\) splits",
        "rootCause": "Counting Off-By-One — Counted each order of the envelopes as a new split, \\(5 + 6\\), which is \\(11\\), but the envelopes are identical.",
        "remediation": "Only the sizes matter, so \\(3 + 2\\), which is \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(7\\) students line up for a photo. \\(3\\) of them wear identical blue caps, which look the same, and the other \\(4\\) wear different hats. How many different photos are possible?",
    "options": [
      {
        "text": "\\(1\\,260\\) photos",
        "correct": false,
        "feedback": "Chose \\(1\\,260\\) photos. Divided \\(5\\,040\\) by \\(4\\) to get \\(1\\,260\\), using the number of different hats, but it is the \\(3\\) identical caps that can swap without changing the photo, in \\(3\\)! = \\(6\\) ways.",
        "misconceptionId": "G8-SWAP:r9-A"
      },
      {
        "text": "\\(5\\,040\\) photos",
        "correct": false,
        "feedback": "Chose \\(5\\,040\\) photos. Gave \\(7\\)! = \\(5\\,040\\), treating all \\(7\\) students as different, but the \\(3\\) blue caps look the same, so swapping them does not make a new photo.",
        "misconceptionId": "G8-SWAP:r9-B"
      },
      {
        "text": "\\(210\\) photos",
        "correct": false,
        "feedback": "Chose \\(210\\) photos. Multiplied \\(7 × 6 × 5 = 210\\), arranging only \\(3\\) of the students, but all \\(7\\) students stand in the line, and the identical caps must be divided out.",
        "misconceptionId": "G8-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(840\\) photos",
        "correct": true,
        "feedback": "Correct. \\(7\\) students give \\(7\\)! = \\(5\\,040\\) photos if all looked different. The \\(3\\) blue caps can swap in \\(3\\)! = \\(6\\) ways without changing the photo, so \\(5\\,040 ÷ 6 = 840\\), which gives \\(840\\) photos."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for arranging the letters of a word with a repeated letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:r9-A",
        "description": "Chose \\(1\\,260\\) photos",
        "rootCause": "Values Swapped (Order Confused) — Divided \\(5\\,040\\) by \\(4\\) to get \\(1\\,260\\), using the number of different hats, but it is the \\(3\\) identical caps that can swap without changing the photo, in \\(3\\)! = \\(6\\) ways.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:r9-B",
        "description": "Chose \\(5\\,040\\) photos",
        "rootCause": "Values Swapped (Order Confused) — Gave \\(7\\)! = \\(5\\,040\\), treating all \\(7\\) students as different, but the \\(3\\) blue caps look the same, so swapping them does not make a new photo.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-C",
        "description": "Chose \\(210\\) photos",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7 × 6 × 5 = 210\\), arranging only \\(3\\) of the students, but all \\(7\\) students stand in the line, and the identical caps must be divided out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A bag holds many items, each marked with one colour from the List. What is the smallest number of items that must be drawn to be sure that \\(3\\) of them have the same colour? List: red, blue, green, white, black",
    "options": [
      {
        "text": "\\(6\\) items",
        "correct": false,
        "feedback": "Chose \\(6\\) items. Added \\(1\\) to the \\(5\\) colours in the List, \\(5 + 1 = 6\\), which is the answer for \\(2\\) of a colour; for \\(3\\) of a colour the worst case has \\(2\\) of each, \\(2 × 5 = 10\\) items, and one more gives \\(11\\).",
        "misconceptionId": "G8-CASEWORK:r10-A"
      },
      {
        "text": "\\(13\\) items",
        "correct": false,
        "feedback": "Chose \\(13\\) items. Added the number wanted to the worst case, \\(2 × 5 + 3 = 13\\), instead of adding one item; after \\(10\\) items with no colour \\(3\\) times, one more item is enough, so \\(10 + 1 = 11\\) items.",
        "misconceptionId": "G8-OPSWAP:r10-B"
      },
      {
        "text": "\\(11\\) items",
        "correct": true,
        "feedback": "Correct. The worst case holds \\(3 − 1 = 2\\) items of each of the \\(5\\) colours, \\(2 × 5 = 10\\) items; the next item makes \\(3\\) of one colour, so \\(10 + 1 = 11\\) items."
      },
      {
        "text": "\\(10\\) items",
        "correct": false,
        "feedback": "Chose \\(10\\) items. Counted the worst case, \\(2\\) of each of the \\(5\\) colours, \\(2 × 5 = 10\\), and stopped; those \\(10\\) items can still avoid \\(3\\) of a colour, so \\(10 + 1 = 11\\) items.",
        "misconceptionId": "G8-CASEWORK:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many objects force \\(3\\) of a kind.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r10-A",
        "description": "Chose \\(6\\) items",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added \\(1\\) to the \\(5\\) colours in the List, \\(5 + 1 = 6\\), which is the answer for \\(2\\) of a colour; for \\(3\\) of a colour the worst case has \\(2\\) of each, \\(2 × 5 = 10\\) items, and one more gives \\(11\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-OPSWAP:r10-B",
        "description": "Chose \\(13\\) items",
        "rootCause": "Wrong Operation Substituted — Added the number wanted to the worst case, \\(2 × 5 + 3 = 13\\), instead of adding one item; after \\(10\\) items with no colour \\(3\\) times, one more item is enough, so \\(10 + 1 = 11\\) items.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-CASEWORK:r10-D",
        "description": "Chose \\(10\\) items",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the worst case, \\(2\\) of each of the \\(5\\) colours, \\(2 × 5 = 10\\), and stopped; those \\(10\\) items can still avoid \\(3\\) of a colour, so \\(10 + 1 = 11\\) items.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A school makes one display. It is either a pole of \\(4\\) of \\(6\\) different flags hung top to bottom, where the order matters, or a box of \\(4\\) of the same \\(6\\) flags, in no order. How many different displays are possible in all?",
    "options": [
      {
        "text": "\\(720\\) choices",
        "correct": false,
        "feedback": "Chose \\(720\\) choices. Counted the box as \\(6 × 5 × 4 × 3 = 360\\) as well, putting the \\(4\\) flags in order when the box has no order. The box count is \\(360 ÷ 24 = 15\\), so the total is \\(360\\) and \\(15\\), which is \\(375\\).",
        "misconceptionId": "G8-ORDERMATTERS:r11-A"
      },
      {
        "text": "\\(375\\) choices",
        "correct": true,
        "feedback": "Correct. The order matters for the pole, so \\(6P4\\) = \\(360\\) from \\(6 × 5 × 4 × 3 = 360\\). The box has no order, so \\(6C4\\) = \\(15\\) from \\(360 ÷ 24 = 15\\). Each display is one kind or the other, so the counts are added: \\(360\\) and \\(15\\) make \\(375\\)."
      },
      {
        "text": "\\(30\\) choices",
        "correct": false,
        "feedback": "Chose \\(30\\) choices. Counted the pole as \\(360 ÷ 24 = 15\\) as well, ignoring the order that matters on a pole. The pole has \\(6 × 5 × 4 × 3 = 360\\) choices, so the total is \\(360\\) and \\(15\\), which is \\(375\\).",
        "misconceptionId": "G8-COUNT:r11-C"
      },
      {
        "text": "\\(345\\) choices",
        "correct": false,
        "feedback": "Chose \\(345\\) choices. Took the box count away from the pole count, \\(360 − 15\\) gives \\(345\\), when the display is one kind or the other and every display counts. The two counts are added, which gives \\(375\\).",
        "misconceptionId": "G8-CASEWORK:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling a count where order matters from one where it does not.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:r11-A",
        "description": "Chose \\(720\\) choices",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the box as \\(6 × 5 × 4 × 3 = 360\\) as well, putting the \\(4\\) flags in order when the box has no order.",
        "remediation": "The box count is \\(360 ÷ 24 = 15\\), so the total is \\(360\\) and \\(15\\), which is \\(375\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r11-C",
        "description": "Chose \\(30\\) choices",
        "rootCause": "Counting Off-By-One — Counted the pole as \\(360 ÷ 24 = 15\\) as well, ignoring the order that matters on a pole.",
        "remediation": "The pole has \\(6 × 5 × 4 × 3 = 360\\) choices, so the total is \\(360\\) and \\(15\\), which is \\(375\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:r11-D",
        "description": "Chose \\(345\\) choices",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took the box count away from the pole count, \\(360 − 15\\) gives \\(345\\), when the display is one kind or the other and every display counts.",
        "remediation": "The two counts are added, which gives \\(375\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Six cards show the digits \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\). Four different cards are laid in a row to make a \\(4\\)-digit number whose leading digit is not \\(0\\). How many of these numbers are odd?",
    "options": [
      {
        "text": "\\(144\\) integers",
        "correct": true,
        "feedback": "Correct. An odd number ends in \\(1\\), \\(3\\) or \\(5\\), so the last digit has \\(3\\) choices. The first digit cannot be \\(0\\) or the last digit, so it has \\(4\\) choices. The two middle digits use the \\(4\\) digits left: \\(4 × 3\\). Then \\(3 × 4 × 4 × 3 = 144\\), so \\(144\\) integers."
      },
      {
        "text": "\\(180\\) integers",
        "correct": false,
        "feedback": "Chose \\(180\\) integers. Gave the last digit \\(3\\) choices, \\(1\\), \\(3\\) and \\(5\\), and then filled the other places freely, \\(3 × 5 × 4 × 3 = 180\\), which allows \\(0\\) as the leading digit. Fix the first digit as not \\(0\\): \\(3 × 4 × 4 × 3 = 144\\).",
        "misconceptionId": "G8-OTHER:r12-B"
      },
      {
        "text": "\\(150\\) integers",
        "correct": false,
        "feedback": "Chose \\(150\\) integers. Halved all the numbers, \\(5 × 5 × 4 × 3 = 300\\) and \\(300 ÷ 2 = 150\\), taking half to be odd. Only \\(3\\) of the \\(6\\) digits are odd, and \\(0\\) cannot lead, so the odd numbers are \\(144\\).",
        "misconceptionId": "G8-PARITY:r12-C"
      },
      {
        "text": "\\(192\\) integers",
        "correct": false,
        "feedback": "Chose \\(192\\) integers. Let the middle places use any of the \\(4\\) other digits with repeats, \\(3 × 4 × 4 × 4 = 192\\), but the four cards are different. The middle places have \\(4\\) and then \\(3\\) choices: \\(3 × 4 × 4 × 3 = 144\\).",
        "misconceptionId": "G8-REPEATRULE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the odd numbers made from five digits including \\(0\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r12-B",
        "description": "Chose \\(180\\) integers",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the last digit \\(3\\) choices, \\(1\\), \\(3\\) and \\(5\\), and then filled the other places freely, \\(3 × 5 × 4 × 3 = 180\\), which allows \\(0\\) as the leading digit.",
        "remediation": "Fix the first digit as not \\(0\\): \\(3 × 4 × 4 × 3 = 144\\)."
      },
      {
        "misconceptionId": "G8-PARITY:r12-C",
        "description": "Chose \\(150\\) integers",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Halved all the numbers, \\(5 × 5 × 4 × 3 = 300\\) and \\(300 ÷ 2 = 150\\), taking half to be odd.",
        "remediation": "Only \\(3\\) of the \\(6\\) digits are odd, and \\(0\\) cannot lead, so the odd numbers are \\(144\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r12-D",
        "description": "Chose \\(192\\) integers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the middle places use any of the \\(4\\) other digits with repeats, \\(3 × 4 × 4 × 4 = 192\\), but the four cards are different.",
        "remediation": "The middle places have \\(4\\) and then \\(3\\) choices: \\(3 × 4 × 4 × 3 = 144\\)."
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
  title: "Counting — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "The rule of product, arrangements, selections, casework and complement, inclusion-exclusion and pigeonhole, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. n! means n × (n − 1) × ... × 1; nPr is the number of ways to arrange r of n objects in order; nCr is the number of ways to choose r of n objects when order does not matter. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 5,040. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
